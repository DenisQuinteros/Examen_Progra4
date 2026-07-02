import { useState, useEffect } from 'react';
import {
  validarIncidencia,
  crearIncidencia,
  guardarEnStorage,
  cargarDeStorage
} from '../models/IncidenciaModel';

export function useIncidenciaController() {
  // Lista de incidencias cargada desde localStorage (con precarga de ser necesario)
  const [incidencias, setIncidencias] = useState(() => cargarDeStorage());

  // Estado para la incidencia que está en proceso de edición (null si no hay ninguna)
  const [incidenciaEnEdicion, setIncidenciaEnEdicion] = useState(null);

  // Errores de validación específicos por campo
  const [errores, setErrores] = useState({});

  // Mensaje de alerta flotante: { message: string, type: 'success' | 'error' | 'warning' } | null
  const [alert, setAlert] = useState(null);

  // Término de búsqueda para filtrar la lista
  const [terminoBusqueda, setTerminoBusqueda] = useState('');

  // Sincronizar incidencias con localStorage cada vez que cambien
  useEffect(() => {
    guardarEnStorage(incidencias);
  }, [incidencias]);

  /**
   * Registra una nueva incidencia si es válida.
   * @param {Object} datos - Datos del formulario
   * @returns {boolean} True si se registró con éxito, false en caso contrario
   */
  const registrarIncidencia = (datos) => {
    const validacion = validarIncidencia(datos);

    if (!validacion.valido) {
      setErrores(validacion.errores);
      // Obtener el primer mensaje de error para mostrar en la alerta global
      const primerError = Object.values(validacion.errores)[0];
      setAlert({ message: primerError, type: 'error' });
      return false;
    }

    const nuevaIncidencia = crearIncidencia(datos);
    setIncidencias((prev) => [nuevaIncidencia, ...prev]);
    setErrores({});
    setAlert({ message: "Incidencia registrada con éxito.", type: "success" });
    return true;
  };

  /**
   * Actualiza una incidencia existente si los datos modificados son válidos.
   * @param {string} id - ID de la incidencia a editar
   * @param {Object} datos - Nuevos datos de la incidencia
   * @returns {boolean} True si se actualizó con éxito, false en caso contrario
   */
  const actualizarIncidencia = (id, datos) => {
    const validacion = validarIncidencia(datos);

    if (!validacion.valido) {
      setErrores(validacion.errores);
      // Obtener el primer mensaje de error
      const primerError = Object.values(validacion.errores)[0];
      setAlert({ message: primerError, type: 'error' });
      return false;
    }

    setIncidencias((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, ...datos } : inc))
    );
    setIncidenciaEnEdicion(null);
    setErrores({});
    setAlert({ message: "Incidencia actualizada con éxito.", type: "success" });
    return true;
  };

  /**
   * Elimina una incidencia por su ID.
   * @param {string} id - ID de la incidencia
   */
  const eliminarIncidencia = (id) => {
    if (!id) {
      setAlert({
        message: "Se intentó eliminar una incidencia sin selección válida.",
        type: "warning"
      });
      return;
    }

    setIncidencias((prev) => prev.filter((inc) => inc.id !== id));

    // Si la incidencia que se está editando es la que se elimina, cancelar la edición
    if (incidenciaEnEdicion && incidenciaEnEdicion.id === id) {
      setIncidenciaEnEdicion(null);
      setErrores({});
    }

    setAlert({ message: "Incidencia eliminada con éxito.", type: "success" });
  };

  /**
   * Actualiza el término de búsqueda
   * @param {string} texto - Texto de búsqueda
   */
  const buscarIncidencias = (texto) => {
    setTerminoBusqueda(texto);
  };

  /**
   * Retorna la lista de incidencias filtradas por el término de búsqueda actual.
   * @returns {Array<Incidencia>}
   */
  const obtenerIncidencias = () => {
    if (!terminoBusqueda.trim()) {
      return incidencias;
    }
    const query = terminoBusqueda.toLowerCase().trim();
    return incidencias.filter((inc) => {
      return (
        (inc.tipo && inc.tipo.toLowerCase().includes(query)) ||
        (inc.zona && inc.zona.toLowerCase().includes(query)) ||
        (inc.descripcion && inc.descripcion.toLowerCase().includes(query))
      );
    });
  };

  /**
   * Limpia el mensaje de alerta actual.
   */
  const limpiarAlerta = () => {
    setAlert(null);
  };

  return {
    incidencias,
    incidenciaEnEdicion,
    setIncidenciaEnEdicion,
    errores,
    setErrores,
    alert,
    setAlert,
    limpiarAlerta,
    registrarIncidencia,
    actualizarIncidencia,
    eliminarIncidencia,
    buscarIncidencias,
    obtenerIncidencias,
    terminoBusqueda
  };
}
