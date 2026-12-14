import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "../../estilos/layout.css";

const Layout = ({ children, usuario, onLogout }) => {
  return (
    <div className="layout-container">
      <Sidebar usuario={usuario} onLogout={onLogout} />

      <div className="layout-main">
        <Topbar usuario={usuario} />
        <div className="layout-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
