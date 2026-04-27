import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { PagesModule } from './pages/pages.module';
import { LeadsModule } from './leads/leads.module';

@Module({
  imports: [DatabaseModule, PagesModule, LeadsModule],
})
export class AppModule {}
