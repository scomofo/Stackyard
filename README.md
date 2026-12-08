# Stackyard

A 3D physics stacking playground. Spheres, boxes and cylinders drop onto a
round table in a real rigid-body simulation — stack them, topple them, grab
one and throw it, then clear the yard and start again. Two sliders put the
physics itself in your hands: gravity and restitution (bounciness).

The simulation is Rapier (via `@react-three/rapier`), rendered with React
Three Fiber and drei. State lives in a small Zustand store.

## Playing

- **Click the table** to drop the selected shape where you clicked.
- **Press and hold the drop button** (or hold Space) to rain shapes —
  one every 170 ms.
- **Drag a body** to pick it up and throw it. While you're holding a body,
  the camera controls lock out, and the body switches to a kinematic
  position-based mode until you let go.
- **Right-drag / two-finger drag** orbits the camera (damped OrbitControls,
  polar angle clamped so you can't go under the table).
- **Delete a single body** from the toolbar, or clear the whole yard.

The yard opens with a starter scene: a small three-layer pyramid of boxes,
two spheres and a cylinder already on the table.

### Controls and shortcuts

| Control | What it does |
| --- | --- |
| Shape buttons (Sphere / Box / Cylinder) | Choose what drops next |
| `1` / `2` / `3` | Select sphere / box / cylinder |
| `Space` | Drop one (hold to repeat) |
| `P` | Pause / resume the simulation |
| `C` or `Delete` | Clear the yard |
| Gravity slider | 0 to 20 m/s², 0.1 steps (default 9.81) — 0 is zero-g |
| Restitution slider | 0 to 0.92, 0.01 steps (default 0.38) |

The header shows a live body count. The yard caps at **72 bodies**
(`MAX_BODIES`); once you hit the cap, further drops are refused.

### Sound

Two small Web Audio synth sounds, generated in code — no audio files:
a short sine "drop" blip when a shape is spawned, and a triangle-wave thud
on impacts faster than 1.6 m/s, with pitch and volume scaled by impact
speed and throttled to at most one per 80 ms. Audio unlocks on the first
user gesture, as browsers require.

## How it works

- `src/lib/playground/store.ts` — the Zustand store. A `BodySpec` is just
  kind, position, rotation, color and scale; the store tracks the selected
  shape, gravity, restitution, pause state, the grabbed body and the body
  list. Colors are generated per shape kind from a fixed HSL base (warm
  red-orange spheres, sage boxes, blue cylinders) with a bit of random
  jitter, and spawned shapes get a random scale between 0.88 and 1.16 and a
  random yaw. `dropSelected()` drops from 5.6 units above the table at a
  random point within radius 1.4 of the center.
- `src/components/playground/scene.tsx` — the Rapier world. The table is a
  fixed rigid body: a cylinder collider of radius 8.6 (`TABLE_RADIUS`),
  friction 0.82, restitution 0.18. Each shape gets its matching collider
  (ball, cuboid, cylinder) built from the dimensions in the store's `SHAPE`
  table. Moving the restitution slider walks every live collider and
  updates it in place, so the change applies to bodies already on the
  table, not just new drops. A 120 ms spawn lock after a grab stops the
  release click from immediately dropping a new shape.
- `src/components/playground/overlay.tsx` — the toolbar, sliders, body
  counter, hold-to-drop logic and the keyboard shortcuts.
- `src/components/playground/playground.tsx` — loads the 3D scene lazily
  (dynamic import, client-side only) and shows a loading placeholder until
  it arrives, with the overlay rendered on top the whole time.
- `src/lib/playground/audio.ts` — the two synthesized sounds.

## Run it

```sh
npm ci
npm run dev   # http://localhost:8088
```

8088 is the preferred port, not a required one. `PORT` wins when it's set;
a CLI `--port` or `DEV_PORT` also works. If you ask for a specific port and
it's taken, the launcher fails with an error instead of moving. With no
override, it reuses a verified running server for this checkout or scans
upward from 8088. `startup.sh` (or `node scripts/dev-server.mjs`) starts
the same server in the background. See `docs/dev-launcher.md` for the full
port and reuse rules.

Other scripts:

```sh
npm run build        # production build, then database migrations
npm run preview      # serve the built output
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint
npm test             # Node test suites (see below)
npm run check:auth   # auth invariant check
```

## Stack and scaffold

Stackyard is a single-route TanStack Start / React 19 app (Vite, Tailwind
CSS 4). The playground is the only route; three.js, drei and Rapier do the
3D and physics work.

The repository also carries the Grok App Builder scaffold it was exported
from. The playground itself doesn't use it at runtime:

- `src/lib/auth/` — Better Auth wiring (email/password and Grok sign-in),
  session gates and a PGLite dialect, with the schema in
  `migrations/auth/0001_auth.sql`. Migrations apply to a Postgres database
  when `DATABASE_URL` is set, and to a local PGLite fallback otherwise.
- `src/lib/app-data/` — per-user data helpers and connector-readiness code.
- `src/lib/multiplayer/` — a peer-to-peer helper (`p2p.ts`).
- `scripts/` — the dev launcher, preview manager, PWA plugin, brand-asset
  check and migration tooling described below.

## Files

```
src/
├── routes/index.tsx              # the single route; renders the playground
├── components/playground/
│   ├── playground.tsx            # lazy scene loader + overlay shell
│   ├── scene.tsx                 # Rapier world, table, bodies, camera rig
│   └── overlay.tsx               # toolbar, sliders, shortcuts, counter
├── components/ui/                # Radix-based button and slider
├── lib/playground/
│   ├── store.ts                  # Zustand store: bodies, gravity, restitution
│   └── audio.ts                  # synthesized drop and impact sounds
├── lib/auth/, lib/app-data/, lib/multiplayer/   # builder scaffold
├── router.tsx, routeTree.gen.ts, styles.css
scripts/                          # dev launcher, preview, PWA, brand check,
                                  # migrations — most with .test.mjs suites
docs/dev-launcher.md              # port selection and server-reuse contract
migrations/auth/                  # Better Auth schema
```

## Checks

`npm test` runs the Node test suites under `scripts/` (dev ports, dev
launch, preview, PWA plugin, migration plan, sign-out plan, atomic writes,
brand check, browser-smoke verdict, auth invariant and more) plus the
TypeScript tests for the app-data and auth libraries. Those suites test the
scaffold and launcher, not the physics scene. The `Dev launcher` GitHub
Actions workflow runs the launcher-focused tests on Linux and native
Windows, including a repository path containing spaces.

`scripts/browser-smoke.mjs` renders the built app for a visual check; the
captures in `screenshots/` show the yard loaded, mid-drop and in zero-g.

This project started as a Grok App Builder export.
