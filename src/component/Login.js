import React, { useState } from "react";
import clienteAxios from "../config/axios";
import { error, exito } from "../helpers/alertas";

const Login = ({ setUsuario }) => {
  const [form, setForm] = useState({ correo: "", password: "" });

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async e => {
    e.preventDefault();
    try {
      const res = await clienteAxios.post("/api/login", form);
      setUsuario(res.data.usuario);
      exito("Bienvenido");
    } catch {
      error("Credenciales incorrectas");
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={enviar}>
        <h2>Iniciar Sesión</h2>

        <input
          type="email"
          name="correo"
          placeholder="Correo"
          onChange={handle}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          onChange={handle}
          required
        />

        <button type="submit" className="btn btn-azul">Entrar</button>
      </form>
    </div>
  );
};

export default Login;
