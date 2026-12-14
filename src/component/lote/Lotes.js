import React, { useEffect, useState, Fragment } from "react";
import { Link } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { confirmar, exito, error } from "../../helpers/alertas";

const Lotes = ({ usuario }) => {
  const [lotes, setLotes] = useState([]);

  const consultar = async () => {
    const r = await clienteAxios.get("/api/consultaLote");
    setLotes(r.data);
  };

  useEffect(() => {
    consultar();
  }, []);

  const eliminar = async (id) => {
    if (usuario?.rol !== "admin") return;
    const r = await confirmar("¿Eliminar lote?", "No se podrá recuperar");
    if (r.isConfirmed) {
      try {
        await clienteAxios.delete(`/api/eliminarLote/${id}`);
        exito("Lote eliminado");
        consultar();
      } catch {
        error("No se pudo eliminar");
      }
    }
  };

  return (
    <Fragment>
      <h2>Lotes</h2>
      {usuario && (
        <Link to="/lotes/nuevo" className="btn btn-verde">Nuevo Lote</Link>
      )}
      <ul className="listado">
        {lotes.map(l => (
          <li key={l._id}>
            <p>
              <strong>Lote {l.id_lte}</strong> — {l.kilos} kg — ${l.precio_kilo_salida}
              {l.vendido && (
                <span className="badge-rojo" style={{ marginLeft: 8 }}>
                  VENDIDO
                </span>
              )}
            </p>
            <p>
              Especie: {l.id_epe?.nombre} ({l.id_epe?.id_tpo?.nombre})
            </p>
            <div>
              <Link to={`/lotes/editar/${l._id}`} className="btn btn-azul">
                Ver / Editar
              </Link>
              {usuario?.rol === "admin" && !l.vendido && (
                <button className="btn btn-rojo" onClick={() => eliminar(l._id)}>
                  Eliminar
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Fragment>
  );
};

export default Lotes;