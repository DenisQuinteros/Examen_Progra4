import React from 'react';
import './styles/Menu.css';

const TIPO_ICONOS = {
  'Alumbrado público': '💡',
  'Basura acumulada': '🗑️',
  'Bache en la vía': '🕳️',
  'Semáforo dañado': '🚦',
  'Otro': '⚠️',
};

const Menu = ({ searchVal, onSearchChange, incidencias = [] }) => {
  const contadores = {
    pendientes:  incidencias.filter(i => i.estado === 'Pendiente').length,
    enProceso:   incidencias.filter(i => i.estado === 'En proceso').length,
    resueltas:   incidencias.filter(i => i.estado === 'Resuelta').length,
  };

  return (
    <header className="navbar-container">
      {/* Logo / marca */}
      <div className="navbar-brand">
        <span className="navbar-brand-icon">🏙️</span>
        <div className="navbar-text">
          <span className="navbar-title">Incidencias Urbanas</span>
          <span className="navbar-subtitle">Panel de Gestión Municipal</span>
        </div>
      </div>

      {/* Chips de conteo por estado */}
      <div className="navbar-chips">
        <div className="status-chip chip-pendiente">
          <span className="chip-dot"></span>
          <span className="chip-count">{contadores.pendientes}</span>
          <span className="chip-label">Pendientes</span>
        </div>
        <div className="status-chip chip-en-proceso">
          <span className="chip-dot"></span>
          <span className="chip-count">{contadores.enProceso}</span>
          <span className="chip-label">En proceso</span>
        </div>
        <div className="status-chip chip-resuelta">
          <span className="chip-dot"></span>
          <span className="chip-count">{contadores.resueltas}</span>
          <span className="chip-label">Resueltas</span>
        </div>
      </div>

      {/* Buscador */}
      <div className="navbar-search-section">
        <div className="search-bar-wrapper">
          <span className="search-icon">🔍</span>
          <input
            id="search-incidencia"
            type="text"
            placeholder="Buscar por tipo, zona..."
            value={searchVal}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          {searchVal && (
            <button
              id="clear-search-btn"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              type="button"
              title="Limpiar búsqueda"
            >
              &times;
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Menu;
