import { Module } from '@nestjs/common';
import { CarsController } from '@/infrastructure/framework/nest/cars.controller';
import { HealthController } from '@/infrastructure/framework/nest/health.controller';

@Module({
  imports: [],
  controllers: [CarsController, HealthController],
  providers: [],
})
export class AppModule {}


