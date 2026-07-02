export default class Incidencia {
  constructor(tipo, descripcion, zona, fecha, estado, id = null) {
    // Si no se provee un ID, se genera uno único usando el timestamp y un número aleatorio
    this.id = id || `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    this.tipo = tipo;
    this.descripcion = descripcion;
    this.zona = zona;
    this.fecha = fecha;
    this.estado = estado; // "Pendiente" | "En proceso" | "Resuelta"
  }
}
