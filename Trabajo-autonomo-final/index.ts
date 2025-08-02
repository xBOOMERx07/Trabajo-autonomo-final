// Trabajo-autonomo-final-main/main.ts
import { HabitoController } from './Controllers/HabitoController';
import { HabitoRepository } from './Models/HabitoRepository';
import { VistaHabitos } from './Views/VistaHabitos';

const vista = new VistaHabitos();
const repositorio = new HabitoRepository();
const controlador = new HabitoController(vista, repositorio);
controlador.iniciar();