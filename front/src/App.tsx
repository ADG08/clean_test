import React, { useState, useEffect } from 'react';
import { CarForm } from './components/CarForm';
import { CarList } from './components/CarList';
import { Car } from './types/car';
import { carService } from './services/api';

function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    // Vérifier le statut du serveur
    const checkServerStatus = async () => {
      try {
        await carService.getHealth();
        setServerStatus('online');
      } catch {
        setServerStatus('offline');
      }
    };

    checkServerStatus();
  }, []);

  const handleCarAdded = (newCar: any) => {
    // Simuler l'ajout de la voiture à la liste locale
    // En réalité, on devrait recharger depuis le serveur
    const car: Car = {
      id: newCar.id,
      brand: newCar.brand,
      model: newCar.model,
      maxFuelCapacity: newCar.maxFuelCapacity,
      fuel: newCar.fuel,
    };
    setCars(prev => [...prev, car]);
  };

  return (
    <div className="container">
      <header>
        <h1>🏗️ Clean Architecture - Car Management</h1>
        <div style={{ marginBottom: '2rem' }}>
          <p>
            <strong>Statut du serveur:</strong>{' '}
            <span style={{ 
              color: serverStatus === 'online' ? '#22c55e' : 
                     serverStatus === 'offline' ? '#ef4444' : '#f59e0b'
            }}>
              {serverStatus === 'checking' ? 'Vérification...' :
               serverStatus === 'online' ? '🟢 En ligne' : '🔴 Hors ligne'}
            </span>
          </p>
        </div>
      </header>

      <main>
        <CarForm onCarAdded={handleCarAdded} />
        <CarList cars={cars} />
      </main>

      <footer style={{ marginTop: '3rem', textAlign: 'center', opacity: 0.7 }}>
        <p>Frontend: React + Vite | Backend: Express + Clean Architecture</p>
      </footer>
    </div>
  );
}

export default App;
