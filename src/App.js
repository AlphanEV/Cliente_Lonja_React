import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./component/layout/Layout";
import Login from "./component/Login";

// módulos
import Tipos from "./component/tipo/Tipos";
import NuevoTipo from "./component/tipo/NuevoTipo";
import EditarTipo from "./component/tipo/EditarTipo";

import Especies from "./component/especie/Especies";
import NuevaEspecie from "./component/especie/NuevaEspecie";
import EditarEspecie from "./component/especie/EditarEspecie";

import Lotes from "./component/lote/Lotes";
import NuevoLote from "./component/lote/NuevoLote";
import EditarLote from "./component/lote/EditarLote";

import Compradores from "./component/comprador/Compradores";
import NuevoComprador from "./component/comprador/NuevoComprador";
import EditarComprador from "./component/comprador/EditarComprador";

import Compras from "./component/compra/Compras";
import NuevaCompra from "./component/compra/NuevaCompra";
import EditarCompra from "./component/compra/EditarCompra";

import Usuarios from "./component/usuario/Usuarios";
import NuevoUsuario from "./component/usuario/NuevoUsuario";
import EditarUsuario from "./component/usuario/EditarUsuario";

import Bitacora from "./component/bitacora/Bitacora";

function App() {
  const [usuario, setUsuario] = useState(null);

  const cerrarSesion = () => setUsuario(null);

  return (
    <Router>
      {!usuario ? (
        <Login setUsuario={setUsuario} />
      ) : (
        <Layout usuario={usuario} onLogout={cerrarSesion}>
          <Routes>

            {/* RUTA DEFAULT */}
            <Route path="/" element={<Navigate to="/compras" />} />

            {/* TIPOS */}
            <Route path="/tipos" element={<Tipos usuario={usuario} />} />
            <Route path="/tipos/nuevo" element={<NuevoTipo usuario={usuario} />} />
            <Route path="/tipos/editar/:id" element={<EditarTipo usuario={usuario} />} />

            {/* ESPECIES */}
            <Route path="/especies" element={<Especies usuario={usuario} />} />
            <Route path="/especies/nueva" element={<NuevaEspecie usuario={usuario} />} />
            <Route path="/especies/editar/:id" element={<EditarEspecie usuario={usuario} />} />

            {/* LOTES */}
            <Route path="/lotes" element={<Lotes usuario={usuario} />} />
            <Route path="/lotes/nuevo" element={<NuevoLote usuario={usuario} />} />
            <Route path="/lotes/editar/:id" element={<EditarLote usuario={usuario} />} />

            {/* COMPRADORES */}
            <Route path="/compradores" element={<Compradores usuario={usuario} />} />
            <Route path="/compradores/nuevo" element={<NuevoComprador usuario={usuario} />} />
            <Route path="/compradores/editar/:id" element={<EditarComprador usuario={usuario} />} />

            {/* COMPRAS */}
            <Route path="/compras" element={<Compras usuario={usuario} />} />
            <Route path="/compras/nueva" element={<NuevaCompra usuario={usuario} />} />
            <Route path="/compras/editar/:id" element={<EditarCompra usuario={usuario} />} />

            {/* USUARIOS (solo admin) */}
            <Route
              path="/usuarios"
              element={
                usuario?.rol === "admin" ? (
                  <Usuarios usuario={usuario} />
                ) : (
                  <p>No autorizado</p>
                )
              }
            />

            <Route
              path="/usuarios/nuevo"
              element={
                usuario?.rol === "admin" ? (
                  <NuevoUsuario usuario={usuario} />
                ) : (
                  <p>No autorizado</p>
                )
              }
            />

            <Route
              path="/usuarios/editar/:id"
              element={
                usuario?.rol === "admin" ? (
                  <EditarUsuario usuario={usuario} />
                ) : (
                  <p>No autorizado</p>
                )
              }
            />

            {/* BITACORA (solo admin) */}
            <Route
              path="/bitacora"
              element={
                usuario?.rol === "admin" ? (
                  <Bitacora usuario={usuario} />
                ) : (
                  <p>No autorizado</p>
                )
              }
            />

          </Routes>
        </Layout>
      )}
    </Router>
  );
}

export default App;
