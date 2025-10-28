import { Car } from "@/domain/entities/CarEntity";
import { CarRepositoryInterface } from "../ports/repositories/CarRepository";

export class AddCarUseCase {
    public constructor(
        private readonly carsRepository: CarRepositoryInterface
    ) {}

    public async execute(car: Car): Promise<Car> {
        await this.carsRepository.add(car);
        return car;
    }
}