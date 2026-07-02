import React, { useEffect } from 'react';
import './styles/AlertMessage.css';

const AlertMessage = ({ alert, onClose }) => {
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [alert, onClose]);

  if (!alert || !alert.message) return null;

  const getAlertIcon = (type) => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '🛑';
      case 'warning':
        return '⚠️';
      default:
        return 'ℹ️';
    }
  };

  return (
    <div className={`alert-wrapper alert-${alert.type}`} id="alert-message-container">
      <span className="alert-icon">{getAlertIcon(alert.type)}</span>
      <span className="alert-text">{alert.message}</span>
      <button 
        id="btn-close-alert"
        className="alert-close-btn" 
        onClick={onClose}
        type="button"
        title="Cerrar mensaje"
      >
        &times;
      </button>
    </div>
  );
};

export default AlertMessage;
