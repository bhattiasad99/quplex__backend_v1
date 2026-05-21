import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { V1Controller } from './v1.controller';
import { V1Service } from './v1.service';

@Module({
  imports: [HealthModule],
  controllers: [V1Controller],
  providers: [V1Service],
})
export class V1Module {}
