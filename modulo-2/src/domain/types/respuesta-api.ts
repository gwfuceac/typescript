export type RespuestaAPI<T> =
  | {
      readonly endpoint: string;
      readonly ok: true;
      readonly data: T;
    }
  | {
      readonly endpoint: string;
      readonly ok: false;
      readonly error: string;
    };

export type Validador<T> = (valor: unknown) => valor is T;

export function esRespuestaAPI<T>(
  valor: unknown,
  validarDato: Validador<T>,
): valor is RespuestaAPI<T> {
  if (typeof valor !== "object" || valor === null) {
    return false;
  }

  const respuesta = valor as Record<string, unknown>;
  if (typeof respuesta.endpoint !== "string") {
    return false;
  }

  if (respuesta.ok === true) {
    return validarDato(respuesta.data);
  }

  return respuesta.ok === false && typeof respuesta.error === "string";
}
