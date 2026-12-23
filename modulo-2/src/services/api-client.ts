import {
  esRespuestaAPI,
  type RespuestaAPI,
  type Validador,
} from "../domain/types/respuesta-api.js";

export type SimuladorRespuesta = (endpoint: string) => unknown;

const respuestaNoDisponible: SimuladorRespuesta = (endpoint) => ({
  endpoint,
  ok: false,
  error: "No hay una respuesta simulada configurada para este recurso.",
});

export function obtenerRecurso<T>(
  endpoint: string,
  validarDato: Validador<T>,
  simularRespuesta: SimuladorRespuesta = respuestaNoDisponible,
): Promise<RespuestaAPI<T>> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const respuesta: unknown = simularRespuesta(endpoint);
        if (!esRespuestaAPI(respuesta, validarDato)) {
          throw new TypeError("La respuesta no cumple el contrato RespuestaAPI<T>.");
        }
        if (respuesta.endpoint !== endpoint) {
          throw new TypeError("La respuesta pertenece a un endpoint distinto.");
        }

        resolve(respuesta);
      } catch (error) {
        reject(error);
      }
    }, 0);
  });
}
