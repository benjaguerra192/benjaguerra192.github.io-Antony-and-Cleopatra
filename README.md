# Antony & Cleopatra: The Ancient Chronicle

Juego narrativo web inspirado en *Antony and Cleopatra*. No usa framework ni build system: es una app estatica hecha con HTML, CSS y JavaScript puro.

## Como abrirlo

Abrir `index.html` en el navegador.

No hace falta instalar dependencias.

## Archivos principales

- `index.html`: estructura de la pantalla, HUD, paneles, menu y contenedores del juego.
- `style.css`: layout visual, glassmorphism, responsive, paneles, dialogos, inventario y filtros de escena.
- `game.js`: motor narrativo, escenas, elecciones, stats, inventario, memoria, guardado y finales.
- `images/backgrounds`: imagenes originales de fondo.
- `images/characters`: personajes originales.
- `images/optimized`: versiones WebP livianas usadas por el juego.

## Como funciona el juego

El juego avanza por escenas definidas en `gameData.scenes`, dentro de `game.js`.

Cada escena puede tener:

- `id`: etiqueta narrativa.
- `chapter`: acto/capitulo.
- `title`: titulo mostrado en HUD.
- `background`: fondo usado.
- `mood`: filtro visual aplicado al fondo.
- `name`: personaje que habla.
- `text`: texto del dialogo.
- `next`: siguiente escena.
- `type: "choice"`: escena con decisiones.
- `onEnter`: logica especial al entrar.

## Decisiones y consecuencias

Las elecciones modifican:

- `stats`: amor, deber, confianza, influencia, estado mental.
- `inventory`: objetos visibles.
- `memory.flags`: decisiones recordadas.
- `memory.betrayal_count`, `lies_count`, `ignored_rome_count`: historial oculto.

Los finales se eligen en `chooseEnding()`. No dependen de un solo valor: combinan stats, items, flags y estabilidad mental.

Finales actuales:

- `THE DUAL CROWN`
- `ABANDONED BY BOTH`
- `A MIND UNRAVELED`
- `THE ROMAN TRIUMPH`
- `THE COLD REGENT`
- `THE EGYPTIAN DREAM`
- `THE QUIET EXILE`
- `THE LAST QUEEN`

## Inventario

El inventario muestra:

- icono/emoji a la izquierda.
- nombre del objeto a la derecha.

Para agregar un item:

```js
gameEngine.addItem("item_id", "Readable Name", "📜");
```

## Fondos y personajes

El juego usa `images/optimized/*.webp` para cargar rapido.

Si agregas una imagen nueva:

1. Guardar original en `images/backgrounds` o `images/characters`.
2. Crear version optimizada en `images/optimized`.
3. Referenciar la optimizada desde `game.js`.

Evitar usar imagenes pesadas directamente.

## Guardado

El progreso se guarda en `localStorage` con la clave:

```txt
antony_save
```

El maximo capitulo desbloqueado se guarda en:

```txt
antony_max_chapter
```

Si algo queda raro durante pruebas, limpiar el almacenamiento del sitio desde DevTools.

## Dev mode

Desde el menu:

```txt
ENABLE DEV MODE
PASS: 4231
```

Permite saltar entre actos.

## Notas de mantenimiento

- No hay bundler.
- No hay tests persistidos.
- La arquitectura es global y simple a proposito.
- `game.js` ya esta grande; si el proyecto crece, conviene separar:
  - `scenes.js`
  - `endings.js`
  - `engine.js`
  - `ui.js`

## Checklist antes de tocar

- Revisar que toda escena tenga `next` valido.
- Revisar que todo asset referenciado exista.
- Correr:

```bash
node --check game.js
```

- Probar una ruta romana.
- Probar una ruta egipcia.
- Probar una ruta inestable.
- Probar responsive movil.

## Problemas conocidos

- No hay servidor local ni scripts npm.
- El HTML todavia tiene algunos handlers inline.
- El balance narrativo necesita playtesting humano.
- El sistema de escenas funciona, pero no esta separado en modulos.

