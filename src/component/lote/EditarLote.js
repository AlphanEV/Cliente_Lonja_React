import React, { useEffect, useState } from "react";
import clienteAxios from "../../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import { exito, error } from "../../helpers/alertas";

const EditarLote = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    id_lte: "",
    kilos: "",
    numero_cajas: "",
    precio_kilo_salida: "",
    id_epe: "",
    vendido: false
  });
  const [especies, setEspecies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const cargar = async () => {
      const rLote = await clienteAxios.get(`/api/consultaLote/${id}`);
      const rEsp = await clienteAxios.get("/api/consultaEspecie?soloActivas=false");
      setForm({
        id_lte: rLote.data.id_lte,
        kilos: rLote.data.kilos,
        numero_cajas: rLote.data.numero_cajas || "",
        precio_kilo_salida: rLote.data.precio_kilo_salida,
        id_epe: rLote.data.id_epe?._id || rLote.data.id_epe,
        vendido: rLote.data.vendido
      });
      setEspecies(rEsp.data);
    };
    cargar();
  }, [id]);

  const actualizar = e => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await clienteAxios.put(`/api/actualizarLote/${id}`, form);
      exito("Lote actualizado");
      navigate("/lotes");
    } catch {
      error("No se pudo actualizar");
    }
  };

  return (
    <div className="formulario">
      <h2>Editar Lote</h2>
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
        <div className="campo">
          <label>
            <input
              type="checkbox"
              name="vendido"
              checked={form.vendido}
              onChange={actualizar}
              disabled
            />
            {" "}Vendido (se marca automáticamente por las compras)
          </label>
        </div>
        <input type="submit" className="btn btn-azul" value="Guardar cambios" />
      </form>
    </div>
  );
};

export default EditarLote;