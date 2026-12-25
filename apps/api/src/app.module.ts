import { Module } from '@nestjs/common';
import { PortfolioController } from './portfolio.controller';
import { DatabaseService } from './database.service';
import { AuthService } from './auth.service';
import { AdminGuard } from './auth.guard';

@Module({
  controllers: [PortfolioController],
  providers: [DatabaseService, AuthService, AdminGuard],
})
export class AppModule {}
