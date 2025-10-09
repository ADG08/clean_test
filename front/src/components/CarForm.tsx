import React, { useState } from 'react';
import { AddCarRequest } from '../types/car';
import { carService } from '../services/api';

interface CarFormProps {
  onCarAdded: (car: AddCarRequest) => void;
}

export const CarForm: React.FC<CarFormProps> = ({ onCarAdded }) => {
  const [formData, setFormData] = useState<AddCarRequest>({
    id: 0,
    brand: '',
    model: '',
    maxFuelCapacity: 100,
    fuel: 100,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'id' || name === 'maxFuelCapacity' || name === 'fuel' 
        ? parseInt(value) || 0 
        : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await carService.addCar(formData);
      setMessage({ type: 'success', text: 'Voiture ajoutée avec succès !' });
      onCarAdded(formData);
      
      // Reset form
      setFormData({
        id: 0,
        brand: '',
        model: '',
        maxFuelCapacity: 100,
        fuel: 100,
      });
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? error.message : 'Erreur inconnue' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>🚗 Ajouter une nouvelle voiture</h2>
      
      {message && (
        <div className={message.type === 'success' ? 'success' : 'error'}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="id">ID *</label>
          <input
            type="number"
            id="id"
            name="id"
            value={formData.id}
            onChange={handleChange}
            required
            min="1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="brand">Marque *</label>
          <input
            type="text"
            id="brand"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            required
            placeholder="ex: Toyota"
          />
        </div>

        <div className="form-group">
          <label htmlFor="model">Modèle *</label>
          <input
            type="text"
            id="model"
            name="model"
            value={formData.model}
            onChange={handleChange}
            required
            placeholder="ex: Corolla"
          />
        </div>

        <div className="form-group">
          <label htmlFor="maxFuelCapacity">Capacité max d'essence</label>
          <input
            type="number"
            id="maxFuelCapacity"
            name="maxFuelCapacity"
            value={formData.maxFuelCapacity}
            onChange={handleChange}
            min="1"
            max="200"
          />
        </div>

        <div className="form-group">
          <label htmlFor="fuel">Niveau d'essence actuel</label>
          <input
            type="number"
            id="fuel"
            name="fuel"
            value={formData.fuel}
            onChange={handleChange}
            min="0"
            max={formData.maxFuelCapacity}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Ajout en cours...' : 'Ajouter la voiture'}
        </button>
      </form>
    </div>
  );
};
