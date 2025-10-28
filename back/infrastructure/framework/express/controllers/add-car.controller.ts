import { Request, Response } from 'express';
import { AddCarUseCase } from '@/application/usecases/AddCarUsecase';
import { Car } from '@/domain/entities/CarEntity';
import { InMemoryCarsRepository } from '@/infrastructure/repositories/in-memory/cars';

export class AddCarController {
  private addCarUseCase: AddCarUseCase;

  constructor() {
    // Injection de dépendance - en production, utilisez un container IoC
    const carsRepository = new InMemoryCarsRepository([]);
    this.addCarUseCase = new AddCarUseCase(carsRepository);
  }

  public handle = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id, brand, model, maxFuelCapacity, fuel } = req.body;

      // Validation basique
      if (!id || !brand || !model) {
        res.status(400).json({
          error: 'Missing required fields: id, brand, model are required'
        });
        return;
      }

      // Création de l'entité Car
      const car = new Car(
        id,
        brand,
        model,
        maxFuelCapacity || 100,
        fuel || 100
      );

      // Exécution du use case
      const result = await this.addCarUseCase.execute(car);

      res.status(201).json({
        message: 'Car added successfully',
        data: {
          id: result.id,
          brand: result.brand,
          model: result.model,
          maxFuelCapacity: result.maxFuelCapacity,
          fuel: result.fuel
        }
      });
    } catch (error) {
      console.error('Error adding car:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };
}
