export type VideoType = "mp4" | "hls" | "m3u8" | "dash" | "mpd" | "iframe" | "webm" | "ogg" | "unknown";

export function detectVideoType(url: string): VideoType {
  const normalized = url.toLowerCase().split("?")[0];

  // iframe indicators
  if (
    // YouTube
    url.includes("youtube.com/watch") ||
    url.includes("youtu.be/") ||
    url.includes("youtube.com/embed") ||
    // Vimeo
    url.includes("vimeo.com") ||
    // Dailymotion
    url.includes("dailymotion.com") ||
    // Twitch
    url.includes("twitch.tv") ||
    // Facebook
    url.includes("facebook.com/video") ||
    url.includes("fb.watch") ||
    // Instagram
    url.includes("instagram.com") ||
    // TikTok
    url.includes("tiktok.com") ||
    // VK (VKontakte) — watch pages and embed player
    url.includes("vk.com/video") ||
    url.includes("vk.com/video_ext.php") ||
    url.includes("vkvideo.ru") ||
    // Rutube
    url.includes("rutube.ru") ||
    // Odnoklassniki
    url.includes("ok.ru/video") ||
    url.includes("ok.ru/videoembed") ||
    // Rumble
    url.includes("rumble.com/embed") ||
    url.includes("rumble.com/v") ||
    // Streamable
    url.includes("streamable.com") ||
    // Wistia
    url.includes("wistia.com") ||
    // Generic VK-style embed pattern
    url.includes("video_ext.php")
  ) {
    return "iframe";
  }

  if (normalized.endsWith(".mpd") || url.includes(".mpd?")) return "mpd";
  if (normalized.endsWith(".m3u8") || url.includes(".m3u8?")) return "m3u8";
  if (normalized.endsWith(".mp4") || url.includes(".mp4?")) return "mp4";
  if (normalized.endsWith(".webm") || url.includes(".webm?")) return "webm";
  if (normalized.endsWith(".ogg") || url.includes(".ogg?")) return "ogg";

  // HLS/DASH hints in URL path
  if (url.includes("/hls/") || url.includes("hls=")) return "hls";
  if (url.includes("/dash/") || url.includes("dash=")) return "dash";

  // Content-type hints in URL
  if (url.includes("manifest")) return "dash";
  if (url.includes("playlist")) return "hls";

  // Default to trying as mp4
  return "mp4";
}

export function getVideoTypeLabel(type: VideoType): string {
  const labels: Record<VideoType, string> = {
    mp4: "MP4",
    hls: "HLS",
    m3u8: "M3U8",
    dash: "DASH",
    mpd: "MPD",
    iframe: "Embedded",
    webm: "WebM",
    ogg: "OGG",
    unknown: "Unknown",
  };
  return labels[type] ?? "Unknown";
}
