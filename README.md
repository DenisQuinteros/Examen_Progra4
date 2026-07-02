# Incidencias Urbanas - Plataforma de Gestión Municipal

Esta es una aplicación web interactiva para reportar y gestionar incidencias urbanas. Permite a los ciudadanos y personal de la municipalidad registrar problemas del alumbrado público, baches, acumulación de basura y semáforos dañados, así como modificar su estado de resolución.

## Arquitectura y Patrón de Diseño
La aplicación está estructurada bajo el patrón de diseño **MVC (Modelo-Vista-Controlador)**:
- **Capa Modelo (`src/models/`)**: Define la entidad `Incidencia` y gestiona las validaciones de negocio y la persistencia en `localStorage`.
- **Capa Controlador (`src/controllers/`)**: Contiene el custom hook `useIncidenciaController` que encapsula el estado de la aplicación, filtra datos e interactúa con el modelo.
- **Capa Vista (`src/views/` y `src/views/styles/`)**: Compuesta por componentes puros controlados que renderizan la interfaz y reaccionan a las entradas de usuario.

---

## Requisitos Previos

- [Node.js](https://nodejs.org/) (Versión 18 o superior recomendada)
- npm (incluido con Node.js)

---

## Instrucciones para Instalar y Ejecutar Localmente

Siga los siguientes pasos desde su terminal de comandos:

1. **Navegar a la carpeta del proyecto:**
   ```bash
   cd incidencias-urbanas
   ```

2. **Instalar todas las dependencias necesarias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo local:**
   ```bash
   npm run dev
   ```

4. **Acceder a la aplicación:**
   Abra en su navegador la dirección URL provista en la consola (usualmente `http://localhost:5173`).
