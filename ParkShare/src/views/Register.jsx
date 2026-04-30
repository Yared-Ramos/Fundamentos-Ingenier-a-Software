import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'arrendatario' });
  const { registerUser } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    registerUser(formData);
    navigate('/garages');
  };

  return (
    <div className="view-container">
      <div className="auth-form-container">
        <div className="view-header">
          <h2>Únete a ParkShare</h2>
          <p>Crea tu cuenta y empieza a compartir o reservar.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre Completo</label>
            <input 
              className="form-input"
              type="text" 
              placeholder="Ej. Juan Pérez" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input 
              className="form-input"
              type="email" 
              placeholder="juan@ejemplo.com" 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Contraseña</label>
            <input 
              className="form-input"
              type="password" 
              placeholder="••••••••" 
              value={formData.password} 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Tipo de Usuario</label>
            <select 
              className="form-input"
              value={formData.role} 
              onChange={(e) => setFormData({...formData, role: e.target.value})}
            >
              <option value="arrendatario">Arrendatario (Quiero aparcar)</option>
              <option value="arrendador">Arrendador (Tengo una plaza)</option>
              <option value="administrador">Administrador de Finca</option>
            </select>
          </div>
          <button type="submit" className="form-btn">Crear Cuenta</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
