import { Cars } from "@/domain/entities/cars";

export interface CarsRepositoryInterface {
    add(car: Cars): Promise<void>;
    remove(id: number): Promise<void>;
    update(car: Cars): Promise<void>;
    getAll(): Promise<Cars[]>;
    getById(id: number): Promise<Cars | null>;
}