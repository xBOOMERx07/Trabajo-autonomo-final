"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HabitoController = void 0;
const Habito_1 = require("../Models/Habito");
class HabitoController {
    constructor(vista) {
        this.vista = vista;
        this.habitos = [];
    }
    iniciar() {
        this.habitos.push(new Habito_1.Habito("Ejercicio", "30 minutos de ejercicio diario"));
        this.habitos.push(new Habito_1.Habito("Lectura", "Leer 20 páginas de un libro"));
        this.vista.mostrarHabitos(this.habitos);
        this.habitos[0].marcarComoCompleto();
        this.vista.mostrarHabitos(this.habitos);
    }
}
exports.HabitoController = HabitoController;
