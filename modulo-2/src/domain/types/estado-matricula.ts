import type { Asignatura } from "./asignatura.js";
import type { Estudiante } from "./estudiante.js";

export interface MatriculaActiva {
  readonly tipo: "ACTIVA";
  readonly estudiante: Estudiante;
  readonly asignaturas: readonly Asignatura[];
}

export interface MatriculaSuspendida {
  readonly tipo: "SUSPENDIDA";
  readonly estudiante: Estudiante;
  readonly motivo: string;
}

export interface MatriculaFinalizada {
  readonly tipo: "FINALIZADA";
  readonly estudiante: Estudiante;
  readonly notaMedia: number;
}

export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;
