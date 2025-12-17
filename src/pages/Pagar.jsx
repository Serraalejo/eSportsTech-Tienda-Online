import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Pagar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { usuario } = useAuth();

  const carrito = location.state?.carrito || [];

  const total = carrito.reduce(
    (sum, item) => sum + Number(item.precio),
    0
  );

  const confirmarPago = () => {
    alert("Pago realizado con éxito");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Finalizar Compra</h2>

      <p><strong>Usuario:</strong> {usuario?.email}</p>

      <hr />

      {carrito.length === 0 ? (
        <p>No hay productos para pagar.</p>
      ) : (
        <>
          <h3>Productos</h3>

          {carrito.map((item) => (
            <div key={item.id}>
              {item.nombre} — ${Number(item.precio).toFixed(2)}
            </div>
          ))}

          <hr />

          <h3>Total: ${total.toFixed(2)}</h3>

          <button onClick={confirmarPago}>Confirmar Pago</button>
        </>
      )}
    </div>
  );
}
