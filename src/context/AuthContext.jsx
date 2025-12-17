import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true); // ⬅️ nuevo

  useEffect(() => {
    const saved = localStorage.getItem("usuario");
    if (saved) setUsuario(JSON.parse(saved));
    setLoading(false); // ⬅️ evita que la Navbar se renderice antes de tiempo
  }, []);

  const login = (email) => {
    const user = { email };
    setUsuario(user);
    localStorage.setItem("usuario", JSON.stringify(user));
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem("usuario");
  };

  // Si está cargando, devolvemos null o un loader
  if (loading) return null;

  return (
    <AuthContext.Provider value={{ usuario, login, logout, loading }}>

      {children}
    </AuthContext.Provider>
  );
};
