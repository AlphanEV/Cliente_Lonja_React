import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { exito, error } from "../../helpers/alertas";

const EditarEspecie = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    id_epe: "",
    nombre: "",
    imagen: "",
    id_tpo: ""
  });
  const [tipos, setTipos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const cargar = async () => {
      const rEsp = await clienteAxios.get(`/api/consultaEspecie/${id}`);
      const rTipo = await clienteAxios.get("/api/consultaTipo");
      setForm({
        id_epe: rEsp.data.id_epe,
        nombre: rEsp.data.nombre,
        imagen: rEsp.data.imagen || "",
        id_tpo: rEsp.data.id_tpo?._id || rEsp.data.id_tpo
      });
      setTipos(rTipo.data);
    };
    cargar();
  }, [id]);

  const actualizar = e => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.put(`/api/actualizarEspecie/${id}`, form);
      exito("Especie actualizada");
      navigate("/especies");
    } catch {
      error("No se pudo actualizar");
    }
  };

  return (
    <div className="formulario">
      <h2>Editar Especie</h2>
      <form onSubmit={enviar}>
        <div className="campo">
          <label>ID especie</label>
          <input name="id_epe" value={form.id_epe} onChange={actualizar} required />
        </div>
        <div className="campo">
          <label>Nombre</label>
          <input name="nombre" value={form.nombre} onChange={actualizar} required />
        </div>
        <div className="campo">
          <label>Imagen</label>
          <input name="imagen" value={form.imagen} onChange={actualizar} />
        </div>
        <div className="campo">
          <label>Tipo</label>
          <select name="id_tpo" value={form.id_tpo} onChange={actualizar} required>
            <option value="">-- Seleccione --</option>
            {tipos.map(t => (
              <option key={t._id} value={t._id}>
                {t.id_tpo} - {t.nombre}
              </option>
            ))}
          </select>
        </div>
        <input type="submit" className="btn btn-azul" value="Guardar cambios" />
      </form>
    </div>
  );
};

export default EditarEspecie;