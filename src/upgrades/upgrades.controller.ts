import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UpgradesService } from './upgrades.service';
import { CreateUpgradeDto } from './dto/create-upgrade.dto';
import { UpdateUpgradeDto } from './dto/update-upgrade.dto';

@Controller('upgrades')
export class UpgradesController {
  constructor(private readonly upgradesService: UpgradesService) {}

  @Post()
  create(@Body() createUpgradeDto: CreateUpgradeDto) {
    return this.upgradesService.create(createUpgradeDto);
  }

  @Get()
  findAll() {
    return this.upgradesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.upgradesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUpgradeDto: UpdateUpgradeDto) {
    return this.upgradesService.update(+id, updateUpgradeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.upgradesService.remove(+id);
  }
}
