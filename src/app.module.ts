import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppConfigModule } from './config/config.module';
import { TelegramModule } from './telegram/telegram.module';

@Module({
  imports: [AppConfigModule, TelegramModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
