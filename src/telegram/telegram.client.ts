import { Injectable, Logger } from '@nestjs/common';
import { TelegramClient } from 'telegram';
import { StringSession } from 'telegram/sessions';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { constants as fsConstants } from 'node:fs';
import { dirname } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin as processStdin, stdout as processStdout } from 'node:process';
import { AppConfigService } from '../config/config.service';
import { TelegramEnvConfig } from '../config/config.types';

@Injectable()
export class TelegramClientService {
  private readonly logger = new Logger(TelegramClientService.name);
  private readonly telegramConfig: TelegramEnvConfig;
  private client?: TelegramClient;

  constructor(private readonly config: AppConfigService) {
    this.telegramConfig = this.config.getConfig().telegram;
  }

  public getClient(): TelegramClient | undefined {
    return this.client;
  }

  async disconnect(): Promise<void> {
    if (!this.client) return;
    await this.client.disconnect();
    this.client = undefined;
  }

  async connect(): Promise<TelegramClient> {
    if (this.client) return this.client;
    const sessionString = await this._getSessionString();
    const stringSession = new StringSession(sessionString);
    const client = new TelegramClient(
      stringSession,
      this.telegramConfig.apiId,
      this.telegramConfig.apiHash,
      {
        connectionRetries: 5,
        autoReconnect: true,
      },
    );

    await this._authClient(client);
    await this._persistSession(client);

    this.logger.log('Telegram client подключён');
    return client;
  }

  private async _getSessionString(): Promise<string> {
    const path = this.telegramConfig.sessionFile;
    try {
      await access(path, fsConstants.F_OK);
      const data = await readFile(path, 'utf-8');
      return data.trim();
    } catch {
      return '';
    }
  }

  private async _authClient(client: TelegramClient): Promise<void> {
    this.logger.log(
      'Инициализация Telegram клиента и интерактивная авторизация',
    );
    await client.start({
      phoneNumber: async () => this._ask('Введите номер телефона: '),
      phoneCode: async () => this._ask('Введите код из Telegram: '),
      password: async () => this._ask('Введите пароль 2FA: '),
      onError: (err) => {
        throw new Error('Ошибка авторизации Telegram', err);
      },
    });
  }

  private async _ask(question: string): Promise<string> {
    const rl = createInterface({
      input: processStdin,
      output: processStdout,
    });
    const answer = await rl.question(question);
    rl.close();
    return answer.trim();
  }

  private async _persistSession(client: TelegramClient): Promise<void> {
    const session = client.session.save();
    const path = this.telegramConfig.sessionFile;
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, session as unknown as string, { encoding: 'utf-8' });
  }
}
