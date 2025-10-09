export interface Car {
  id: number;
  brand: string;
  model: string;
  maxFuelCapacity: number;
  fuel: number;
}

export interface AddCarRequest {
  id: number;
  brand: string;
  model: string;
  maxFuelCapacity?: number;
  fuel?: number;
}

export interface AddCarResponse {
  message: string;
  data: Car;
}
