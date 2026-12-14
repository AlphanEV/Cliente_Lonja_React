import React, { useEffect, useState } from "react";
import clienteAxios from "../../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import { exito, error } from "../../helpers/alertas";

const EditarComprador = () => {
  const { id } = useParams();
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

  useEffect(() => {
    const cargar = async () => {
      const r = await clienteAxios.get(`/api/consultaComprador/${id}`);
      setForm({
        codigo_cpr: r.data.codigo_cpr,
        nombre: r.data.nombre,
        apellido_paterno: r.data.apellido_paterno || "",
        apellido_materno: r.data.apellido_materno || "",
        direccion: r.data.direccion || "",
        correo: r.data.correo || "",
        telefono: r.data.telefono || ""
      });
    };
    cargar();
  }, [id]);

  const actualizar = e => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.put(`/api/actualizarComprador/${id}`, form);
      exito("Comprador actualizado");
      navigate("/compradores");
    } catch {
      error("No se pudo actualizar");
    }
  };

  return (
    <div className="formulario">
      <h2>Editar Comprador</h2>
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
        <input type="submit" className="btn btn-azul" value="Guardar cambios" />
      </form>
    </div>
  );
};

export default EditarComprador;