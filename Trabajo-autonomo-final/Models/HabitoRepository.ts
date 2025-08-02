// src/Models/HabitoRepository.ts
import { Habito } from './Habito';

export class HabitoRepository {
    private habitos: Habito[] = [];

    constructor() {
        // Inicializar con hábitos de ejemplo (opcional)
        this.habitos.push(new Habito('Ejercicio', '30 minutos de ejercicio diario', false, 'diario'));
        this.habitos.push(new Habito('Lectura', 'Leer 20 páginas de un libro', false, 'semanal'));
    }

    getHabits(): Habito[] {
        return [...this.habitos];
    }

    addHabit(habit: Habito): void {
        this.habitos.push(habit);
    }

    removeHabit(index: number): void {
        if (this.habitos[index]) {
            this.habitos.splice(index, 1);
        }
    }

    markHabit(index: number): void {
        if (this.habitos[index]) {
            this.habitos[index].marcarComoCompleto();
        }
    }

    getWeeklyStats(): { dia: string; porcentaje: number }[] {
        const stats: { dia: string; porcentaje: number }[] = [];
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