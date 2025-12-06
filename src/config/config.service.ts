import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { resolve } from 'node:path';
import { AppEnvConfig } from './config.types';
import { EnvVars } from './env.validation';

@Injectable()
export class AppConfigService {
  constructor(private readonly configService: ConfigService<EnvVars, true>) {}

  getConfig(): AppEnvConfig {
    return {
      telegram: {
        apiId: this.getTelegramApiId(),
        apiHash: this.getTelegramApiHash(),
        sessionFile: this.getSessionFilePath(),
      },
    };
  }

  getTelegramApiId(): number {
    return this.configService.get('TELEGRAM_API_ID', { infer: true });
  }

  getTelegramApiHash(): string {
    return this.configService.get('TELEGRAM_API_HASH', { infer: true });
  }

  getSessionFilePath(): string {
    const configuredPath = this.configService.get('TELEGRAM_SESSION_FILE', {
      infer: true,
    });
    return resolve(process.cwd(), configuredPath);
  }
}
