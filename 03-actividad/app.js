import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const { saludar } = require('./modulos/saludos.cjs'); 


import { despedir } from './modulos/despedida.js';
import { sumar, restar, multiplicar } from './modulos/operaciones.js';

console.log(saludar("Juan"));
console.log(despedir("Juan"));
console.log('--- Resultados de Operaciones ---');
console.log(`Suma de 5 + 3 = ${sumar(5, 3)}`);
console.log(`Resta de 10 - 4 = ${restar(10, 4)}`);
console.log(`Multiplicación de 7 * 2 = ${multiplicar(7, 2)}`);