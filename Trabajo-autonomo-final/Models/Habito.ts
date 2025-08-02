// src/Models/Habito.ts
export class Habito {
    private historial: Date[] = []; // Registra fechas de cumplimiento

    constructor(
        public nombre: string,
        public descripcion: string,
        public completado: boolean = false,
        public frecuencia: 'diario' | 'semanal' = 'diario'
    ) {}

    marcarComoCompleto() {
        this.completado = true;
        this.historial.push(new Date());
    }

    getHistorial(): Date[] {
        return [...this.historial];
    }
}