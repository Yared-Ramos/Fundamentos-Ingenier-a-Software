import React from 'react';
import { useAppContext } from '../context/AppContext';

const GarageList = () => {
  const { garages, addReservation, currentUser } = useAppContext();

  const handleReserve = (id) => {
    if (!currentUser) {
      alert('Debes iniciar sesión para reservar');
      return;
    }
    addReservation(id);
    alert('Reserva realizada con éxito. Puedes ver los detalles en "Mis Reservas".');
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Garajes Disponibles</h2>
        <p>Encuentra el lugar perfecto para tu vehículo en las mejores zonas.</p>
      </div>
      <div className="grid">
        {garages.filter(g => g.status === 'available').map(garage => (
          <div key={garage.id} className="card">
            <img src={garage.image} alt={garage.address} className="card-image" />
            <div className="card-content">
              <h3>{garage.address}</h3>
              <p className="card-description">{garage.description || 'Sin descripción disponible.'}</p>
              <div className="card-footer">
                <div className="price-tag">{garage.price}€ <span>/mes</span></div>
                <button 
                  className="btn-reserve"
                  onClick={() => handleReserve(garage.id)}
                >
                  Reservar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GarageList;
