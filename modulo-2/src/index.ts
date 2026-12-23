import type { Estudiante } from "./domain/types/estudiante.js";
import { generarReporte } from "./services/matricula-service.js";
import { obtenerRecurso } from "./services/api-client.js";

function esEstudiante(valor: unknown): valor is Estudiante {
  if (typeof valor !== "object" || valor === null) {
    return false;
  }

  const estudiante = valor as Record<string, unknown>;
  return (
    typeof estudiante.id === "string" &&
    typeof estudiante.nombre === "string" &&
    typeof estudiante.correo === "string"
  );
}

const estudiante: Estudiante = {
  id: "est-001",
  nombre: "Lucía Pérez",
  correo: "lucia@example.edu",
};

console.log(
  generarReporte({
    tipo: "ACTIVA",
    estudiante,
    asignaturas: [{ id: "asig-01", nombre: "Programación", creditos: 6 }],
  }),
);

const respuestaSimulada = (endpoint: string): unknown => ({
  endpoint,
  ok: true,
  data: estudiante,
});

const respuesta = await obtenerRecurso(
  "/estudiantes/est-001",
  esEstudiante,
  respuestaSimulada,
);
console.log("Respuesta de API:", respuesta);
