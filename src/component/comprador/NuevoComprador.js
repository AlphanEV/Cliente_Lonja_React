import React, { useState } from "react";
import clienteAxios from "../../config/axios";
import { useNavigate } from "react-router-dom";
import { exito, error } from "../../helpers/alertas";

const NuevoComprador = () => {
  const [form, setForm] = useState({
    codigo_cpr: "",
    nombre: "",
    apellido_paterno: "",
    apellido_materno: "",
    direccion: "",
    correo: "",
    telefono: ""
  });
  const navigate = useNavigate();

  const actualizar = e => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.post("/api/crearComprador", form);
      exito("Comprador creado");
      navigate("/compradores");
    } catch {
      error("No se pudo crear");
    }
  };

  return (
    <div className="formulario">
      <h2>Nuevo Comprador</h2>
      <form onSubmit={enviar}>
        <div className="campo">
          <label>Código</label>
          <input name="codigo_cpr" value={form.codigo_cpr} onChange={actualizar} required />
        </div>
        <div className="campo">
          <label>Nombre</label>
          <input name="nombre" value={form.nombre} onChange={actualizar} required />
        </div>
        <div className="campo">
          <label>Apellido paterno</label>
          <input name="apellido_paterno" value={form.apellido_paterno} onChange={actualizar} />
        </div>
        <div className="campo">
          <label>Apellido materno</label>
          <input name="apellido_materno" value={form.apellido_materno} onChange={actualizar} />
        </div>
        <div className="campo">
          <label>Dirección</label>
          <input name="direccion" value={form.direccion} onChange={actualizar} />
        </div>
        <div className="campo">
          <label>Correo</label>
          <input type="email" name="correo" value={form.correo} onChange={actualizar} />
        </div>
        <div className="campo">
          <label>Teléfono</label>
          <input name="telefono" value={form.telefono} onChange={actualizar} />
        </div>
        <input type="submit" className="btn btn-verde" value="Guardar" />
      </form>
    </div>
  );
};

export default NuevoComprador;