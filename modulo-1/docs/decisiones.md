# Módulo 1: decisiones de implementación

`calcularMedia` y `calcularMediana` devuelven `null` cuando reciben un array
vacío, porque no existe un resultado numérico definido. La mediana ordena una
copia para no modificar los datos del llamador. Las funciones rechazan valores
no finitos; `filtrarAtipicos` también rechaza límites no finitos o negativos.

El parámetro `limite` de `filtrarAtipicos` representa la máxima distancia
permitida respecto a la media, expresada en desviaciones estándar poblacionales.
Por ejemplo, `limite = 2` conserva valores cuya puntuación z absoluta es menor o
igual que 2. Si todos los valores son iguales, la desviación estándar es cero y
se conservan todos.
