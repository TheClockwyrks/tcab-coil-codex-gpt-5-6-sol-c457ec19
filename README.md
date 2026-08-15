# COIL

COIL is a self-contained neon grid-serpent game. Thread a continuously moving pixel-art snake through a 30×18 board, chain pellets inside a 3.5-second window, and push the multiplier to x5 without striking the wall or your own trail.

## Run and build

```bash
npm ci
npm run dev
```

For a static production build, run `npm run build`. The output is written to `dist/` and works from any hosting base path.

## Controls

- Arrow keys or WASD: steer
- Escape or P: pause
- Up/Down and Enter/Space: navigate menus
- M: toggle sound
- Backtick: toggle the read-only debug overlay

The generated pixel-art sprites and synthesized audio source logs are committed under `assets/`. Asset tools are not required to install, build, or play.
