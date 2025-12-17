import { useEffect, useState } from "react";
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../services/apiProductos";

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Formulario
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
    avatar: "",  // Asegúrate de usar un avatar de imagen
  });

  const [editId, setEditId] = useState(null); // si tiene valor → EDITANDO

  // Cargar productos al iniciar
  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      setLoading(true);
      const data = await obtenerProductos();
      setProductos(data);
    } catch (err) {
      setError("Error al cargar productos");
    } finally {
      setLoading(false);
    }
  };

  // Cambios en formulario
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Crear o actualizar producto
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre || !form.precio || form.descripcion.length < 10) {
      alert("Todos los campos son obligatorios. Descripción mínimo 10 caracteres.");
      return;
    }

    try {
      if (editId) {
        await actualizarProducto(editId, form);
        alert("Producto actualizado");
      } else {
        await crearProducto(form);
        alert("Producto creado");
      }

      setForm({ nombre: "", precio: "", descripcion: "", avatar: "" });
      setEditId(null);
      cargarProductos();
    } catch {
      alert("Error al guardar el producto");
    }
  };

  const handleEditar = (producto) => {
    setEditId(producto.id);
    setForm({
      nombre: producto.nombre,
      precio: producto.precio,
      descripcion: producto.descripcion,
      avatar: producto.avatar, // Asegúrate de usar el campo avatar para la imagen
    });
  };

  const handleEliminar = async (id) => {
    if (!confirm("¿Seguro que querés eliminar este producto?")) return;

    try {
      await eliminarProducto(id);
      cargarProductos();
    } catch {
      alert("Error al eliminar producto");
    }
  };

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin de Productos</h1>

      {/* FORMULARIO */}
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        /><br />

        <input
          type="number"
          name="precio"
          placeholder="Precio"
          value={form.precio}
          onChange={handleChange}
        /><br />

        <textarea
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="avatar"
          placeholder="URL Imagen"
          value={form.avatar}
          onChange={handleChange}
        /><br />

        <button type="submit">
          {editId ? "Actualizar Producto" : "Crear Producto"}
        </button>
      </form>

      {/* LISTA DE PRODUCTOS */}
      <h2>Listado de Productos</h2>

      {productos.length === 0 ? (
        <p>No hay productos.</p>
      ) : (
        productos.map((prod) => (
          <div key={prod.id} style={{ marginBottom: 10 }}>
            <strong>{prod.nombre}</strong> - ${prod.precio}
            <br />
            {prod.descripcion}
            <br />
            <button onClick={() => handleEditar(prod)}>Editar</button>
            <button onClick={() => handleEliminar(prod.id)}>Eliminar</button>
          </div>
        ))
      )}
    </div>
  );
}
