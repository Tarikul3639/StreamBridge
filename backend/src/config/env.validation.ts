import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  // APPLICATION
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  PORT: Joi.number().port().default(5000),

  // FRONTEND
  FRONTEND_URL: Joi.string().uri().default('http://localhost:3000'),

  // HTTP REQUEST
  REQUEST_TIMEOUT: Joi.number().integer().min(1000).default(30000),

  MAX_REDIRECTS: Joi.number().integer().min(0).max(20).default(10),

  USER_AGENT: Joi.string().default(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
  ),

  // PLAYWRIGHT
  PLAYWRIGHT_HEADLESS: Joi.boolean().default(true),

  PLAYWRIGHT_TIMEOUT: Joi.number().integer().min(1000).default(30000),

  // RATE LIMIT
  RATE_LIMIT_TTL: Joi.number().integer().min(1).default(60),

  RATE_LIMIT_LIMIT: Joi.number().integer().min(1).default(100),

  // CACHE
  CACHE_TTL: Joi.number().integer().min(1).default(300),

  // LOGGING
  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'info', 'http', 'verbose', 'debug', 'silly')
    .default('info'),

  // REDIS
  REDIS_HOST: Joi.string().default('localhost'),

  REDIS_PORT: Joi.number().port().default(6379),

  REDIS_PASSWORD: Joi.string().allow('').optional(),

  // PROXY
  HTTP_PROXY: Joi.string().allow('').optional(),

  HTTPS_PROXY: Joi.string().allow('').optional(),
});
