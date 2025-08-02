"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VistaHabitos = void 0;
class VistaHabitos {
    mostrarHabitos(habitos) {
        console.log("\nListado de hábitos:");
        habitos.forEach((h, i) => {
            console.log(`${i + 1}. ${h.nombre} - ${h.descripcion} [${h.completado ? "✔" : "✘"}]`);
        });
    }
    mostrarMensaje(mensaje) {
        console.log(mensaje);
    }
}
exports.VistaHabitos = VistaHabitos;
