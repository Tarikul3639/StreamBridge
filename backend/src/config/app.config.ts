import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV,
  port: Number(process.env.PORT),

  frontendUrl: process.env.FRONTEND_URL,

  request: {
    timeout: Number(process.env.REQUEST_TIMEOUT),
    maxRedirects: Number(process.env.MAX_REDIRECTS),
    userAgent: process.env.USER_AGENT,
  },

  playwright: {
    headless: process.env.PLAYWRIGHT_HEADLESS === 'true',
    timeout: Number(process.env.PLAYWRIGHT_TIMEOUT),
  },

  rateLimit: {
    ttl: Number(process.env.RATE_LIMIT_TTL),
    limit: Number(process.env.RATE_LIMIT_LIMIT),
  },

  cache: {
    ttl: Number(process.env.CACHE_TTL),
  },

  logging: {
    level: process.env.LOG_LEVEL,
  },

  redis: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    password: process.env.REDIS_PASSWORD,
  },

  proxy: {
    http: process.env.HTTP_PROXY,
    https: process.env.HTTPS_PROXY,
  },
}));
