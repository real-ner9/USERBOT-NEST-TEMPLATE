import { Module } from '@nestjs/common';
import { AppConfigModule } from '../config/config.module';
import { TelegramClientService } from './telegram.client';
import { TelegramService } from './telegram.service';

@Module({
  imports: [AppConfigModule],
  providers: [TelegramService, TelegramClientService],
})
export class TelegramModule {}
