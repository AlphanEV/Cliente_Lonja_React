# Cliente Lonja (React)

Aplicación web para operar una lonja de venta de pescado. Consume la API REST de [API_Lonja_MongoDB](../API_Lonja_MongoDB) y muestra opciones distintas según el rol del usuario.

## Qué hace

- **Inicio de sesión** y rutas privadas: sin sesión no se accede a ningún módulo.
- **Roles.**
  - `empleado`: opera el día a día, es decir tipos, especies, lotes, compradores y compras.
  - `admin`: además administra usuarios y consulta la bitácora, módulos ocultos para los empleados.
- **Módulos con alta, edición y baja:** tipos, especies (con imagen), lotes, compradores y compras.
- **Bitácora** de movimientos, visible solo para administradores.
- **Alertas** de confirmación y error con SweetAlert2.
- **Diseño de panel** con barra lateral, barra superior y encabezado.

## Tecnologías

React 19, React Router 7, Axios, SweetAlert2, Create React App.

## Cómo ejecutarlo

Requiere Node.js 18 o superior y la API en ejecución.

```bash
npm install
cp .env.example .env     # REACT_APP_API_URL con la dirección de tu API
npm start
```

Se abre en `http://localhost:3000`. Si no defines `REACT_APP_API_URL`, usa `http://localhost:3001`.

Para generar la versión de producción, ejecuta `npm run build`.
