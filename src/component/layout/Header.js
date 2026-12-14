import React from "react";
import { Link } from "react-router-dom";

const Navegacion = ({ usuario, onLogout }) => {
  const esAdmin = usuario?.rol === "admin";
  const esEmpleado = usuario?.rol === "empleado";

  return (
    <aside className="sidebar">
      <h2>Menú</h2>

      <nav className="navegacion">
        {/* Siempre visibles para cualquiera con sesión */}
        {usuario && (
          <>
            <Link to="/compras">Compras</Link>
            <Link to="/compradores">Compradores</Link>
            <Link to="/lotes">Lotes</Link>
            <Link to="/especies">Especies</Link>
            <Link to="/tipos">Tipos</Link>
          </>
        )}

        {/* Solo ADMIN: administración de usuarios y bitácora */}
        {esAdmin && (
          <>
            <hr style={{ borderColor: "#374151", width: "100%", margin: "8px 0" }} />
            <Link to="/usuarios">Usuarios</Link>
            <Link to="/bitacora">Bitácora</Link>
          </>
        )}

        {/* Si no hay sesión: solo login */}
        {!usuario && <Link to="/login">Login</Link>}
      </nav>

      {/* Info de usuario + botón salir */}
      {usuario && (
        <div className="usuario-box">
          <p>
            {usuario.nombre || usuario.correo} ({usuario.rol})
          </p>
          <button className="btn btn-rojo" onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      )}
    </aside>
  );
};

export default Navegacion;
