# 秦宫 · 喜羊羊摇摇车

## 1. Brief

Build an independently designed, directly runnable Three.js scene about Qin Shi Huang riding a
cheap, worn Xi Yangyang children's coin-operated ride inside an ornate Qin-dynasty palace.

The original prompt is treated as the approved requirements brief. No third-party scene, model,
texture, audio file, or existing implementation is used.

## 2. Visual direction

**Working title:** 《永夜宫 · 始皇投币》

The scene uses a "Chinese dreamcore" art direction rather than a generic game-diorama look:

- Sacred Qin black, cinnabar red, aged bronze, and warm gold form the palace palette.
- A cold moonlit portal, low cyan haze, hovering dust, and an impossible deep-red night sky make
  the palace feel like a memory rather than a historical reconstruction.
- The imperial throne is absent. Its elevated, gold-inlaid dais now holds a candy-colored plastic
  sheep ride, making the sacred/absurd contrast the main visual joke.
- Camera framing, heavy vignetting, fine film grain, bloom, and a restrained timestamp tone the
  image like recovered late-night footage.
- The emperor keeps a dignified silhouette and ceremonial dress, but his face is visibly
  over-serious while he is rocked by children's music.

## 3. Scene layout

| Area | Content |
| --- | --- |
| Central dais | Six-step black stone dais, gold cloud inlays, plastic ride, coin box |
| Palace shell | Twelve columns, lacquered beams, coffered ceiling, painted dragon panels |
| Back wall | Black-and-gold screen, "咸陽宮" plaque, silk banners, moon portal |
| Flanks | Bronze braziers, terracotta guards, cranes, lacquer lanterns, incense smoke |
| Foreground | Polished black floor with reflection-like roughness breakup and scattered coins |
| Atmosphere | Volumetric light shafts, dust motes, ground fog, bloom, ambient occlusion |

## 4. Character design

### Qin Shi Huang

- Black imperial upper robe with cinnabar lower hem, crossed collar, gold piping, wide sleeves.
- `冕冠` crown with a black-and-red flat board, front/rear jade bead curtains, gold hairpin,
  jade pendants, belt hook, seal ring, and patterned `十二章纹` robe embroidery.
- Sculpted smooth face built from a modified high-segment head mesh, not a low-poly sphere:
  forehead, brow ridge, orbital sockets, cheeks, jaw, chin, lips, nostrils, ears, eyelids,
  eyebrows, pupils, crow's feet, moustache, and chin beard.
- Pose is rigged in code: hips follow the ride, torso and head lag with damped counter-rotation,
  arms follow the handlebar, and long sleeves/ribbons receive secondary motion.

### Xi Yangyang ride

- A purpose-built cartoon sheep body: fluffy cloud clusters, curled horns, long ears, friendly
  face, painted eyes, red nose, removable-looking canopy, handlebar, saddle, coin slot.
- Materials read as cheap injection-molded ABS: saturated color, glossy clearcoat, subtle orange
  peel, seams and molded ribs, faded/chipped decals, dirt in recesses, scratches, sun bleaching.
- Four bright wheels with plated plastic hubs. A chrome-effect handlebar and coin box catch the
  room lights.
- Five bulb colors (red, green, blue, amber, magenta) pulse and chase with non-uniform timing.

## 5. Motion and sound

- Motion is procedural and never a simple sine: multi-frequency rock, periodic mechanical hitch,
  corner wobble, damped overshoot, rolling contact vibration, and loose canopy lag.
- The riding emperor is a nested transform chain with delayed/stretched follow-through.
- Wheel angle, coin-box rattle, hanging jade beads, ribbons, and lamp glow all use separate phases.
- Web Audio synthesizes an original 8-bar pentatonic toy melody, plucked bass, soft percussion,
  motor hum, wheel squeak, coin chime, and start-up rattle. Audio starts only after a user gesture.

## 6. Rendering

- `three@0.170.0` via pinned CDN and ES-module import map.
- Physically based `MeshStandardMaterial` / `MeshPhysicalMaterial`, ACES filmic tone mapping,
  sRGB output, PMREM environment lighting, shadow-casting key lights, contact shadow decals.
- Procedural CanvasTextures for lacquer, stone, carved gold, painted silk, embroidery, skin
  variation, wear maps, and Chinese lettering. No downloaded artwork.
- `EffectComposer`: scene render, SSAO, bloom, custom grade/grain/chromatic drift pass, output.
- DPR is capped and shadows/post effects have an internal quality setting for responsive orbit.

## 7. Interaction

- `OrbitControls` with damping, constrained polar angle, auto drift while idle.
- The opening card invites "投币开摇"; clicking starts audio and the performance.
- Minimal controls: sound toggle, camera reset, quality toggle, fullscreen.
- A hidden machine-readable diagnostics object (`window.__QIN_RIDE__`) supports automated tests:
  readiness, frame count, triangle count, mesh count, audio state, animation samples, and camera.

## 8. Packaging

- `src/app.js`: standalone scene implementation and public bootstrap contract.
- `src/styles.css`, `src/index.template.html`: shell, UI styling, and accessibility.
- `tools/build.mjs`: inlines source into a single distributable `/index.html`.
- `tools/render-cli.mjs`: CLI output (`--json`) plus deterministic browser preview rendering.
- `tools/serve.mjs`: local HTTP server.
- Root `index.html`: built single-file deliverable using CDN Three.js only.

## 9. Acceptance criteria

1. Page boots over local HTTP with a WebGL2 renderer and no uncaught errors.
2. At least 180 visible meshes and 200k rendered triangles in the hero view.
3. Ride pose changes every sampled frame and is visibly non-periodic over ten seconds.
4. Light colors/intensities animate; audio graph starts on click and can be muted.
5. Orbit drag changes camera position; reset restores the hero view.
6. Screenshot shows palace, emperor, sheep ride, dreamcore atmosphere, and no blank canvas.
7. Static build uses no external model, texture, font, or audio assets beyond pinned Three.js code.

## 10. Known scope

- This is a realtime WebGL scene, not a physically converged offline path tracer. "Path tracing"
  was optional in the brief; quality comes from PBR, PMREM, shadowed lighting, SSAO, bloom, and
  authored textures to keep interaction responsive.
- Faces are artistically stylized-realistic, not a scanned human. The geometry is sculpted rather
  than composed from visible primitive facial parts.
- Audio synthesis varies slightly by browser; Web Audio requires a user gesture.
