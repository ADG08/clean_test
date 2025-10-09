import axios from 'axios';
import { AddCarRequest, AddCarResponse } from '../types/car';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const carService = {
  async addCar(carData: AddCarRequest): Promise<AddCarResponse> {
    try {
      const response = await api.post('/cars', carData);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.error || 'Failed to add car');
      }
      throw new Error('Network error');
    }
  },

  async getHealth(): Promise<{ status: string; timestamp: string }> {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      throw new Error('Health check failed');
    }
  },
};
