import {
  calcularMedia,
  calcularMediana,
  filtrarAtipicos,
} from "./math-utils.js";

const datos = [10, 12, 13, 15, 100];

console.log("Datos:", datos);
console.log("Media:", calcularMedia(datos));
console.log("Mediana:", calcularMediana(datos));
console.log("Datos sin atípicos (límite 1.5):", filtrarAtipicos(datos, 1.5));
