"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const HabitoController_1 = require("./Controllers/HabitoController");
const VistaHabitos_1 = require("./Views/VistaHabitos");
const vista = new VistaHabitos_1.VistaHabitos();
const controlador = new HabitoController_1.HabitoController(vista);
controlador.iniciar();
