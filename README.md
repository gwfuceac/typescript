# Práctica 4: TypeScript

El repositorio contiene dos módulos npm independientes. Cada uno declara sus
propias dependencias de desarrollo (`typescript` y `tsx`) y configuración
estricta para ES2022 y NodeNext. Instala las dependencias dentro del módulo que
vayas a ejecutar; no hay un paquete npm en la raíz ni repositorios anidados.

## Módulo 1: utilidades matemáticas

Desde la raíz del repositorio:

```powershell
cd modulo-1
npm install
npm run start
npm test
npm run typecheck
npm run build
```

`npm run start` ejecuta los ejemplos de `src/index.ts` con `tsx`. Las funciones
matemáticas están en `src/math-utils.ts`; sus pruebas automatizadas están en
`tests/`. La compilación genera JavaScript en `dist/`.

## Módulo 2: dominio universitario y API genérica

Desde la raíz del repositorio:

```powershell
cd modulo-2
npm install
npm run start
npm test
npm run typecheck
npm run build
```

Los tipos del dominio están en `src/domain/types/`; los servicios están en
`src/services/`. La documentación del modelo y de las decisiones de arquitectura
está en `docs/modelo.md` y `docs/arquitectura.md`. La compilación genera
JavaScript en `dist/`.
