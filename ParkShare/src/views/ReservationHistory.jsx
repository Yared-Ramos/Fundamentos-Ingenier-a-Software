import React from 'react';
import { useAppContext } from '../context/AppContext';

const ReservationHistory = () => {
  const { reservations, garages, currentUser } = useAppContext();

  const myReservations = reservations.filter(r => r.userId === currentUser.id);

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Historial de Reservas</h2>
        <p>Gestiona tus aparcamientos activos y consulta recibos pasados.</p>
      </div>

      <div className="history-grid">
        {myReservations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>
            <p>Todavía no has realizado ninguna reserva.</p>
            <a href="/garages" className="btn-secondary" style={{ display: 'inline-block', marginTop: '1rem' }}>Explorar plazas</a>
          </div>
        ) : (
          myReservations.map(res => {
            const garage = garages.find(g => g.id === res.garageId);
            return (
              <div key={res.id} className="history-card">
                <div className="res-info">
                  <h4>{garage?.address || 'Garaje no disponible'}</h4>
                  <p>Reservado el: {res.date}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                  <div className="price-tag" style={{ fontSize: '1.1rem' }}>
                    {garage?.price}€ <span>/mes</span>
                  </div>
                  <span className={`badge badge-${res.status}`}>
                    {res.status === 'active' ? 'Activa' : 'Finalizada'}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ReservationHistory;
