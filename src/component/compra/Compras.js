import React, { useEffect, useState, Fragment } from "react";
import { Link } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { confirmar, exito, error } from "../../helpers/alertas";

const Compras = ({ usuario }) => {
  const [compras, setCompras] = useState([]);

  const consultar = async () => {
    const r = await clienteAxios.get("/api/consultaCompra");
    setCompras(r.data);
  };

  useEffect(() => {
    consultar();
  }, []);

  const eliminar = async (id) => {
    const r = await confirmar("¿Eliminar compra?", "No se liberarán sus lotes");
    if (r.isConfirmed) {
      try {
        await clienteAxios.delete(`/api/eliminarCompra/${id}`);
        exito("Compra eliminada");
        consultar();
      } catch {
        error("No se pudo eliminar");
      }
    }
  };

  return (
    <Fragment>
      <h2>Compras</h2>
      <Link to="/compras/nueva" className="btn btn-verde">Nueva Compra</Link>
      <ul className="listado">
        {compras.map(c => (
          <li key={c._id}>
            <p><strong>Compra:</strong> {c.id_cmp}</p>
            <p>
              Comprador: {c.id_cpr?.nombre} {c.id_cpr?.apellido_paterno}
            </p>
            <p>Total: <strong>${c.precio_total}</strong></p>
            <h4>Lotes:</h4>
            <ul>
              {c.lotes.map((l, idx) => (
                <li key={idx}>
                  Lote: {l.id_lte?.id_lte} — 
                  Especie: {l.id_lte?.id_epe?.nombre} — 
                  Tipo: {l.id_lte?.id_epe?.id_tpo?.nombre} — 
                  Kilos: {l.kilos_comprados} — 
                  Precio kilo: ${l.precio_kilo_final} — 
                  Subtotal: ${l.subtotal}
                </li>
              ))}
            </ul>
            <div>
              <Link to={`/compras/editar/${c._id}`} className="btn btn-azul">
                Editar
              </Link>
              <button className="btn btn-rojo" onClick={() => eliminar(c._id)}>
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Fragment>
  );
};

export default Compras;