import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [garages, setGarages] = useState([
    { 
      id: 1, 
      address: 'Paseo de la Castellana, 12', 
      price: 150, 
      ownerId: 101, 
      status: 'available',
      image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80',
      description: 'Plaza amplia y de fácil acceso, vigilancia 24h.'
    },
    { 
      id: 2, 
      address: 'Calle de Velázquez, 45', 
      price: 180, 
      ownerId: 102, 
      status: 'available',
      image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80',
      description: 'Plaza en parking moderno, cerca del Parque del Retiro.'
    },
    { 
      id: 3, 
      address: 'Calle Mayor, 5', 
      price: 120, 
      ownerId: 103, 
      status: 'rented',
      image: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=800&q=80',
      description: 'Ubicación inmejorable en pleno centro.'
    },
    { 
      id: 4, 
      address: 'Avenida de América, 10', 
      price: 90, 
      ownerId: 104, 
      status: 'available',
      image: 'https://images.unsplash.com/photo-1619335680796-54f13b88c6ba?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Plaza para coche pequeño o moto, muy económica.'
    },
  ]);
  
  const [reservations, setReservations] = useState([
    { id: 1, garageId: 3, userId: 201, date: '2023-10-01', status: 'completed' },
  ]);

  const registerUser = (userData) => {
    const newUser = { ...userData, id: Date.now() };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return newUser;
  };

  const loginUser = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return user;
    }
    return null;
  };

  const logoutUser = () => setCurrentUser(null);

  const addGarage = (garageData) => {
    const newGarage = { 
      ...garageData, 
      id: Date.now(), 
      status: 'available',
      image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80' // Default placeholder
    };
    setGarages([...garages, newGarage]);
  };

  const addReservation = (garageId) => {
    if (!currentUser) return;
    const newRes = {
      id: Date.now(),
      garageId,
      userId: currentUser.id,
      date: new Date().toLocaleDateString(),
      status: 'active'
    };
    setReservations([...reservations, newRes]);
    setGarages(garages.map(g => g.id === garageId ? { ...g, status: 'rented' } : g));
  };

  return (
    <AppContext.Provider value={{
      users, currentUser, garages, reservations,
      registerUser, loginUser, logoutUser, addGarage, addReservation
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
