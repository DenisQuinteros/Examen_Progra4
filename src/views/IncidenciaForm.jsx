import React, { useState, useEffect } from 'react';
import './styles/IncidenciaForm.css';

const IncidenciaForm = ({ onSubmit, incidenciaEnEdicion, errores, onCancelar }) => {
  const [tipo, setTipo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [zona, setZona] = useState('');
  const [fecha, setFecha] = useState('');
  const [estado, setEstado] = useState('Pendiente');

  // Sincronizar el formulario con la incidencia en edición o resetearlo
  useEffect(() => {
    if (incidenciaEnEdicion) {
      setTipo(incidenciaEnEdicion.tipo || '');
      setDescripcion(incidenciaEnEdicion.descripcion || '');
      setZona(incidenciaEnEdicion.zona || '');
      setFecha(incidenciaEnEdicion.fecha || '');
      setEstado(incidenciaEnEdicion.estado || 'Pendiente');
    } else {
      setTipo('');
      setDescripcion('');
      setZona('');
      setFecha('');
      setEstado('Pendiente');
    }
  }, [incidenciaEnEdicion]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const datos = { tipo, descripcion, zona, fecha, estado };
    
    // Ejecuta el submit. Si es exitoso y no estábamos editando, limpia el formulario.
    const exitoso = onSubmit(datos);
    if (exitoso && !incidenciaEnEdicion) {
      setTipo('');
      setDescripcion('');
      setZona('');
      setFecha('');
      setEstado('Pendiente');
    }
  };

  return (
    <div className="form-card">
      <h2 className="form-card-title">
        {incidenciaEnEdicion ? 'Editar Incidencia' : 'Reportar Incidencia'}
      </h2>
      <p className="form-card-subtitle">
        {incidenciaEnEdicion 
          ? 'Modifique los campos necesarios para actualizar el reporte.' 
          : 'Complete el formulario para registrar un nuevo problema urbano.'}
      </p>

      <form id="incidencia-form" onSubmit={handleSubmit} noValidate>
        {/* Campo: Tipo */}
        <div className={`form-group ${errores.tipo ? 'has-error' : ''}`}>
          <label htmlFor="form-tipo">Tipo de Incidencia *</label>
          <select
            id="form-tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="form-control"
          >
            <option value="">Seleccione una opción...</option>
            <option value="Alumbrado público">Alumbrado público</option>
            <option value="Basura acumulada">Basura acumulada</option>
            <option value="Bache en la vía">Bache en la vía</option>
            <option value="Semáforo dañado">Semáforo dañado</option>
            <option value="Otro">Otro</option>
          </select>
          {errores.tipo && <span className="field-error-message" id="error-tipo">{errores.tipo}</span>}
        </div>

        {/* Campo: Descripción */}
        <div className={`form-group ${errores.descripcion ? 'has-error' : ''}`}>
          <label htmlFor="form-descripcion">Descripción *</label>
          <textarea
            id="form-descripcion"
            rows="4"
            placeholder="Describa el problema detalladamente (mínimo 10 caracteres)..."
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="form-control"
          />
          {errores.descripcion && (
            <span className="field-error-message" id="error-descripcion">{errores.descripcion}</span>
          )}
        </div>

        {/* Campo: Zona / Ubicación */}
        <div className={`form-group ${errores.zona ? 'has-error' : ''}`}>
          <label htmlFor="form-zona">Zona / Ubicación *</label>
          <input
            id="form-zona"
            type="text"
            placeholder="Calle, número, referencia..."
            value={zona}
            onChange={(e) => setZona(e.target.value)}
            className="form-control"
          />
          {errores.zona && <span className="field-error-message" id="error-zona">{errores.zona}</span>}
        </div>

        {/* Campo: Fecha */}
        <div className={`form-group ${errores.fecha ? 'has-error' : ''}`}>
          <label htmlFor="form-fecha">Fecha del Reporte *</label>
          <input
            id="form-fecha"
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className="form-control"
          />
          {errores.fecha && <span className="field-error-message" id="error-fecha">{errores.fecha}</span>}
        </div>

        {/* Campo: Estado */}
        <div className={`form-group ${errores.estado ? 'has-error' : ''}`}>
          <label htmlFor="form-estado">Estado *</label>
          <select
            id="form-estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="form-control"
          >
            <option value="Pendiente">Pendiente</option>
            <option value="En proceso">En proceso</option>
            <option value="Resuelta">Resuelta</option>
          </select>
          {errores.estado && <span className="field-error-message" id="error-estado">{errores.estado}</span>}
        </div>

        {/* Acciones del Formulario */}
        <div className="form-actions">
          {incidenciaEnEdicion ? (
            <>
              <button id="btn-submit-actualizar" type="submit" className="btn btn-primary">
                Actualizar
              </button>
              <button 
                id="btn-cancelar-edicion" 
                type="button" 
                className="btn btn-secondary" 
                onClick={onCancelar}
              >
                Cancelar
              </button>
            </>
          ) : (
            <button id="btn-submit-registrar" type="submit" className="btn btn-primary btn-block">
              Registrar Incidencia
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default IncidenciaForm;
