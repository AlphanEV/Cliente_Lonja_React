import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { exito, error } from "../../helpers/alertas";

const NuevoUsuario = ({ usuario }) => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    correo: "",
    password: "",
    rol: "",
    nombre: ""
  });

  if (usuario?.rol !== "admin") {
    return <p className="advertencia">Solo el administrador puede crear usuarios.</p>;
  }

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.post("/api/crearUsuario", form);
      exito("Usuario creado correctamente");
      navigate("/usuarios");
    } catch {
      error("No se pudo crear el usuario");
    }
  };

  return (
    <div className="formulario">
      <h2>Nuevo Usuario</h2>

      <form onSubmit={enviar}>
        <div className="campo">
          <label>Nombre</label>
          <input required name="nombre" onChange={handle} />
        </div>

        <div className="campo">
          <label>Correo</label>
          <input required type="email" name="correo" onChange={handle} />
        </div>

        <div className="campo">
          <label>Contraseña</label>
          <input required type="password" name="password" onChange={handle} />
        </div>

        <div className="campo">
          <label>Rol</label>
          <select required name="rol" onChange={handle}>
            <option value="">-- Seleccione --</option>
            <option value="admin">Administrador</option>
            <option value="empleado">Empleado</option>
          </select>
        </div>

        <input type="submit" className="btn btn-verde" value="Guardar" />
      </form>
    </div>
  );
};

export default NuevoUsuario;
