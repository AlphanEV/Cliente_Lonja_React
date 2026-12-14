import React, { useEffect, useState, Fragment } from "react";
import { Link } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { confirmar, exito, error } from "../../helpers/alertas";

const Compradores = ({ usuario }) => {
  const [compradores, setCompradores] = useState([]);

  const consultar = async () => {
    const r = await clienteAxios.get("/api/consultaComprador");
    setCompradores(r.data);
  };

  useEffect(() => {
    consultar();
  }, []);

  const eliminar = async (id) => {
    if (usuario?.rol !== "admin") return;
    const r = await confirmar("¿Eliminar comprador?", "No se podrá recuperar");
    if (r.isConfirmed) {
      try {
        await clienteAxios.delete(`/api/eliminarComprador/${id}`);
        exito("Comprador eliminado");
        consultar();
      } catch {
        error("No se pudo eliminar");
      }
    }
  };

  return (
    <Fragment>
      <h2>Compradores</h2>
      <Link to="/compradores/nuevo" className="btn btn-verde">Nuevo Comprador</Link>
      <ul className="listado">
        {compradores.map(c => (
          <li key={c._id}>
            <p>
              <strong>{c.codigo_cpr}</strong> - {c.nombre} {c.apellido_paterno}
            </p>
            <p>Dirección: {c.direccion}</p>
            <p>Tel: {c.telefono}</p>
            <div>
              <Link to={`/compradores/editar/${c._id}`} className="btn btn-azul">
                Editar
              </Link>
              {usuario?.rol === "admin" && (
                <button className="btn btn-rojo" onClick={() => eliminar(c._id)}>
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

export default Compradores;