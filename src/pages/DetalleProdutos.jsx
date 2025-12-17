import { useLocation, useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import datosProductos from "../assets/productos.json";
import { useCarrito } from "../context/CarritoContext";
import CarritoCompras from "./CarritoPage";

const DetalleProdutos = () => {
  const location = useLocation();
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  // 🔥 USAR CARRITO GLOBAL, NO LOCAL
  const { agregarAlCarrito } = useCarrito();

  useEffect(() => {
    if (location.state?.producto) {
      setProducto(location.state.producto);
      setCargando(false);
    } else {
      const productoEncontrado = datosProductos.productos.find(
        (p) => p.id === parseInt(id)
      );
      setProducto(productoEncontrado);
      setCargando(false);
    }
  }, [location.state, id]);

  if (cargando) return <p>Cargando producto...</p>;
  if (!producto) return <p>Producto no encontrado</p>;

  return (
    <div className="producto-detalle-container">

      <div className="producto-detalle">
        <div className="imagen-container">
          <img src={producto.avatar} alt={producto.nombre} />
        </div>

        <div className="info-container">
          <h1>{producto.nombre}</h1>
          <p className="descripcion">{producto.descripcion}</p>
          <p className="precio">${producto.precio}</p>

          <div className="botones-detalle">
            <button
              className="btn-agregar"
              onClick={() => agregarAlCarrito(producto)}
            >
              Agregar al Carrito
            </button>

            <Link to="/productos">
              <button className="btn-volver">Volver a Productos</button>
            </Link>
          </div>
        </div>
      </div>

      {/* 🔥 Carrito global, sin props */}
      <CarritoCompras />
    </div>
  );
};

export default DetalleProdutos;
