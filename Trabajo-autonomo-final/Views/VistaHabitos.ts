// src/Views/VistaHabitos.ts
import inquirer from 'inquirer';
import { Habito } from '../Models/Habito';

export class VistaHabitos {
    mostrarHabitos(habitos: Habito[]) {
        console.log('\nListado de hábitos:');
        if (habitos.length === 0) {
            console.log('No hay hábitos registrados.');
            return;
        }
        habitos.forEach((h, i) => {
            console.log(`${i + 1}. ${h.nombre} - ${h.descripcion} [${h.completado ? '✔' : '✘'}] (${h.frecuencia})`);
        });
    }

    mostrarMensaje(mensaje: string) {
        console.log(mensaje);
    }

    async mostrarMenu(): Promise<string> {
        const respuesta = await inquirer.prompt([
            {
                type: 'list',
                name: 'opcion',
                message: '¿Qué quieres hacer?',
                choices: ['Añadir hábito', 'Marcar hábito como completado', 'Eliminar hábito', 'Ver estadísticas semanales', 'Salir'],
            },
        ]);
        return respuesta.opcion;
    }

    async obtenerDatosHabito(): Promise<{ nombre: string; descripcion: string; frecuencia: 'diario' | 'semanal' }> {
        const respuestas = await inquirer.prompt([
            { type: 'input', name: 'nombre', message: 'Nombre del hábito:', validate: (input) => input ? true : 'El nombre es obligatorio' },
            { type: 'input', name: 'descripcion', message: 'Descripción del hábito:', validate: (input) => input ? true : 'La descripción es obligatoria' },
            { type: 'list', name: 'frecuencia', message: 'Frecuencia del hábito:', choices: ['diario', 'semanal'] },
        ]);
        return respuestas;
    }

    async seleccionarHabito(habitos: Habito[]): Promise<number> {
        const respuesta = await inquirer.prompt([
            {
                type: 'list',
                name: 'indice',
                message: 'Selecciona un hábito:',
                choices: habitos.map((h, i) => ({ name: `${h.nombre} [${h.completado ? '✔' : '✘'}] (${h.frecuencia})`, value: i })),
            },
        ]);
        return respuesta.indice;
    }

    mostrarEstadisticasSemanales(stats: { dia: string; porcentaje: number }[]) {
        console.log('\nEstadísticas Semanales:');
        stats.forEach(stat => {
            console.log(`${stat.dia}: ${stat.porcentaje.toFixed(1)}% completado`);
        });
        const promedio = stats.reduce((sum, stat) => sum + stat.porcentaje, 0) / stats.length;
        console.log(`\nPromedio semanal: ${promedio.toFixed(1)}%`);
        console.log(this.getMensajeMotivacional(promedio));
    }

    private getMensajeMotivacional(porcentaje: number): string {
        if (porcentaje >= 80) return '¡Excelente trabajo! Eres un maestro de los hábitos.';
        if (porcentaje >= 50) return '¡Buen esfuerzo! Sigue así y mejorarás aún más.';
        return '¡Ánimo! Cada pequeño paso cuenta, sigue intentándolo.';
    }
}