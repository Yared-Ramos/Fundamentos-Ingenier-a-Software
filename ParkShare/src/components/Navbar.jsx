import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const { currentUser, logoutUser } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">ParkShare</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/garages">Explorar</Link></li>
        {currentUser ? (
          <>
            {currentUser.role === 'arrendador' && (
              <li><Link to="/add-garage">Publicar Plaza</Link></li>
            )}
            {currentUser.role === 'administrador' && (
              <li><Link to="/admin">Panel de Control</Link></li>
            )}
            {currentUser.role === 'arrendatario' && (
              <li><Link to="/reservations">Mis Reservas</Link></li>
            )}
            <li className="user-info">
              <span>{currentUser.name}</span>
              <button className="logout-btn" onClick={handleLogout}>Cerrar Sesión</button>
            </li>
          </>
        ) : (
          <li><Link to="/register" className="btn-primary" style={{padding: '0.5rem 1rem', borderRadius: '8px'}}>Empezar</Link></li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
