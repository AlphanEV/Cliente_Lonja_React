import React, { useEffect, useState, Fragment } from "react";
import { Link } from "react-router-dom";
import clienteAxios from "../../config/axios";
import EspecieItem from "./EspecieItem";

const Especies = ({ usuario }) => {
  const [especies, setEspecies] = useState([]);

  const consultar = async () => {
    const r = await clienteAxios.get("/api/consultaEspecie?soloActivas=false");
    setEspecies(r.data);
  };

  useEffect(() => {
    consultar();
  }, []);

  return (
    <Fragment>
      <h2>Especies</h2>
      {usuario?.rol === "admin" && (
        <Link to="/especies/nueva" className="btn btn-verde">Nueva Especie</Link>
      )}
      <ul className="listado">
        {especies.map(esp => (
          <EspecieItem
            key={esp._id}
            especie={esp}
            usuario={usuario}
            recargar={consultar}
          />
        ))}
      </ul>
    </Fragment>
  );
};

export default Especies;