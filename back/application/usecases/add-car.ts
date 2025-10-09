import { Cars } from "@/domain/entities/cars";
import { CarsRepositoryInterface } from "../repositories/cars";

export class AddCarUseCase {
    public constructor(
        private readonly carsRepository: CarsRepositoryInterface
    ) {}

    public async execute(car: Cars): Promise<Cars> {
        await this.carsRepository.add(car);
        return car;
    }
}