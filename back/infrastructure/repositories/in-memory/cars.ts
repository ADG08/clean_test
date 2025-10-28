import { Car } from "@/domain/entities/CarEntity";
import { CarRepositoryInterface } from "@/application/ports/repositories/CarRepository";

export class InMemoryCarsRepository implements CarRepositoryInterface {
    public constructor(
        private readonly cars: Array<Car>
    ) {}

    public async add(car: Car): Promise<void> {
        this.cars.push(car);
    }

    public async remove(id: number): Promise<void> {
        const carsIndex = this.cars.findIndex(x => {
            return id === x.id;
        })
        if (carsIndex === -1) {
            throw new Error('Car not found');
        }
        this.cars.splice(carsIndex, 1);
    }

    public async update(car: Car): Promise<void> {
        const carsIndex = this.cars.findIndex(x => {
            return car.id === x.id;
        })
        this.cars[carsIndex] = car;
    }

    public async getAll(): Promise<Car[]> {
        return this.cars;
    }

    public async getById(id: number): Promise<Car | null> {
        return this.cars.find(x => {
            return id === x.id;
        }) || null;
    }
}