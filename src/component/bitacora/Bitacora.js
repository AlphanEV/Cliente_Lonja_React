import React, { useEffect, useState } from "react";
import clienteAxios from "../../config/axios";

const Bitacora = ({ usuario }) => {

  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    if (usuario?.rol !== "admin") return;
    const cargar = async () => {
      const r = await clienteAxios.get("/api/bitacora");
      setRegistros(r.data);
    };
    cargar();
  }, [usuario]);

  if (usuario?.rol !== "admin") {
    return <p className="advertencia">Solo el administrador puede ver la bitácora.</p>;
  }

  return (
    <div className="formulario">
      <h2>Bitácora</h2>

      <ul className="listado">
        {registros.map((r) => (
          <li key={r._id}>
            <p><strong>{new Date(r.fecha).toLocaleString()}</strong></p>
            <p>Tabla: {r.tabla}</p>
            <p>Acción: {r.accion}</p>
            <p>{r.descripcion}</p>
            {r.usuario && <p>Usuario: {r.usuario.correo}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Bitacora;
