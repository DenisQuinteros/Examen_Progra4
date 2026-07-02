import Incidencia from './Incidencia';

/**
 * Valida los datos de una incidencia.
 * @param {Object} datos - Objeto con los datos de la incidencia.
 * @returns {Object} { valido: boolean, errores: Object }
 */
export function validarIncidencia(datos) {
  const errores = {};

  // Validación de Tipo
  if (!datos.tipo || !datos.tipo.trim()) {
    errores.tipo = "El tipo de incidencia es obligatorio.";
  }

  // Validación de Descripción (Mínimo 10 caracteres)
  if (!datos.descripcion || !datos.descripcion.trim()) {
    errores.descripcion = "La descripción es obligatoria.";
  } else if (datos.descripcion.trim().length < 10) {
    errores.descripcion = "La descripción debe tener al menos 10 caracteres.";
  }

  // Validación de Zona/Ubicación
  if (!datos.zona || !datos.zona.trim()) {
    errores.zona = "La zona/ubicación es obligatoria.";
  }

  // Validación de Fecha (No futura)
  if (!datos.fecha || !datos.fecha.trim()) {
    errores.fecha = "La fecha es obligatoria.";
  } else {
    const dateVal = new Date(datos.fecha + 'T00:00:00');
    if (isNaN(dateVal.getTime())) {
      errores.fecha = "La fecha ingresada no es válida.";
    } else {
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0); // Ajustar a medianoche local para la comparación
      if (dateVal > hoy) {
        errores.fecha = "La fecha no puede ser futura.";
      }
    }
  }

  // Validación de Estado (Debe ser "Pendiente", "En proceso" o "Resuelta")
  const estadosValidos = ["Pendiente", "En proceso", "Resuelta"];
  if (!datos.estado || !datos.estado.trim()) {
    errores.estado = "El estado es obligatorio.";
  } else if (!estadosValidos.includes(datos.estado)) {
    errores.estado = "El estado debe ser 'Pendiente', 'En proceso' o 'Resuelta'.";
  }

  return {
    valido: Object.keys(errores).length === 0,
    errores
  };
}

/**
 * Crea una nueva instancia de la clase Incidencia.
 * @param {Object} datos 
 * @returns {Incidencia}
 */
export function crearIncidencia(datos) {
  return new Incidencia(datos.tipo, datos.descripcion, datos.zona, datos.fecha, datos.estado, datos.id);
}

/**
 * Guarda la lista de incidencias en localStorage.
 * @param {Array<Incidencia>} lista 
 */
export function guardarEnStorage(lista) {
  localStorage.setItem('incidencias', JSON.stringify(lista));
}

/**
 * Carga las incidencias desde localStorage. Si no hay datos,
 * precarga 3 incidencias de ejemplo predefinidas y las guarda en el storage.
 * @returns {Array<Incidencia>}
 */
export function cargarDeStorage() {
  const data = localStorage.getItem('incidencias');
  if (!data) {
    const deEjemplo = [
      new Incidencia(
        'Alumbrado público',
        'La farola de la esquina principal está rota y parpadea constantemente por la noche.',
        'Av. de la Constitución 120',
        '2026-06-28',
        'Pendiente'
      ),
      new Incidencia(
        'Bache en la vía',
        'Bache profundo de aproximadamente 1 metro de diámetro que daña neumáticos.',
        'Calle Mayor frente al Nº 45',
        '2026-06-29',
        'En proceso'
      ),
      new Incidencia(
        'Basura acumulada',
        'Contenedores rebosando basura orgánica y cartones en la acera peatonal.',
        'Plaza de España, junto al parque infantil',
        '2026-06-30',
        'Resuelta'
      )
    ];
    guardarEnStorage(deEjemplo);
    return deEjemplo;
  }
  try {
    const parsed = JSON.parse(data);
    return parsed.map(item => new Incidencia(item.tipo, item.descripcion, item.zona, item.fecha, item.estado, item.id));
  } catch (error) {
    console.error("Error al cargar incidencias de localStorage:", error);
    return [];
  }
}
