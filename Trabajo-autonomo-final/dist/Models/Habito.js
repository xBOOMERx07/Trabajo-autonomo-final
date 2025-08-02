"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Habito = void 0;
class Habito {
    constructor(nombre, descripcion, completado = false) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.completado = completado;
    }
    marcarComoCompleto() {
        this.completado = true;
    }
}
exports.Habito = Habito;
