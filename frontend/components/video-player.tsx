"use client";

import {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  AlertCircle,
  Loader2,
  Maximize2,
  Volume2,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { detectVideoType, VideoType } from "@/lib/detect-video-type";

interface VideoPlayerProps {
  url: string | null;
  className?: string;
}

export function VideoPlayer({ url, className }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playerState, setPlayerState] = useState<
    "idle" | "loading" | "playing" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [videoType, setVideoType] = useState<VideoType | null>(null);
  const hlsRef = useRef<any>(null);
  const dashRef = useRef<any>(null);

  const destroyPlayers = () => {
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
    if (dashRef.current) {
      dashRef.current.reset();
      dashRef.current = null;
    }
  };

  const loadVideo = async (videoUrl: string) => {
    destroyPlayers();
    setPlayerState("loading");
    setErrorMessage("");

    const type = detectVideoType(videoUrl);
    setVideoType(type);

    try {
      if (type === "iframe") {
        setPlayerState("playing");
        return;
      }

      const video = videoRef.current;
      if (!video) return;

      if (type === "hls" || type === "m3u8") {
        const Hls = (await import("hls.js")).default;
        if (Hls.isSupported()) {
          const hls = new Hls({
            enableWorker: true,
            lowLatencyMode: false,
          });
          hlsRef.current = hls;
          hls.loadSource(videoUrl);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => {});
            setPlayerState("playing");
          });
          hls.on(Hls.Events.ERROR, (_: any, data: any) => {
            if (data.fatal) {
              setErrorMessage("Failed to load HLS stream. Check the URL and try again.");
              setPlayerState("error");
            }
          });
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = videoUrl;
          video.play().catch(() => {});
          setPlayerState("playing");
        } else {
          setErrorMessage("HLS is not supported in this browser.");
          setPlayerState("error");
        }
      } else if (type === "dash" || type === "mpd") {
        const dashjs = await import("dashjs");
        const player = dashjs.MediaPlayer().create();
        dashRef.current = player;
        player.initialize(video, videoUrl, true);
        player.on(dashjs.MediaPlayer.events.PLAYBACK_STARTED, () => {
          setPlayerState("playing");
        });
        player.on(dashjs.MediaPlayer.events.ERROR, (e: any) => {
          setErrorMessage("Failed to load DASH stream. Check the URL and try again.");
          setPlayerState("error");
        });
        setTimeout(() => {
          if (playerState === "loading") setPlayerState("playing");
        }, 3000);
      } else {
        // MP4 or other native formats
        video.src = videoUrl;
        video.load();
        video.play().catch((e) => {
          console.warn("Autoplay prevented:", e);
        });
        setPlayerState("playing");
      }
    } catch (err) {
      console.error("Player error:", err);
      setErrorMessage("An unexpected error occurred. Please try again.");
      setPlayerState("error");
    }
  };

  useEffect(() => {
    if (url) {
      loadVideo(url);
    } else {
      destroyPlayers();
      setPlayerState("idle");
      setVideoType(null);
      setErrorMessage("");
    }

    return () => {
      destroyPlayers();
    };
  }, [url]);

  const handleRetry = () => {
    if (url) loadVideo(url);
  };

  const getIframeUrl = (rawUrl: string) => {
    // YouTube watch → embed
    const ytMatch = rawUrl.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/
    );
    if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;

    // Vimeo
    const vimeoMatch = rawUrl.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;

    // VK watch page → video_ext.php embed
    // e.g. https://vk.com/video-233476064_456239149
    const vkWatchMatch = rawUrl.match(/vk\.com\/video(-?\d+)_(\d+)/);
    if (vkWatchMatch) {
      return `https://vk.com/video_ext.php?oid=${vkWatchMatch[1]}&id=${vkWatchMatch[2]}&hd=2`;
    }

    // VK video_ext.php — already an embed URL, pass through as-is
    if (rawUrl.includes("vk.com/video_ext.php") || rawUrl.includes("video_ext.php")) {
      return rawUrl;
    }

    // VKVideo (vkvideo.ru)
    const vkVideoMatch = rawUrl.match(/vkvideo\.ru\/video(-?\d+)_(\d+)/);
    if (vkVideoMatch) {
      return `https://vk.com/video_ext.php?oid=${vkVideoMatch[1]}&id=${vkVideoMatch[2]}&hd=2`;
    }

    // Rutube
    const rutubeMatch = rawUrl.match(/rutube\.ru\/video\/([a-f0-9]+)/);
    if (rutubeMatch) return `https://rutube.ru/play/embed/${rutubeMatch[1]}`;

    // OK.ru (Odnoklassniki)
    const okMatch = rawUrl.match(/ok\.ru\/video\/(\d+)/);
    if (okMatch) return `https://ok.ru/videoembed/${okMatch[1]}`;

    // Rumble watch page → embed
    const rumbleMatch = rawUrl.match(/rumble\.com\/v([a-z0-9-]+)\.html/);
    if (rumbleMatch) return `https://rumble.com/embed/v${rumbleMatch[1]}`;

    // Streamable
    const streamableMatch = rawUrl.match(/streamable\.com\/([a-z0-9]+)/);
    if (streamableMatch) return `https://streamable.com/e/${streamableMatch[1]}`;

    // Dailymotion
    const dmMatch = rawUrl.match(/dailymotion\.com\/video\/([a-z0-9]+)/i);
    if (dmMatch) return `https://www.dailymotion.com/embed/video/${dmMatch[1]}?autoplay=1`;

    // Twitch channel
    const twitchMatch = rawUrl.match(/twitch\.tv\/([^/?]+)$/);
    if (twitchMatch) return `https://player.twitch.tv/?channel=${twitchMatch[1]}&parent=${window.location.hostname}&autoplay=true`;

    // Already an embed/player URL — pass through unchanged
    return rawUrl;
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden rounded-3xl",
        "gradient-border",
        "bg-black/90 dark:bg-black/80",
        className
      )}
    >
      {/* Glow effect */}
      <div
        className={cn(
          "absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 pointer-events-none",
          playerState === "playing" && "opacity-100"
        )}
        style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)",
          filter: "blur(20px)",
          zIndex: -1,
        }}
      />

      {/* Aspect ratio box */}
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        {/* Idle State */}
        <AnimatePresence>
          {playerState === "idle" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-black/50 to-black/30"
            >
              <div className="relative">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 border border-white/10 flex items-center justify-center">
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white/60 ml-1 fill-white/20" />
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] opacity-20 blur-xl animate-glow-pulse" />
              </div>
              <div className="text-center">
                <p className="text-white/70 text-sm sm:text-base font-medium">
                  Your video appears here
                </p>
                <p className="text-white/30 text-xs sm:text-sm mt-1">
                  Paste a URL above to begin streaming
                </p>
              </div>
              {/* Format badges */}
              <div className="flex flex-wrap justify-center gap-1.5 mt-2 px-8">
                {["MP4", "HLS", "DASH", "MPD", "M3U8", "iframe"].map((f) => (
                  <span
                    key={f}
                    className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-white/50 border border-white/10 bg-white/5"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State */}
        <AnimatePresence>
          {playerState === "loading" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/80"
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-[#6366f1]/20 border-t-[#6366f1] animate-spin" />
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[#6366f1]/10 to-[#8b5cf6]/10 blur-sm" />
              </div>
              <p className="text-white/70 text-sm font-medium">
                Loading stream...
              </p>
              {videoType && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#6366f1] to-[#8b5cf6]">
                  {videoType.toUpperCase()}
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error State */}
        <AnimatePresence>
          {playerState === "error" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/80 px-6 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                <AlertCircle className="w-7 h-7 text-red-400" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm sm:text-base">
                  Playback Failed
                </p>
                <p className="text-white/50 text-xs sm:text-sm mt-1 max-w-sm">
                  {errorMessage || "Unable to load the video stream."}
                </p>
              </div>
              <button
                onClick={handleRetry}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:opacity-90 transition-opacity"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* iframe Player */}
        <AnimatePresence>
          {playerState === "playing" && videoType === "iframe" && url && (
            <motion.iframe
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              src={getIframeUrl(url)}
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              title="StreamBridge Player"
            />
          )}
        </AnimatePresence>

        {/* Native Video Player */}
        <video
          ref={videoRef}
          controls
          playsInline
          className={cn(
            "absolute inset-0 w-full h-full bg-black transition-opacity duration-300",
            (playerState === "playing" || playerState === "loading") && videoType !== "iframe"
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
          )}
          onPlay={() => setPlayerState("playing")}
          onPlaying={() => setPlayerState("playing")}
          onWaiting={() => setPlayerState("loading")}
          onCanPlay={() => {
            if (playerState === "loading") {
              setPlayerState("playing");
            }
          }}
          onError={() => {
            if (playerState !== "idle") {
              setErrorMessage("Failed to load the video. The URL may be invalid or the server may be unreachable.");
              setPlayerState("error");
            }
          }}
        />
      </div>

      {/* Playing indicator */}
      <AnimatePresence>
        {playerState === "playing" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass border border-white/20"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-[11px] font-semibold text-white/80">
              LIVE
            </span>
            {videoType && (
              <span className="text-[11px] font-medium text-white/50">
                · {videoType.toUpperCase()}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
