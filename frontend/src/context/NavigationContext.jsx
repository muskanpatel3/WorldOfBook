import React, { createContext, useContext, useState, useEffect } from 'react';
import { getNavigation } from '../services/api';

const NavigationContext = createContext();

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};

export const NavigationProvider = ({ children }) => {
  const [navigation, setNavigation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNavigation = async () => {
    try {
      setLoading(true);
      const data = await getNavigation();
      setNavigation(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch navigation');
      console.error('Error fetching navigation:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNavigation();
  }, []);

  const refreshNavigation = () => {
    fetchNavigation();
  };

  const value = {
    navigation,
    loading,
    error,
    refreshNavigation
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};