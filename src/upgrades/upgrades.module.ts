import { Module } from '@nestjs/common';
import { UpgradesService } from './upgrades.service';
import { UpgradesController } from './upgrades.controller';

@Module({
  controllers: [UpgradesController],
  providers: [UpgradesService],
})
export class UpgradesModule {}
