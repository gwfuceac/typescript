# Arquitectura del módulo 2

## Interfaces del dominio

`Estudiante` y `Asignatura` son interfaces para las entidades del dominio. Sus
propiedades `id` son `readonly`, por lo que una entidad no puede cambiar de
identidad después de crearse. Los demás campos contienen los datos propios de
cada entidad.

`MatriculaActiva`, `MatriculaSuspendida` y `MatriculaFinalizada` también son
interfaces. Cada una describe los datos válidos para un estado de matrícula e
incluye el estudiante asociado.

## Unión discriminada y exhaustividad

`EstadoMatricula` es un `type` que une exactamente las tres interfaces de
matrícula. La propiedad literal `tipo` (`"ACTIVA"`, `"SUSPENDIDA"` o
`"FINALIZADA"`) es el discriminante. `generarReporte` usa `switch` sobre ese
campo para estrechar el tipo y acceder de forma segura a los campos de cada
variante. El caso `default` pasa el valor a un parámetro `never`; si se añade
otra variante, el compilador exige tratarla antes de que el reporte compile.

## Tipos genéricos y validación de la API

`RespuestaAPI<T>` es una unión genérica discriminada por `ok`: en caso de éxito
contiene `data: T`, y en caso de fallo contiene un mensaje `error`. El parámetro
`T` conserva el tipo del recurso sin duplicar la forma común de la respuesta.

`obtenerRecurso<T>` recibe un endpoint y un guard de tipo para validar el dato
genérico. Devuelve `Promise<RespuestaAPI<T>>` y usa `setTimeout` para simular una
respuesta asíncrona. Como los datos externos no quedan validados por el sistema
de tipos de TypeScript, `esRespuestaAPI` comprueba en ejecución la forma de la
respuesta, su discriminante y el contenido de `data` antes de resolver la
promesa.
