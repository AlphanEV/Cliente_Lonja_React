import React, { useEffect, useState, Fragment } from "react";
import { Link } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { confirmar, exito, error } from "../../helpers/alertas";

const Tipos = ({ usuario }) => {
  const [tipos, setTipos] = useState([]);

  const consultar = async () => {
    const r = await clienteAxios.get("/api/consultaTipo");
    setTipos(r.data);
  };

  useEffect(() => {
    consultar();
  }, []);

  const eliminar = async (id) => {
    if (usuario?.rol !== "admin") return;
    const r = await confirmar("¿Eliminar tipo?", "No se podrá recuperar");
    if (r.isConfirmed) {
      try {
        await clienteAxios.delete(`/api/eliminarTipo/${id}`);
        exito("Tipo eliminado");
        consultar();
      } catch {
        error("No se pudo eliminar");
      }
    }
  };

  return (
    <Fragment>
      <h2>Tipos</h2>
      {usuario?.rol === "admin" && (
        <Link to="/tipos/nuevo" className="btn btn-verde">Nuevo Tipo</Link>
      )}
      <ul className="listado">
        {tipos.map(t => (
          <li key={t._id}>
            <p><strong>{t.id_tpo}</strong> - {t.nombre}</p>
            {usuario?.rol === "admin" && (
              <div>
                <Link to={`/tipos/editar/${t._id}`} className="btn btn-azul">Editar</Link>
                <button className="btn btn-rojo" onClick={() => eliminar(t._id)}>Eliminar</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </Fragment>
  );
};

export default Tipos;