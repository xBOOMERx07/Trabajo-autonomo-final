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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VistaHabitos = void 0;
// src/Views/VistaHabitos.ts
const inquirer_1 = __importDefault(require("inquirer"));
class VistaHabitos {
    mostrarHabitos(habitos) {
        console.log('\nListado de hábitos:');
        if (habitos.length === 0) {
            console.log('No hay hábitos registrados.');
            return;
        }
        habitos.forEach((h, i) => {
            console.log(`${i + 1}. ${h.nombre} - ${h.descripcion} [${h.completado ? '✔' : '✘'}] (${h.frecuencia})`);
        });
    }
    mostrarMensaje(mensaje) {
        console.log(mensaje);
    }
    mostrarMenu() {
        return __awaiter(this, void 0, void 0, function* () {
            const respuesta = yield inquirer_1.default.prompt([
                {
                    type: 'list',
                    name: 'opcion',
                    message: '¿Qué quieres hacer?',
                    choices: ['Añadir hábito', 'Marcar hábito como completado', 'Eliminar hábito', 'Ver estadísticas semanales', 'Salir'],
                },
            ]);
            return respuesta.opcion;
        });
    }
    obtenerDatosHabito() {
        return __awaiter(this, void 0, void 0, function* () {
            const respuestas = yield inquirer_1.default.prompt([
                { type: 'input', name: 'nombre', message: 'Nombre del hábito:', validate: (input) => input ? true : 'El nombre es obligatorio' },
                { type: 'input', name: 'descripcion', message: 'Descripción del hábito:', validate: (input) => input ? true : 'La descripción es obligatoria' },
                { type: 'list', name: 'frecuencia', message: 'Frecuencia del hábito:', choices: ['diario', 'semanal'] },
            ]);
            return respuestas;
        });
    }
    seleccionarHabito(habitos) {
        return __awaiter(this, void 0, void 0, function* () {
            const respuesta = yield inquirer_1.default.prompt([
                {
                    type: 'list',
                    name: 'indice',
                    message: 'Selecciona un hábito:',
                    choices: habitos.map((h, i) => ({ name: `${h.nombre} [${h.completado ? '✔' : '✘'}] (${h.frecuencia})`, value: i })),
                },
            ]);
            return respuesta.indice;
        });
    }
    mostrarEstadisticasSemanales(stats) {
        console.log('\nEstadísticas Semanales:');
        stats.forEach(stat => {
            console.log(`${stat.dia}: ${stat.porcentaje.toFixed(1)}% completado`);
        });
        const promedio = stats.reduce((sum, stat) => sum + stat.porcentaje, 0) / stats.length;
        console.log(`\nPromedio semanal: ${promedio.toFixed(1)}%`);
        console.log(this.getMensajeMotivacional(promedio));
    }
    getMensajeMotivacional(porcentaje) {
        if (porcentaje >= 80)
            return '¡Excelente trabajo! Eres un maestro de los hábitos.';
        if (porcentaje >= 50)
            return '¡Buen esfuerzo! Sigue así y mejorarás aún más.';
        return '¡Ánimo! Cada pequeño paso cuenta, sigue intentándolo.';
    }
}
exports.VistaHabitos = VistaHabitos;
