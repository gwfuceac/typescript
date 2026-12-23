import assert from "node:assert/strict";
import test from "node:test";
import {
  calcularMedia,
  calcularMediana,
  filtrarAtipicos,
} from "../src/math-utils.ts";

test("media y mediana manejan arrays vacíos", () => {
  assert.equal(calcularMedia([]), null);
  assert.equal(calcularMediana([]), null);
  assert.deepEqual(filtrarAtipicos([], 1), []);
});

test("calcula la media y medianas pares e impares sin mutar el array", () => {
  const valores = [9, 1, 5, 3];
  assert.equal(calcularMedia(valores), 4.5);
  assert.equal(calcularMediana(valores), 4);
  assert.equal(calcularMediana([8, 2, 4]), 4);
  assert.deepEqual(valores, [9, 1, 5, 3]);
});

test("filtra valores que superan el límite de desviaciones estándar", () => {
  assert.deepEqual(filtrarAtipicos([10, 10, 10, 10, 100], 1), [
    10, 10, 10, 10,
  ]);
  assert.deepEqual(filtrarAtipicos([4, 4, 4], 0), [4, 4, 4]);
});

test("rechaza números no finitos y límites negativos", () => {
  assert.throws(() => calcularMedia([1, Number.NaN]), RangeError);
  assert.throws(() => filtrarAtipicos([1], -1), RangeError);
});
