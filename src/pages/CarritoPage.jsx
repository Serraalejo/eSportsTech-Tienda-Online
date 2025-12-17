import React from "react";
import { useNavigate } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import { v4 as uuidv4 } from "uuid"; // Importamos UUID
import "./Carrito.css"; // Asegúrate de importar el CSS

export default function CarritoPage() {
  const navigate = useNavigate();
  const { carrito, vaciarCarrito, actualizarCantidad, eliminarProducto } = useCarrito();

  // Asignar un ID único a cada producto si no tiene uno
  const carritoConIdUnico = carrito.map(item => ({
    ...item,
    uniqueId: item.uniqueId || uuidv4(), // Genera un ID único si no tiene
  }));

  const irAPagar = () => {
    navigate("/pagar", { state: { carrito } });
  };

  const total = carritoConIdUnico.reduce(
    (sum, item) => sum + Number(item.precio) * item.cantidad,
    0
  );

  // Función para aumentar la cantidad de un producto
  const aumentarCantidad = (item) => {
    actualizarCantidad(item.id, item.cantidad + 1);
  };

  // Función para reducir la cantidad de un producto
  const disminuirCantidad = (item) => {
    if (item.cantidad > 1) {
      actualizarCantidad(item.id, item.cantidad - 1);
    }
  };

  return (
    <div className="carrito-container">
      <h2>Carrito de Compras</h2>

      {carritoConIdUnico.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          {carritoConIdUnico.map((item) => (
            <div key={item.uniqueId} className="producto">
              <div className="producto-info">
                <h3>{item.nombre}</h3>
                <p>${Number(item.precio).toFixed(2)}</p>
                <p>Cantidad: {item.cantidad}</p>
              </div>

              <div className="producto-cantidad">
                <button onClick={() => aumentarCantidad(item)}>+</button>
                <button onClick={() => disminuirCantidad(item)}>-</button>
                <button
                  className="eliminar-btn"
                  onClick={() => eliminarProducto(item.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          <div className="total">
            <hr />
            <h3>Total: ${total.toFixed(2)}</h3>
          </div>

          <div className="button-container">
            <button className="vaciar-btn" onClick={vaciarCarrito}>
              Vaciar Carrito
            </button>
            <button className="pagar-btn" onClick={irAPagar}>
              Pagar
            </button>
          </div>
        </>
      )}
    </div>
  );
}
