import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DBconfig } from './configs/DBconfig';
import { ItemsModule } from './items/items.module';
import { InventoriesModule } from './inventories/inventories.module';
import { CasesModule } from './cases/cases.module';
import { UpgradesModule } from './upgrades/upgrades.module';
import { AuctionsModule } from './auctions/auctions.module';
import { TransactionsModule } from './transactions/transactions.module';

@Module({
  imports: [ TypeOrmModule.forRoot(DBconfig), AuthModule, ItemsModule, InventoriesModule, CasesModule, UpgradesModule, AuctionsModule, TransactionsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
