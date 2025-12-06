export interface TelegramEnvConfig {
  readonly apiId: number;
  readonly apiHash: string;
  readonly sessionFile: string;
}

export interface AppEnvConfig {
  readonly telegram: TelegramEnvConfig;
}
