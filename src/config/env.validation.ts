import { z } from 'zod';

export interface EnvVars {
  readonly TELEGRAM_API_ID: number;
  readonly TELEGRAM_API_HASH: string;
  readonly TELEGRAM_SESSION_FILE: string;
}

const envSchema = z.object({
  TELEGRAM_API_ID: z.string(),
  TELEGRAM_API_HASH: z.string(),
  TELEGRAM_SESSION_FILE: z.string(),
});

export function validateEnv(config: Record<string, unknown>): EnvVars {
  const parsed = envSchema.parse(config);
  return {
    TELEGRAM_API_ID: +parsed.TELEGRAM_API_ID,
    TELEGRAM_API_HASH: parsed.TELEGRAM_API_HASH,
    TELEGRAM_SESSION_FILE: parsed.TELEGRAM_SESSION_FILE || 'session.txt',
  };
}
