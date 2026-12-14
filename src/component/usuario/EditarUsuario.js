import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { exito, error } from "../../helpers/alertas";

const EditarUsuario = ({ usuario }) => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    correo: "",
    password: "",
    rol: "",
    nombre: ""
  });

  useEffect(() => {
    if (usuario?.rol !== "admin") return;

    const cargar = async () => {
      try {
        const r = await clienteAxios.get(`/api/usuarios/${id}`);
        setForm({
          correo: r.data.correo,
          password: "",
          rol: r.data.rol,
          nombre: r.data.nombre
        });
      } catch {
        error("No se encontró el usuario");
      }
    };
    cargar();
  }, [id, usuario]);

  if (usuario?.rol !== "admin") {
    return <p className="advertencia">Solo el administrador puede editar usuarios.</p>;
  }

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.put(`/api/usuarios/${id}`, form);
      exito("Usuario actualizado");
      navigate("/usuarios");
    } catch {
      error("No se pudo actualizar");
    }
  };

  return (
    <div className="formulario">
      <h2>Editar Usuario</h2>

      <form onSubmit={enviar}>
        <div className="campo">
          <label>Nombre</label>
          <input required name="nombre" value={form.nombre} onChange={handle} />
        </div>

        <div className="campo">
          <label>Correo</label>
          <input
            required
            type="email"
            name="correo"
            value={form.correo}
            onChange={handle}
          />
        </div>

        <div className="campo">
          <label>Nueva Contraseña (opcional)</label>
          <input
            type="password"
            name="password"
            placeholder="Dejar vacío para no cambiar"
            onChange={handle}
          />
        </div>

        <div className="campo">
          <label>Rol</label>
          <select name="rol" value={form.rol} onChange={handle}>
            <option value="admin">Administrador</option>
            <option value="empleado">Empleado</option>
          </select>
        </div>

        <input className="btn btn-azul" type="submit" value="Guardar cambios" />
      </form>
    </div>
  );
};

export default EditarUsuario;
