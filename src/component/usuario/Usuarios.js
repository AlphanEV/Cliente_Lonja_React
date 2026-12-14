import React, { useEffect, useState, Fragment } from "react";
import clienteAxios from "../../config/axios";
import { exito, error } from "../../helpers/alertas";

const Usuarios = ({ usuario }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({
    correo: "",
    password: "",
    rol: "empleado",
    nombre: ""
  });

  const consultar = async () => {
    const r = await clienteAxios.get("/api/usuarios");
    setUsuarios(r.data);
  };

  useEffect(() => {
    consultar();
  }, []);

  const actualizar = e => setForm({ ...form, [e.target.name]: e.target.value });

  const crear = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.post("/api/crearUsuario", form);
      exito("Usuario creado");
      setForm({ correo: "", password: "", rol: "empleado", nombre: "" });
      consultar();
    } catch {
      error("No se pudo crear");
    }
  };

  const cambiarRol = async (id, rol) => {
    try {
      await clienteAxios.put(`/api/usuarios/${id}`, { rol });
      exito("Rol actualizado");
      consultar();
    } catch {
      error("No se pudo actualizar");
    }
  };

  if (usuario?.rol !== "admin") {
    return <p>Solo el usuario admin puede administrar usuarios.</p>;
  }

  return (
    <Fragment>
      <h2>Usuarios</h2>
      <div className="formulario" style={{ marginBottom: 20 }}>
        <h3>Nuevo usuario</h3>
        <form onSubmit={crear}>
          <div className="campo">
            <label>Nombre</label>
            <input name="nombre" value={form.nombre} onChange={actualizar} />
          </div>
          <div className="campo">
            <label>Correo</label>
            <input type="email" name="correo" value={form.correo} onChange={actualizar} required />
          </div>
          <div className="campo">
            <label>Contraseña</label>
            <input type="password" name="password" value={form.password} onChange={actualizar} required />
          </div>
          <div className="campo">
            <label>Rol</label>
            <select name="rol" value={form.rol} onChange={actualizar}>
              <option value="admin">admin</option>
              <option value="empleado">empleado</option>
            </select>
          </div>
          <input type="submit" className="btn btn-verde" value="Crear" />
        </form>
      </div>

      <ul className="listado">
        {usuarios.map(u => (
          <li key={u._id}>
            <p>
              {u.nombre} - {u.correo} ({u.rol})
            </p>
            <div>
              <button
                className="btn btn-azul"
                onClick={() => cambiarRol(u._id, u.rol === "admin" ? "empleado" : "admin")}
              >
                Cambiar a {u.rol === "admin" ? "empleado" : "admin"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Fragment>
  );
};

export default Usuarios;