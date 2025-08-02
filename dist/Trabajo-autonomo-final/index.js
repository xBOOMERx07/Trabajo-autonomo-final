"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Trabajo-autonomo-final-main/main.ts
const HabitoController_1 = require("./Controllers/HabitoController");
const HabitoRepository_1 = require("./Models/HabitoRepository");
const VistaHabitos_1 = require("./Views/VistaHabitos");
const vista = new VistaHabitos_1.VistaHabitos();
const repositorio = new HabitoRepository_1.HabitoRepository();
const controlador = new HabitoController_1.HabitoController(vista, repositorio);
controlador.iniciar();
