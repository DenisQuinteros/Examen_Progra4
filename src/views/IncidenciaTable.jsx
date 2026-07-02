import React from 'react';
import './styles/IncidenciaTable.css';

const IncidenciaTable = ({ incidencias, onEditar, onEliminar }) => {
  const getBadgeClass = (estado) => {
    switch (estado) {
      case 'Pendiente':
        return 'badge-pendiente';
      case 'En proceso':
        return 'badge-en-proceso';
      case 'Resuelta':
        return 'badge-resuelta';
      default:
        return '';
    }
  };

  const getTipoIcono = (tipo) => {
    const iconos = {
      'Alumbrado público': '💡',
      'Basura acumulada': '🗑️',
      'Bache en la vía': '🕳️',
      'Semáforo dañado': '🚦',
      'Otro': '⚠️',
    };
    return iconos[tipo] ?? '📌';
  };

  return (
    <div className="table-card">
      <div className="table-card-header">
        <h2 className="table-card-title">Listado de Incidencias</h2>
        <span className="table-card-counter">
          {incidencias.length === 1 ? '1 registro' : `${incidencias.length} registros`}
        </span>
      </div>

      <div className="table-responsive">
        {incidencias.length === 0 ? (
          <div className="no-data-container">
            <div className="no-data-icon">📋</div>
            <p className="no-data-text">No hay incidencias registradas</p>
          </div>
        ) : (
          <table className="incidencias-table">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Descripción</th>
                <th>Zona / Ubicación</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {incidencias.map((inc) => (
                <tr key={inc.id}>
                  <td className="col-tipo">
                    <span className="tipo-cell">
                      <span className="tipo-icono" aria-hidden="true">{getTipoIcono(inc.tipo)}</span>
                      <strong>{inc.tipo}</strong>
                    </span>
                  </td>
                  <td className="col-descripcion">
                    <div className="descripcion-cell" title={inc.descripcion}>
                      {inc.descripcion}
                    </div>
                  </td>
                  <td className="col-zona">{inc.zona}</td>
                  <td className="col-fecha">{inc.fecha}</td>
                  <td className="col-estado">
                    <span className={`badge ${getBadgeClass(inc.estado)}`}>
                      {inc.estado}
                    </span>
                  </td>
                  <td className="col-acciones text-center">
                    <div className="action-buttons">
                      <button
                        id={`btn-editar-${inc.id}`}
                        onClick={() => onEditar(inc)}
                        className="btn-action btn-edit"
                        title="Editar incidencia"
                        type="button"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        id={`btn-eliminar-${inc.id}`}
                        onClick={() => onEliminar(inc.id)}
                        className="btn-action btn-delete"
                        title="Eliminar incidencia"
                        type="button"
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default IncidenciaTable;
