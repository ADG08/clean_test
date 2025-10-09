import { Cars } from "@/domain/entities/cars";
import { CarsRepositoryInterface } from "@/application/repositories/cars";

export class InMemoryCarsRepository implements CarsRepositoryInterface {
    public constructor(
        private readonly cars: Array<Cars>
    ) {}

    public async add(car: Cars): Promise<void> {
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

    public async update(car: Cars): Promise<void> {
        const carsIndex = this.cars.findIndex(x => {
            return car.id === x.id;
        })
        this.cars[carsIndex] = car;
    }

    public async getAll(): Promise<Cars[]> {
        return this.cars;
    }

    public async getById(id: number): Promise<Cars | null> {
        return this.cars.find(x => {
            return id === x.id;
        }) || null;
    }
}