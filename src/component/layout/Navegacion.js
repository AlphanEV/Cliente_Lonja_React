import React from "react";
import { Link } from "react-router-dom";

const Navegacion = ({ usuario, onLogout }) => {
  const esAdmin = usuario?.rol === "admin";

  return (
    <aside className="sidebar">
      <h2>Menú</h2>

      <nav className="navegacion">
        <Link to="/compras">Compras</Link>
        <Link to="/compradores">Compradores</Link>
        <Link to="/lotes">Lotes</Link>
        <Link to="/especies">Especies</Link>
        <Link to="/tipos">Tipos</Link>

        {esAdmin && (
          <>
            <hr style={{ borderColor: "#374151", width: "100%" }} />
            <Link to="/usuarios">Usuarios</Link>
            <Link to="/bitacora">Bitácora</Link>
          </>
        )}
      </nav>

      {usuario && (
        <div className="usuario-box">
          <p>{usuario.nombre}</p>
          <p style={{ fontSize: ".85rem", color: "#9ca3af" }}>{usuario.correo}</p>
          <button className="btn btn-rojo" onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      )}
    </aside>
  );
};

export default Navegacion;
