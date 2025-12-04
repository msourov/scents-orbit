import {createContext, useContext, useState, useEffect} from 'react';
import PropTypes from 'prop-types';
const UserContext = createContext();

export const UserContextProvider = ({children}) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'user') setUser(JSON.parse(e.newValue));
    };

    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser(storedUser);
    }
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const isAdmin = user?.role === 'admin';
  const isSupplier = user?.is_supplier;

  return (
    <UserContext.Provider value={{isAdmin, isSupplier}}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => useContext(UserContext);

UserContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
