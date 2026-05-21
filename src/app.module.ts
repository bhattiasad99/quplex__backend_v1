import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { AppConfigModule } from './config/app-config.module';
import { DatabaseModule } from './database/database.module';
import { V1Module } from './v1/v1.module';

@Module({
  imports: [AppConfigModule, CommonModule, DatabaseModule, V1Module],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
