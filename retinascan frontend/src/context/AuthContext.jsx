import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (role) => {
    const userData = {
      id: 1,
      name: role === "hospital" ? "RetinaCare Medical Center"
        : role === "doctor" ? "Dr. Sarah Chen"
        : role === "technician" ? "Emily Rodriguez"
        : "John Anderson",
      email: role === "hospital" ? "admin@retinacare.com"
        : role === "doctor" ? "sarah.chen@retinacare.com"
        : role === "technician" ? "emily.r@retinacare.com"
        : "john.anderson@email.com",
      role,
      avatar: "",
    };
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
