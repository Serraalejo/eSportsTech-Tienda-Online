import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import CarritoCompras from "./CarritoPage";
import datosProductos from "../assets/productos.json";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // 🔥 USAR CONTEXTO GLOBAL DEL CARRITO
  const { agregarAlCarrito } = useCarrito();

  useEffect(() => {
    try {
      setProductos(datosProductos.productos);
      setCargando(false);
    } catch (error) {
      console.error("Error:", error);
      setError("Hubo un problema al cargar los productos.");
      setCargando(false);
    }
  }, []);

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <ul id="lista-productos">
        {productos.map((producto) => (
          <li key={producto.id}>
            <h2>{producto.nombre}</h2>
            Descripción: {producto.descripcion}
            <br />
            Precio: ${producto.precio}
            <br />
            <img src={producto.avatar} alt={producto.nombre} width="80%" />

            <Link to={`/productos/${producto.id}`} state={{ producto }}>
              <button className="btn-detalles">Más detalles</button>
            </Link>

            <button
              className="btn-comprar"
              onClick={() => agregarAlCarrito(producto)}
            >
              Comprar
            </button>
          </li>
        ))}
      </ul>

      {/* 🔥 carrito global, no local */}
      <CarritoCompras />
    </>
  );
}

