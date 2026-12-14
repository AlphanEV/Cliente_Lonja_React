import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ usuario, onLogout }) => {
  return (
    <aside className="sidebar">
      <h3 className="logo">Sistema Lonja</h3>

      <nav>
        <ul>
          <li><Link to="/tipos">Tipos</Link></li>
          <li><Link to="/especies">Especies</Link></li>
          <li><Link to="/lotes">Lotes</Link></li>
          <li><Link to="/compradores">Compradores</Link></li>
          <li><Link to="/compras">Compras</Link></li>

          {usuario?.rol === "admin" && (
            <>
              <li><Link to="/usuarios">Usuarios</Link></li>
              <li><Link to="/bitacora">Bitácora</Link></li>
            </>
          )}
        </ul>
      </nav>

      <button className="logout-btn" onClick={onLogout}>
        Cerrar sesión
      </button>
    </aside>
  );
};

export default Sidebar;
