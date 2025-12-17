import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import datosProductos from "../assets/productos.json";

import { Row, Col, Button, Card } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const { agregarAlCarrito } = useCarrito();

  useEffect(() => {
    try {
      setProductos(datosProductos.productos);
      setCargando(false);
    } catch (err) {
      console.error(err);
      setError("Hubo un problema al cargar los productos.");
      setCargando(false);
    }
  }, []);

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container py-4">
      <h1 className="mb-4">Productos</h1>

      <Row>
        {productos.map((producto) => (
          <Col key={producto.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card>
              <Card.Img variant="top" src={producto.avatar} />

              <Card.Body>
                <Card.Title>{producto.nombre}</Card.Title>
                <Card.Text>{producto.descripcion}</Card.Text>
                <Card.Text>
                  <strong>${producto.precio}</strong>
                </Card.Text>

                <Button
                  variant="primary"
                  onClick={() => agregarAlCarrito(producto)}
                >
                  <FaShoppingCart /> Agregar al Carrito
                </Button>

                <Link to={`/productos/${producto.id}`} state={{ producto }}>
                  <Button variant="link">Más detalles</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
