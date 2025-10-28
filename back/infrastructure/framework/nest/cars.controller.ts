import { Body, Controller, HttpException, HttpStatus, Post } from '@nestjs/common';
import { AddCarUseCase } from '@/application/usecases/AddCarUsecase';
import { Car } from '@/domain/entities/CarEntity';
import { InMemoryCarsRepository } from '@/infrastructure/repositories/in-memory/cars';

type AddCarDto = {
  id: number;
  brand: string;
  model: string;
  maxFuelCapacity?: number;
  fuel?: number;
};

@Controller('cars')
export class CarsController {
  private readonly addCarUseCase: AddCarUseCase;

  constructor() {
    const carsRepository = new InMemoryCarsRepository([]);
    this.addCarUseCase = new AddCarUseCase(carsRepository);
  }

  @Post()
  public async add(@Body() body: AddCarDto) {
    try {
      const { id, brand, model, maxFuelCapacity, fuel } = body;
      if (!id || !brand || !model) {
        throw new HttpException(
          { error: 'Missing required fields: id, brand, model are required' },
          HttpStatus.BAD_REQUEST,
        );
      }

      const numericId = typeof id === 'number' ? id : Number(id);
      if (Number.isNaN(numericId)) {
        throw new HttpException(
          { error: 'Invalid id: must be a number' },
          HttpStatus.BAD_REQUEST,
        );
      }

      const car = new Car(
        numericId,
        brand,
        model,
        maxFuelCapacity ?? 100,
        fuel ?? 100,
      );

      const result = await this.addCarUseCase.execute(car);
      return {
        message: 'Car added successfully',
        data: {
          id: result.id,
          brand: result.brand,
          model: result.model,
          maxFuelCapacity: result.maxFuelCapacity,
          fuel: result.fuel,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}


