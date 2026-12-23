# Módulo 2: modelo de dominio y cliente genérico

## Modelo de datos

`Estudiante` y `Asignatura` representan entidades universitarias. Sus `id` son
`readonly` para impedir que una instancia cambie de identidad tras crearse.
`EstadoMatricula` es una unión discriminada por `tipo` y contiene exactamente
tres variantes: `MatriculaActiva`, `MatriculaSuspendida` y
`MatriculaFinalizada`. `generarReporte` resuelve cada variante con un `switch`;
el caso por defecto llama a una función que recibe `never`, de modo que añadir
un estado sin actualizar el reporte provoca un error de tipos.

Las interfaces describen las entidades y variantes extensibles del dominio.
`RespuestaAPI<T>` es un `type` porque representa una unión entre respuesta
exitosa y respuesta fallida, con campos distintos según `ok`.

## Abstracción genérica y validación

`obtenerRecurso<T>` recibe un validador de datos y un simulador de respuesta.
La promesa se resuelve después de un `setTimeout`, imitando una operación
asíncrona. Antes de devolver el valor, `esRespuestaAPI` comprueba en runtime el
endpoint, el discriminante `ok`, los campos de éxito o error y, para respuestas
exitosas, que `data` pase el validador de `T`. El parámetro genérico aporta
seguridad estática; el guard verifica los datos externos, que TypeScript no
puede validar por sí solo.
