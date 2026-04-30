import React from 'react';
import { useAppContext } from '../context/AppContext';

const AdminPanel = () => {
  const { garages, reservations } = useAppContext();

  const rentedGarages = garages.filter(g => 
    reservations.some(r => r.garageId === g.id)
  );

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Panel de Administración</h2>
        <p>Gestión de alquileres y supervisión de distribución de ingresos.</p>
      </div>
      
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Dirección</th>
              <th>Alquiler Mensual</th>
              <th>Finca (10%)</th>
              <th>Propietario (70%)</th>
              <th>Plataforma (20%)</th>
            </tr>
          </thead>
          <tbody>
            {rentedGarages.map(garage => (
              <tr key={garage.id}>
                <td style={{ fontWeight: '600' }}>{garage.address}</td>
                <td style={{ color: 'var(--primary)', fontWeight: '700' }}>{garage.price}€</td>
                <td><span className="income-pill pill-finca">{(garage.price * 0.1).toFixed(2)}€</span></td>
                <td><span className="income-pill pill-owner">{(garage.price * 0.7).toFixed(2)}€</span></td>
                <td><span className="income-pill pill-platform">{(garage.price * 0.2).toFixed(2)}€</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
