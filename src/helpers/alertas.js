import Swal from "sweetalert2";

export const confirmar = async (titulo, mensaje) => {
  return Swal.fire({
    title: titulo,
    text: mensaje,     // ✅ CORRECTO
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí",
    cancelButtonText: "Cancelar"
  });
};

export const exito = (msg) =>
  Swal.fire({
    icon: "success",
    title: "Éxito",
    text: msg,
    timer: 1500,
    showConfirmButton: false
  });

export const error = (msg) =>
  Swal.fire({
    icon: "error",
    title: "Error",
    text: msg
  });
