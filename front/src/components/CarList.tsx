import React from 'react';
import { Car } from '../types/car';

interface CarListProps {
  cars: Car[];
}

export const CarList: React.FC<CarListProps> = ({ cars }) => {
  if (cars.length === 0) {
    return (
      <div className="card">
        <h2>📋 Liste des voitures</h2>
        <p>Aucune voiture ajoutée pour le moment.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>📋 Liste des voitures ({cars.length})</h2>
      <div className="car-list">
        {cars.map((car) => (
          <div key={car.id} className="car-item">
            <h3>{car.brand} {car.model}</h3>
            <p><strong>ID:</strong> {car.id}</p>
            <p><strong>Essence:</strong> {car.fuel}L / {car.maxFuelCapacity}L</p>
            <p><strong>Niveau:</strong> {Math.round((car.fuel / car.maxFuelCapacity) * 100)}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};
