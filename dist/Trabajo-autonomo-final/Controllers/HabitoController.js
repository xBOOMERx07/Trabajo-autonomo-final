"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HabitoController = void 0;
// src/Controllers/HabitoController.ts
const Habito_1 = require("../Models/Habito");
class HabitoController {
    constructor(vista, repositorio) {
        this.vista = vista;
        this.repositorio = repositorio;
    }
    iniciar() {
        return __awaiter(this, void 0, void 0, function* () {
            while (true) {
                this.vista.mostrarHabitos(this.repositorio.getHabits());
                const opcion = yield this.vista.mostrarMenu();
                if (opcion === 'Salir') {
                    this.vista.mostrarMensaje('¡Hasta pronto!');
                    break;
                }
                else if (opcion === 'Añadir hábito') {
                    const { nombre, descripcion, frecuencia } = yield this.vista.obtenerDatosHabito();
                    this.repositorio.addHabit(new Habito_1.Habito(nombre, descripcion, false, frecuencia));
                    this.vista.mostrarMensaje('Hábito añadido con éxito.');
                }
                else if (opcion === 'Marcar hábito como completado') {
                    const habitos = this.repositorio.getHabits();
                    if (habitos.length === 0) {
                        this.vista.mostrarMensaje('No hay hábitos para marcar.');
                        continue;
                    }
                    const indice = yield this.vista.seleccionarHabito(habitos);
                    this.repositorio.markHabit(indice);
                    this.vista.mostrarMensaje(`Hábito "${habitos[indice].nombre}" marcado como completado.`);
                }
                else if (opcion === 'Eliminar hábito') {
                    const habitos = this.repositorio.getHabits();
                    if (habitos.length === 0) {
                        this.vista.mostrarMensaje('No hay hábitos para eliminar.');
                        continue;
                    }
                    const indice = yield this.vista.seleccionarHabito(habitos);
                    const nombre = habitos[indice].nombre;
                    this.repositorio.removeHabit(indice);
                    this.vista.mostrarMensaje(`Hábito "${nombre}" eliminado.`);
                }
                else if (opcion === 'Ver estadísticas semanales') {
                    const stats = this.repositorio.getWeeklyStats();
                    this.vista.mostrarEstadisticasSemanales(stats);
                }
            }
        });
    }
}
exports.HabitoController = HabitoController;
