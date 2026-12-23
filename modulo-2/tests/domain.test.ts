import assert from "node:assert/strict";
import test from "node:test";
import type { Estudiante } from "../src/domain/types/estudiante.js";
import type { EstadoMatricula } from "../src/domain/types/estado-matricula.js";
import { esRespuestaAPI } from "../src/domain/types/respuesta-api.js";
import { obtenerRecurso } from "../src/services/api-client.js";
import { generarReporte } from "../src/services/matricula-service.js";

const estudiante: Estudiante = {
  id: "est-01",
  nombre: "Ana",
  correo: "ana@example.edu",
};

function esEstudiante(valor: unknown): valor is Estudiante {
  return (
    typeof valor === "object" &&
    valor !== null &&
    "id" in valor &&
    typeof valor.id === "string" &&
    "nombre" in valor &&
    typeof valor.nombre === "string" &&
    "correo" in valor &&
    typeof valor.correo === "string"
  );
}

test("generarReporte cubre los tres estados discriminados", () => {
  const estados: EstadoMatricula[] = [
    { tipo: "ACTIVA", estudiante, asignaturas: [] },
    { tipo: "SUSPENDIDA", estudiante, motivo: "Documentación pendiente" },
    { tipo: "FINALIZADA", estudiante, notaMedia: 8.5 },
  ];

  assert.match(generarReporte(estados[0]), /activa con 0 asignatura/);
  assert.match(generarReporte(estados[1]), /Documentación pendiente/);
  assert.match(generarReporte(estados[2]), /nota media 8.5/);
});

test("el guard valida la forma de RespuestaAPI y su dato genérico", () => {
  assert.equal(
    esRespuestaAPI(
      { endpoint: "/estudiantes/est-01", ok: true, data: estudiante },
      esEstudiante,
    ),
    true,
  );
  assert.equal(
    esRespuestaAPI(
      { endpoint: "/estudiantes/est-01", ok: true, data: { id: 3 } },
      esEstudiante,
    ),
    false,
  );
  assert.equal(
    esRespuestaAPI({ endpoint: 3, ok: false, error: "fallo" }, esEstudiante),
    false,
  );
});

test("obtenerRecurso resuelve respuestas válidas y rechaza respuestas inválidas", async () => {
  const endpoint = "/estudiantes/est-01";
  const respuesta = await obtenerRecurso(endpoint, esEstudiante, (solicitado) => ({
    endpoint: solicitado,
    ok: true,
    data: estudiante,
  }));
  assert.deepEqual(respuesta, { endpoint, ok: true, data: estudiante });

  await assert.rejects(
    obtenerRecurso(endpoint, esEstudiante, () => ({
      endpoint,
      ok: true,
      data: { id: 42 },
    })),
    TypeError,
  );
  await assert.rejects(
    obtenerRecurso(endpoint, esEstudiante, () => ({
      endpoint: "/otro",
      ok: false,
      error: "sin recurso",
    })),
    TypeError,
  );
});
