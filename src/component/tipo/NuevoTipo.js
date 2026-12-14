import React, { useState } from "react";
import clienteAxios from "../../config/axios";
import { useNavigate } from "react-router-dom";
import { exito, error } from "../../helpers/alertas";

const NuevoTipo = () => {
  const [id_tpo, setIdTpo] = useState("");
  const [nombre, setNombre] = useState("");
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.post("/api/crearTipo", { id_tpo, nombre });
      exito("Tipo creado");
      navigate("/tipos");
    } catch {
      error("No se pudo crear");
    }
  };

  return (
    <div className="formulario">
      <h2>Nuevo Tipo</h2>
      <form onSubmit={enviar}>
        <div className="campo">
          <label>ID tipo</label>
          <input value={id_tpo} onChange={e => setIdTpo(e.target.value)} required />
        </div>
        <div className="campo">
          <label>Nombre</label>
          <input value={nombre} onChange={e => setNombre(e.target.value)} required />
        </div>
        <input type="submit" className="btn btn-verde" value="Guardar" />
      </form>
    </div>
  );
};

export default NuevoTipo;