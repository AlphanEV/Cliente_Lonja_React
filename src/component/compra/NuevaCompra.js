import React, { useEffect, useState } from "react";
import clienteAxios from "../../config/axios";
import { useNavigate } from "react-router-dom";
import { exito, error } from "../../helpers/alertas";

const NuevaCompra = () => {
  const [form, setForm] = useState({
    id_cmp: "",
    id_cpr: "",
    fecha: ""
  });
  const [lotesCompra, setLotesCompra] = useState([{ id_lte: "" }]);
  const [compradores, setCompradores] = useState([]);
  const [lotes, setLotes] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const cargar = async () => {
      const rCpr = await clienteAxios.get("/api/consultaComprador");
      const rLote = await clienteAxios.get("/api/consultaLote");
      setCompradores(rCpr.data);
      setLotes(rLote.data);
    };
    cargar();
  }, []);

  const actualizarForm = e => setForm({ ...form, [e.target.name]: e.target.value });

  const recalcular = (lista) => {
    const nuevoTotal = lista.reduce((acc, l) => {
      const loteSel = lotes.find(lo => lo._id === l.id_lte);
      if (!loteSel) return acc;
      const kilos = Number(loteSel.kilos || 0);
      const precio = Number(loteSel.precio_kilo_salida || 0);
      return acc + kilos * precio;
    }, 0);
    setTotal(nuevoTotal);
  };

  const onChangeLote = (index, idLote) => {
    const copia = [...lotesCompra];
    copia[index] = { id_lte: idLote };
    setLotesCompra(copia);
    recalcular(copia);
  };

  const agregarFila = () => {
    setLotesCompra([...lotesCompra, { id_lte: "" }]);
  };

  const eliminarFila = (index) => {
    const copia = [...lotesCompra];
    copia.splice(index, 1);
    setLotesCompra(copia);
    recalcular(copia);
  };

  const enviar = async (e) => {
    e.preventDefault();
    try {
      const cuerpo = {
        ...form,
        lotes: lotesCompra.map(l => ({ id_lte: l.id_lte }))
      };
      await clienteAxios.post("/api/crearCompra", cuerpo);
      exito("Compra creada");
      navigate("/compras");
    } catch (err) {
      error(err.response?.data?.mensaje || "No se pudo crear");
    }
  };

  const idsSeleccionados = lotesCompra.map(l => l.id_lte);

  return (
    <div className="formulario">
      <h2>Nueva Compra</h2>
      <form onSubmit={enviar}>
        <div className="campo">
          <label>ID compra</label>
          <input name="id_cmp" onChange={actualizarForm} required />
        </div>
        <div className="campo">
          <label>Comprador</label>
          <select name="id_cpr" onChange={actualizarForm} required>
            <option value="">-- Seleccione --</option>
            {compradores.map(c => (
              <option key={c._id} value={c._id}>
                {c.codigo_cpr} - {c.nombre}
              </option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label>Fecha</label>
          <input type="date" name="fecha" onChange={actualizarForm} />
        </div>

        <h3>Lotes</h3>
        {lotesCompra.map((l, index) => (
          <div key={index} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
            <div className="campo">
              <label>Lote</label>
              <select
                value={l.id_lte}
                onChange={e => onChangeLote(index, e.target.value)}
                required
              >
                <option value="">-- Seleccione --</option>
                {lotes.map(lo => {
                  const esSeleccionado = idsSeleccionados.includes(lo._id);
                  if (lo.vendido && !esSeleccionado) return null;
                  return (
                    <option key={lo._id} value={lo._id}>
                      {lo.id_lte} - {lo.id_epe?.nombre}
                      {lo.vendido && esSeleccionado ? " (SELECCIONADO)" : ""}
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="campo">
              <label>Kilos</label>
              <input
                type="number"
                value={l.id_lte ? (lotes.find(lo => lo._id === l.id_lte)?.kilos || 0) : 0}
                readOnly
              />
            </div>
            <div className="campo">
              <label>Precio kilo</label>
              <input
                type="number"
                value={l.id_lte ? (lotes.find(lo => lo._id === l.id_lte)?.precio_kilo_salida || 0) : 0}
                readOnly
              />
            </div>
            {lotesCompra.length > 1 && (
              <button type="button" className="btn btn-rojo" onClick={() => eliminarFila(index)}>
                Quitar lote
              </button>
            )}
          </div>
        ))}

        <button type="button" className="btn btn-azul" onClick={agregarFila} style={{ marginBottom: 15 }}>
          Agregar lote
        </button>

        <div className="campo">
          <label>Total</label>
          <input type="number" value={total} readOnly />
        </div>

        <input type="submit" className="btn btn-verde" value="Guardar" />
      </form>
    </div>
  );
};

export default NuevaCompra;