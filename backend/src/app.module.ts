import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SupabaseModule } from './supabase/supabase.module';
import { PurchasingModule } from './purchasing/purchasing.module';

@Module({
  imports: [SupabaseModule, PurchasingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
