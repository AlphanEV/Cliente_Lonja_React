import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { exito, error } from "../../helpers/alertas";

const EditarTipo = () => {
  const { id } = useParams();
  const [form, setForm] = useState({ id_tpo: "", nombre: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const cargar = async () => {
      const r = await clienteAxios.get(`/api/consultaTipo/${id}`);
      setForm({ id_tpo: r.data.id_tpo, nombre: r.data.nombre });
    };
    cargar();
  }, [id]);

  const actualizar = e => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.put(`/api/actualizarTipo/${id}`, form);
      exito("Tipo actualizado");
      navigate("/tipos");
    } catch {
      error("No se pudo actualizar");
    }
  };

  return (
    <div className="formulario">
      <h2>Editar Tipo</h2>
      <form onSubmit={enviar}>
        <div className="campo">
          <label>ID tipo</label>
          <input name="id_tpo" value={form.id_tpo} onChange={actualizar} required />
        </div>
        <div className="campo">
          <label>Nombre</label>
          <input name="nombre" value={form.nombre} onChange={actualizar} required />
        </div>
        <input type="submit" className="btn btn-azul" value="Guardar cambios" />
      </form>
    </div>
  );
};

export default EditarTipo;