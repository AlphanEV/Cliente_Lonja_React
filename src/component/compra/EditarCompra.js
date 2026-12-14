import React, { useEffect, useState } from "react";
import clienteAxios from "../../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import { exito, error } from "../../helpers/alertas";

const EditarCompra = () => {
  const { id } = useParams();

  const [form, setForm] = useState({
    id_cmp: "",
    id_cpr: "",
    fecha: ""
  });

  const [lotesCompra, setLotesCompra] = useState([]);
  const [compradores, setCompradores] = useState([]);
  const [lotes, setLotes] = useState([]);
  const [total, setTotal] = useState(0);

  const navigate = useNavigate();

  /* ============================================================
     CARGA INICIAL
  ============================================================ */

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const rCompra = await clienteAxios.get(`/api/consultaCompra/${id}`);
        const rCpr = await clienteAxios.get("/api/consultaComprador");
        const rLote = await clienteAxios.get("/api/consultaLote");

        setForm({
          id_cmp: rCompra.data.id_cmp,
          id_cpr: rCompra.data.id_cpr?._id || rCompra.data.id_cpr,
          fecha: rCompra.data.fecha
            ? rCompra.data.fecha.substring(0, 10)
            : ""
        });

        const lotesInicial = rCompra.data.lotes.map(l => ({
          id_lte: l.id_lte?._id || l.id_lte
        }));

        setLotesCompra(lotesInicial);
        setCompradores(rCpr.data);
        setLotes(rLote.data);

        calcularTotal(lotesInicial, rLote.data);
      } catch (err) {
        console.log(err);
        error("No se pudo cargar la información");
      }
    };

    cargarDatos();
  }, [id]);

  /* ============================================================
     CALCULAR TOTAL
  ============================================================ */
  const calcularTotal = (lista, referencia = null) => {
    const ref = referencia || lotes;

    const totalCalc = lista.reduce((acc, l) => {
      const loteSel = ref.find(lo => lo._id === l.id_lte);
      if (!loteSel) return acc;

      return acc + loteSel.kilos * loteSel.precio_kilo_salida;
    }, 0);

    setTotal(totalCalc);
  };

  const actualizarForm = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ============================================================
     MANEJO DE LOTES
  ============================================================ */
  const onChangeLote = (index, idLote) => {
    const copia = [...lotesCompra];
    copia[index] = { id_lte: idLote };
    setLotesCompra(copia);
    calcularTotal(copia);
  };

  const agregarFila = () => {
    setLotesCompra([...lotesCompra, { id_lte: "" }]);
  };

  const eliminarFila = (index) => {
    const copia = [...lotesCompra];
    copia.splice(index, 1);
    setLotesCompra(copia);
    calcularTotal(copia);
  };

  /* ============================================================
     ENVIAR FORMULARIO
  ============================================================ */
  const enviar = async (e) => {
    e.preventDefault();
    try {
      const cuerpo = {
        ...form,
        lotes: lotesCompra.map(l => ({ id_lte: l.id_lte }))
      };

      await clienteAxios.put(`/api/actualizarCompra/${id}`, cuerpo);
      exito("Compra actualizada correctamente");
      navigate("/compras");
    } catch (err) {
      error(err.response?.data?.mensaje || "No se pudo actualizar");
    }
  };

  const idsSeleccionados = lotesCompra.map(l => l.id_lte);

  /* ============================================================
     RENDER
  ============================================================ */

  return (
    <div className="formulario">
      <h2>Editar Compra</h2>

      <form onSubmit={enviar}>
        <div className="campo">
          <label>ID compra</label>
          <input
            name="id_cmp"
            value={form.id_cmp}
            onChange={actualizarForm}
            required
          />
        </div>

        <div className="campo">
          <label>Comprador</label>
          <select
            name="id_cpr"
            value={form.id_cpr}
            onChange={actualizarForm}
            required
          >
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
          <input
            type="date"
            name="fecha"
            value={form.fecha}
            onChange={actualizarForm}
          />
        </div>

        <h3>Lotes</h3>

        {lotesCompra.map((l, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              marginBottom: 10,
              borderRadius: 6
            }}
          >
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
                readOnly
                value={
                  l.id_lte
                    ? lotes.find(lo => lo._id === l.id_lte)?.kilos || 0
                    : 0
                }
              />
            </div>

            <div className="campo">
              <label>Precio kilo</label>
              <input
                type="number"
                readOnly
                value={
                  l.id_lte
                    ? lotes.find(lo => lo._id === l.id_lte)?.precio_kilo_salida ||
                      0
                    : 0
                }
              />
            </div>

            {lotesCompra.length > 1 && (
              <button
                type="button"
                className="btn btn-rojo"
                onClick={() => eliminarFila(index)}
              >
                Quitar lote
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="btn btn-azul"
          onClick={agregarFila}
          style={{ marginBottom: 15 }}
        >
          Agregar lote
        </button>

        <div className="campo">
          <label>Total</label>
          <input type="number" value={total} readOnly />
        </div>

        <input type="submit" className="btn btn-azul" value="Guardar cambios" />
      </form>
    </div>
  );
};

export default EditarCompra;
