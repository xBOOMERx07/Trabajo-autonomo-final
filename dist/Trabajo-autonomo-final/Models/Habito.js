"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Habito = void 0;
// src/Models/Habito.ts
class Habito {
    constructor(nombre, descripcion, completado = false, frecuencia = 'diario') {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.completado = completado;
        this.frecuencia = frecuencia;
        this.historial = []; // Registra fechas de cumplimiento
    }
    marcarComoCompleto() {
        this.completado = true;
        this.historial.push(new Date());
    }
    getHistorial() {
        return [...this.historial];
    }
}
exports.Habito = Habito;
