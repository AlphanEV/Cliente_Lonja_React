import React, { useEffect, useState } from "react";
import clienteAxios from "../../config/axios";
import { useNavigate } from "react-router-dom";
import { exito, error } from "../../helpers/alertas";

const NuevaEspecie = () => {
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
      const r = await clienteAxios.get("/api/consultaTipo");
      setTipos(r.data);
    };
    cargar();
  }, []);

  const actualizar = e => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.post("/api/crearEspecie", form);
      exito("Especie creada");
      navigate("/especies");
    } catch {
      error("No se pudo crear");
    }
  };

  return (
    <div className="formulario">
      <h2>Nueva Especie</h2>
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
          <label>Imagen (URL o nombre de archivo)</label>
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
        <input type="submit" className="btn btn-verde" value="Guardar" />
      </form>
    </div>
  );
};

export default NuevaEspecie;