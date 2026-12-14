import React from "react";
import { Link } from "react-router-dom";
import clienteAxios from "../../config/axios";
import { confirmar, exito, error } from "../../helpers/alertas";

const EspecieItem = ({ especie, usuario, recargar }) => {
  const ocultar = async () => {
    const r = await confirmar(
      "¿Ocultar especie?",
      "La especie no será eliminada, solo se ocultará"
    );
    if (r.isConfirmed) {
      try {
        await clienteAxios.put(`/api/eliminarEspecie/${especie._id}`);
        await exito("Especie ocultada");
        recargar();
      } catch {
        error("Error al ocultar la especie");
      }
    }
  };

  const activar = async () => {
    try {
      await clienteAxios.put(`/api/activarEspecie/${especie._id}`);
      await exito("Especie activada");
      recargar();
    } catch {
      error("No se pudo activar la especie");
    }
  };

  return (
    <li className={especie.vista ? "" : "oculto"} style={{ marginBottom: "20px" }}>
      <p>
        <strong>{especie.id_epe}</strong> — {especie.nombre}
      </p>

      <p>Tipo: {especie.id_tpo?.nombre}</p>

      {/* Mostrar imagen */}
      {especie.imagen && (
        <img
          src={especie.imagen}
          alt={especie.nombre}
          style={{
            width: "140px",
            borderRadius: "8px",
            marginTop: "8px",
            display: "block"
          }}
        />
      )}

      {usuario?.rol === "admin" && (
        <div className="acciones" style={{ marginTop: "10px" }}>
          <Link to={`/especies/editar/${especie._id}`} className="btn btn-azul">
            Editar
          </Link>

          {especie.vista ? (
            <button className="btn btn-rojo" onClick={ocultar}>
              Ocultar
            </button>
          ) : (
            <button className="btn btn-verde" onClick={activar}>
              Reactivar
            </button>
          )}
        </div>
      )}
    </li>
  );
};

export default EspecieItem;
