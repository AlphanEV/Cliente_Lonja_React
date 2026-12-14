import axios from "axios";

// URL de la API REST (ver .env.example). Por defecto apunta a un servidor local.
const clienteAxios = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3001"
});

export default clienteAxios;
