"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HabitoRepository = void 0;
// src/Models/HabitoRepository.ts
const Habito_1 = require("./Habito");
class HabitoRepository {
    constructor() {
        this.habitos = [];
        // Inicializar con hábitos de ejemplo (opcional)
        this.habitos.push(new Habito_1.Habito('Ejercicio', '30 minutos de ejercicio diario', false, 'diario'));
        this.habitos.push(new Habito_1.Habito('Lectura', 'Leer 20 páginas de un libro', false, 'semanal'));
    }
    getHabits() {
        return [...this.habitos];
    }
    addHabit(habit) {
        this.habitos.push(habit);
    }
    removeHabit(index) {
        if (this.habitos[index]) {
            this.habitos.splice(index, 1);
        }
    }
    markHabit(index) {
        if (this.habitos[index]) {
            this.habitos[index].marcarComoCompleto();
        }
    }
    getWeeklyStats() {
        const stats = [];
        const hoy = new Date();
        const unaSemanaAtras = new Date(hoy.getTime() - 7 * 24 * 60 * 60 * 1000);
        for (let i = 0; i < 7; i++) {
            const fecha = new Date(hoy.getTime() - i * 24 * 60 * 60 * 1000);
            const dia = fecha.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'short' });
            let totalHabitos = 0;
            let completados = 0;
            this.habitos.forEach(habito => {
                if (habito.frecuencia === 'diario' || (habito.frecuencia === 'semanal' && fecha.getDay() === 1)) {
                    totalHabitos++;
                    const historial = habito.getHistorial();
                    if (historial.some(h => h.toDateString() === fecha.toDateString())) {
                        completados++;
                    }
                }
            });
            const porcentaje = totalHabitos > 0 ? (completados / totalHabitos) * 100 : 0;
            stats.push({ dia, porcentaje });
        }
        return stats.reverse(); // Ordenar del más antiguo al más reciente
    }
}
exports.HabitoRepository = HabitoRepository;
