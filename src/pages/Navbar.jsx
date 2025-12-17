import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  console.log("AUTH CONTEXTO USUARIO:", usuario);


  const cerrarSesion = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.link}>Inicio</Link>
      <Link to="/servicios" style={styles.link}>Servicios</Link>
      <Link to="/productos" style={styles.link}>Productos</Link>
     {/* <Link to="/carrito" style={styles.link}>Carrito</Link> */}

      <div style={{ marginLeft: "auto" }}>
        {/* ❌ Usuario NO logueado */}
        {!usuario && (
          <Link to="/iniciar-sesion" style={styles.link}>
            Iniciar Sesión
          </Link>
        )}

        {/* ✅ Usuario logueado: mostrar email + cerrar sesión */}
        {usuario && (
          <>
            <span style={styles.userText}>{usuario.email}</span>
            <button onClick={cerrarSesion} style={styles.logoutBtn}>
              Cerrar Sesión
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

// 🎨 Estilos opcionales pero copados
const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#222",
    padding: "10px 20px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    marginRight: "20px",
  },
  userText: {
    color: "white",
    marginRight: "10px",
  },
  logoutBtn: {
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    borderRadius: "5px",
  },
};
