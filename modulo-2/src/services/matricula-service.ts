import type { EstadoMatricula } from "../domain/types/estado-matricula.js";

function casoNoContemplado(estado: never): never {
  throw new Error(`Estado de matrícula no contemplado: ${JSON.stringify(estado)}`);
}

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `${estado.estudiante.nombre}: matrícula activa con ${estado.asignaturas.length} asignatura(s).`;
    case "SUSPENDIDA":
      return `${estado.estudiante.nombre}: matrícula suspendida. Motivo: ${estado.motivo}.`;
    case "FINALIZADA":
      return `${estado.estudiante.nombre}: matrícula finalizada con nota media ${estado.notaMedia}.`;
    default:
      return casoNoContemplado(estado);
  }
}
