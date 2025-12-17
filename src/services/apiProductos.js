// 🚀 URL de tu MockAPI (CAMBIA ESTA URL por la tuya real)
const API_URL = "https://66ff823a2b9aac9c997fa848.mockapi.io/productos";

// Obtener todos los productos
export async function obtenerProductos() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
}

// Crear un producto
export async function crearProducto(producto) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });

  if (!res.ok) throw new Error("Error al crear producto");
  return res.json();
}

// Actualizar producto
export async function actualizarProducto(id, producto) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });

  if (!res.ok) throw new Error("Error al actualizar producto");
  return res.json();
}

// Eliminar producto
export async function eliminarProducto(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Error al eliminar producto");
  return res.json();
}
