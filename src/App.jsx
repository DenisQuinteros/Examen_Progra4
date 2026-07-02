import React from 'react';
import './App.css';
import { useIncidenciaController } from './controllers/IncidenciaController';
import Menu from './views/Menu';
import AlertMessage from './views/AlertMessage';
import IncidenciaForm from './views/IncidenciaForm';
import IncidenciaTable from './views/IncidenciaTable';

function App() {
  const {
    incidencias,
    incidenciaEnEdicion,
    setIncidenciaEnEdicion,
    errores,
    setErrores,
    alert,
    limpiarAlerta,
    registrarIncidencia,
    actualizarIncidencia,
    eliminarIncidencia,
    buscarIncidencias,
    obtenerIncidencias,
    terminoBusqueda
  } = useIncidenciaController();

  const handleFormSubmit = (datos) => {
    if (incidenciaEnEdicion) {
      return actualizarIncidencia(incidenciaEnEdicion.id, datos);
    } else {
      return registrarIncidencia(datos);
    }
  };

  const handleCancelarEdicion = () => {
    setIncidenciaEnEdicion(null);
    setErrores({});
  };

  const handleEditarIncidencia = (incidencia) => {
    setIncidenciaEnEdicion(incidencia);
    // Limpia los errores de validación anteriores al comenzar a editar
    setErrores({});
  };

  return (
    <div className="app-container">
      {/* Menu superior con búsqueda en tiempo real y contadores de estado */}
      <Menu 
        searchVal={terminoBusqueda} 
        onSearchChange={buscarIncidencias}
        incidencias={incidencias}
      />

      {/* Alertas flotantes autogestionadas */}
      <AlertMessage 
        alert={alert} 
        onClose={limpiarAlerta} 
      />

      {/* Área principal con panel administrativo */}
      <main className="main-content">
        {/* Formulario de reporte y edición */}
        <IncidenciaForm
          onSubmit={handleFormSubmit}
          incidenciaEnEdicion={incidenciaEnEdicion}
          errores={errores}
          onCancelar={handleCancelarEdicion}
        />

        {/* Tabla con listado de incidencias filtradas */}
        <IncidenciaTable
          incidencias={obtenerIncidencias()}
          onEditar={handleEditarIncidencia}
          onEliminar={eliminarIncidencia}
        />
      </main>
    </div>
  );
}

export default App;
