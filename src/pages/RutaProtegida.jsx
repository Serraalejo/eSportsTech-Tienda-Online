import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RutaProtegida = ({ children }) => {
  const { usuario, loading } = useAuth();

  if (loading) {
    return <p>Cargando autenticación...</p>;
  }

  return usuario ? children : <Navigate to="/iniciar-sesion" />;
};

export default RutaProtegida;
