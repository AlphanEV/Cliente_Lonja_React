import React, { useEffect, useState } from "react";
import clienteAxios from "../../config/axios";
import { useNavigate } from "react-router-dom";
import { exito, error } from "../../helpers/alertas";

const NuevoLote = () => {
  const [form, setForm] = useState({
    id_lte: "",
    kilos: "",
    numero_cajas: "",
    precio_kilo_salida: "",
    id_epe: ""
  });
  const [especies, setEspecies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const cargar = async () => {
      const r = await clienteAxios.get("/api/consultaEspecie?soloActivas=true");
      setEspecies(r.data);
    };
    cargar();
  }, []);

  const actualizar = e => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.post("/api/crearLote", form);
      exito("Lote creado");
      navigate("/lotes");
    } catch {
      error("No se pudo crear");
    }
  };

  return (
    <div className="formulario">
      <h2>Nuevo Lote</h2>
      <form onSubmit={enviar}>
        <div className="campo">
          <label>ID lote</label>
          <input name="id_lte" value={form.id_lte} onChange={actualizar} required />
        </div>
        <div className="campo">
          <label>Kilos</label>
          <input type="number" name="kilos" value={form.kilos} onChange={actualizar} required />
        </div>
        <div className="campo">
          <label>Número de cajas</label>
          <input type="number" name="numero_cajas" value={form.numero_cajas} onChange={actualizar} />
        </div>
        <div className="campo">
          <label>Precio kilo salida</label>
          <input type="number" step="0.01" name="precio_kilo_salida" value={form.precio_kilo_salida} onChange={actualizar} required />
        </div>
        <div className="campo">
          <label>Especie</label>
          <select name="id_epe" value={form.id_epe} onChange={actualizar} required>
            <option value="">-- Seleccione --</option>
            {especies.map(e => (
              <option key={e._id} value={e._id}>
                {e.id_epe} - {e.nombre}
              </option>
            ))}
          </select>
        </div>
        <input type="submit" className="btn btn-verde" value="Guardar" />
      </form>
    </div>
  );
};

export default NuevoLote;