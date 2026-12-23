function validarNumeros(array: readonly number[]): void {
  if (!array.every(Number.isFinite)) {
    throw new RangeError("El array solo puede contener números finitos.");
  }
}

export function calcularMedia(array: readonly number[]): number | null {
  validarNumeros(array);
  if (array.length === 0) {
    return null;
  }

  return array.reduce((total, valor) => total + valor, 0) / array.length;
}

export function calcularMediana(array: readonly number[]): number | null {
  validarNumeros(array);
  if (array.length === 0) {
    return null;
  }

  const ordenados = [...array].sort((a, b) => a - b);
  const centro = Math.floor(ordenados.length / 2);

  return ordenados.length % 2 === 0
    ? (ordenados[centro - 1] + ordenados[centro]) / 2
    : ordenados[centro];
}

export function filtrarAtipicos(
  array: readonly number[],
  limite: number,
): number[] {
  validarNumeros(array);
  if (!Number.isFinite(limite) || limite < 0) {
    throw new RangeError("El límite debe ser un número finito no negativo.");
  }

  const media = calcularMedia(array);
  if (media === null) {
    return [];
  }

  const desviacionEstandar = Math.sqrt(
    array.reduce((suma, valor) => suma + (valor - media) ** 2, 0) /
      array.length,
  );
  if (desviacionEstandar === 0) {
    return [...array];
  }

  return array.filter(
    (valor) => Math.abs(valor - media) / desviacionEstandar <= limite,
  );
}
