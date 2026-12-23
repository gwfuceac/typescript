# Práctica 4: TypeScript

Este repositorio contiene dos módulos independientes. Cada uno tiene su propio
`package.json`, configuración de TypeScript, código fuente y documentación; no
hay repositorios anidados.

## Módulo 1: utilidades matemáticas

```powershell
cd modulo-1
npm install
npx tsx src/index.ts
npx tsc
npm test
```

El código fuente está en `modulo-1/src`, la salida compilada en
`modulo-1/dist` y las decisiones en `modulo-1/docs/decisiones.md`.

## Módulo 2: dominio universitario y API genérica

```powershell
cd modulo-2
npm install
npm run typecheck
npm test
npm start
```

El dominio está en `modulo-2/src/domain/types`, el cliente simulado en
`modulo-2/src/services` y las decisiones en `modulo-2/docs/modelo.md`.
