import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

export default function NavigationBar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = () => {
    logout();
    navigate("/");
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="px-4">
      <Container>
        <Navbar.Brand as={Link} to="/">
          eSportsTech
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="menu" />
        <Navbar.Collapse id="menu">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/servicios">Servicios</Nav.Link>
            <Nav.Link as={Link} to="/productos">Productos</Nav.Link>
            <Nav.Link as={Link} to="/carrito">
              <FaShoppingCart /> Carrito
            </Nav.Link>
          </Nav>

          <Nav className="ms-auto">
            {/* Usuario NO logueado */}
            {!usuario && (
              <Nav.Link as={Link} to="/iniciar-sesion">
                <FaUser /> Iniciar Sesión
              </Nav.Link>
            )}

            {/* Usuario logueado */}
            {usuario && (
              <>
                <Nav.Link disabled style={{ color: "#ccc" }}>
                  {usuario.email}
                </Nav.Link>

                <Button variant="danger" size="sm" onClick={cerrarSesion}>
                  Cerrar Sesión
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
