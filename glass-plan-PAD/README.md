
# GLASS (Infrainguinal) + GLASS-AI (Propuesto) + TASC — PAD (React)

## Desarrollo
```bash
npm ci
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Publicación dentro de PAD

La compilación usa rutas relativas y navegación interna con HashRouter. Coloca el contenido de `dist/` en la carpeta `glass-plan-PAD/` del sitio publicado. Consulta la [prueba local del catálogo](../README.md#prueba-local) para reproducir esa estructura.

## Contenido
- GLASS infrainguinal (FP/IP), matriz y calculadora.
- GLASS-AI propuesto para aortoilíaco (mapeo TASC y grados AI-0..4).
- TASC II (resumen práctico) y algoritmo integrado (PLAN/WIfI/TAP).
