import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    return sessionStorage.getItem('wams_user') || null;
  });

  const login = (username) => {
    sessionStorage.setItem('wams_user', username);
    setUser(username);
  };

  const logout = () => {
    sessionStorage.removeItem('wams_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
