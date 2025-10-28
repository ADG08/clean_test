import { Car } from "@/domain/entities/CarEntity";

export interface CarRepositoryInterface {
    add(car: Car): Promise<void>;
    remove(id: number): Promise<void>;
    update(car: Car): Promise<void>;
    getAll(): Promise<Car[]>;
    getById(id: number): Promise<Car | null>;
}