// src/Controllers/HabitoController.ts
import { Habito } from '../Models/Habito';
import { HabitoRepository } from '../Models/HabitoRepository';
import { VistaHabitos } from '../Views/VistaHabitos';

export class HabitoController {
    constructor(private vista: VistaHabitos, private repositorio: HabitoRepository) {}

    async iniciar() {
        while (true) {
            this.vista.mostrarHabitos(this.repositorio.getHabits());
            const opcion = await this.vista.mostrarMenu();

            if (opcion === 'Salir') {
                this.vista.mostrarMensaje('¡Hasta pronto!');
                break;
            } else if (opcion === 'Añadir hábito') {
                const { nombre, descripcion, frecuencia } = await this.vista.obtenerDatosHabito();
                this.repositorio.addHabit(new Habito(nombre, descripcion, false, frecuencia));
                this.vista.mostrarMensaje('Hábito añadido con éxito.');
            } else if (opcion === 'Marcar hábito como completado') {
                const habitos = this.repositorio.getHabits();
                if (habitos.length === 0) {
                    this.vista.mostrarMensaje('No hay hábitos para marcar.');
                    continue;
                }
                const indice = await this.vista.seleccionarHabito(habitos);
                this.repositorio.markHabit(indice);
                this.vista.mostrarMensaje(`Hábito "${habitos[indice].nombre}" marcado como completado.`);
            } else if (opcion === 'Eliminar hábito') {
                const habitos = this.repositorio.getHabits();
                if (habitos.length === 0) {
                    this.vista.mostrarMensaje('No hay hábitos para eliminar.');
                    continue;
                }
                const indice = await this.vista.seleccionarHabito(habitos);
                const nombre = habitos[indice].nombre;
                this.repositorio.removeHabit(indice);
                this.vista.mostrarMensaje(`Hábito "${nombre}" eliminado.`);
            } else if (opcion === 'Ver estadísticas semanales') {
                const stats = this.repositorio.getWeeklyStats();
                this.vista.mostrarEstadisticasSemanales(stats);
            }
        }
    }
}  