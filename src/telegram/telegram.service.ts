import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { TelegramClientService } from './telegram.client';

@Injectable()
export class TelegramService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(TelegramService.name);

  constructor(
    private readonly clientProvider: TelegramClientService,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.clientProvider.connect();
    this.logger.log('Юзербот подключен');
  }

  async onModuleDestroy(): Promise<void> {
    await this.clientProvider.disconnect();
    this.logger.log('Юзербот выключен');
  }
}
