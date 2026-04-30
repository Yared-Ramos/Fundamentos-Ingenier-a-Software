import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const AddGarage = () => {
  const [formData, setFormData] = useState({ address: '', price: '', description: '' });
  const { addGarage, currentUser } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addGarage({ 
      ...formData, 
      price: Number(formData.price),
      ownerId: currentUser.id 
    });
    alert('Tu anuncio ha sido publicado. Estará visible tras la validación de documentos.');
    navigate('/garages');
  };

  return (
    <div className="view-container">
      <div className="auth-form-container">
        <div className="view-header">
          <h2>Publicar nueva plaza</h2>
          <p>Completa los detalles para que otros puedan encontrar tu garaje.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Dirección exacta</label>
            <input 
              className="form-input"
              type="text" 
              placeholder="Ej. Calle de Serrano, 25" 
              value={formData.address} 
              onChange={(e) => setFormData({...formData, address: e.target.value})} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Precio Mensual (€)</label>
            <input 
              className="form-input"
              type="number" 
              placeholder="Ej. 120" 
              value={formData.price} 
              onChange={(e) => setFormData({...formData, price: e.target.value})} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Breve descripción</label>
            <textarea 
              className="form-input"
              style={{ minHeight: '100px', resize: 'vertical' }}
              placeholder="Describe las características (vigilancia, tamaño, accesibilidad...)" 
              value={formData.description} 
              onChange={(e) => setFormData({...formData, description: e.target.value})} 
              required 
            />
          </div>
          <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1.5rem' }}>
            * Deberás subir la documentación catastral en tu perfil para que el anuncio sea validado.
          </p>
          <button type="submit" className="form-btn">Publicar Anuncio</button>
        </form>
      </div>
    </div>
  );
};

export default AddGarage;
