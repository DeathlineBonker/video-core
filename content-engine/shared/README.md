# Shared primitive spec — one cue, selectable renderer

`primitives.spec.json` is the **single source of truth for what primitives
exist** across both renderers (Remotion/VideoCore and Bloodshot/Blood).
A cue is written once against this spec; the renderer is selected at
render/validate time, not baked into the cue. If every primitive a cue uses
is `available|parity` on the selected renderer, the cue may render there —
otherwise validation fails *before* rendering, with the exact list of
unknown or not-yet-implemented primitives. No silent wrong renders.

## Files

| File | What |
|---|---|
| `primitives.spec.json` | Generated spec: every primitive with `id` (`category:name`), `category`, `params`, `enums`, `assets`, `remotion {status, implementation}`, `bloodshot {status, implementation}`, `parityPriority`. Do not hand-edit. |
| `tools/generate_spec.py` | Regenerates the spec deterministically from the two registries (below). `--check` fails on drift. |
| `tools/validate_parity.py` | Validates a cue JSON against the spec for `--target remotion\|bloodshot`. |
| `examples/proof-cue.json` | Shared proof cue (one JSON, both renderers). |

Mirror: `content-engine-blood/contracts/shared/` holds a copy of the spec,
validator, generator, and this README so the Blood side can validate
without reaching into the Remotion tree. After regenerating, re-copy
(see below) — the copies must stay byte-identical.

## Where the spec comes from

The generator merges two existing registries; it modifies neither:

1. `content-engine/primitives/registry.json` (v2) — the Remotion registry:
   characters `ilham/is/nara/kai` (+ deprecated alias `sdq` → `ilham`),
   34 things, 10 components (incl. `chat-bubble`), stage surfaces/locations/
   times, code + binary backgrounds, caption modes, layout presets
   (`illustration-corner/center-minimal/side/split`), transitions, SFX,
   motion, raw layer, bottom bar — **122 primitives** in total.
2. `content-engine-blood/contracts/primitive-registry.json` — per-engine
   status. Its `blood` column becomes the spec's `bloodshot` column
   (`blood` is accepted as an alias for `bloodshot` everywhere).

Generation is deterministic (fixed category order, registry order within a
category, sorted keys, no timestamps; input SHA-256s are recorded in
`generatedFrom`). Re-running on unchanged inputs is byte-identical.

Primitive ids are qualified (`thing:chart` vs `component:chart`,
`motion:pop` vs `transition:pop` vs `sfx:pop`, `background-code:warung` vs
`background-binary:warung`) because bare names collide across categories.

## Selecting a renderer

```bash
# 1. (Re)generate the spec after any registry change
python3 tools/generate_spec.py
python3 tools/generate_spec.py --check        # drift check, writes nothing

# 2. Validate the same cue for either renderer
python3 tools/validate_parity.py examples/proof-cue.json --target remotion
python3 tools/validate_parity.py examples/proof-cue.json --target bloodshot
python3 tools/validate_parity.py ../content-engine-blood/contracts/examples/cue.example.json --target remotion
python3 tools/validate_parity.py CUE.json --target bloodshot --json   # machine-readable
```

Renderer selection order: `--target` flag → `cue.renderer` if it names a
renderer (`remotion`/`bloodshot`/`blood`; `"shared"` means unselected) →
`remotion`. Exit codes: `0` parity OK, `1` rejected, `2` usage/IO error.

Current state (2026-12-28): all 122 primitives are `available` on Remotion
and `not-started` on Bloodshot, so today every real cue passes Remotion and
fails Bloodshot with a NOT-IMPLEMENTED list. That is the correct state, not
a bug: as Bloodshot primitives land, flip their status in
`content-engine-blood/contracts/primitive-registry.json`
(`not-started → parity-partial → parity`; only `available|parity` passes),
regenerate, re-mirror, and the same cues start passing for Bloodshot with
no cue edits.

## What the validator rejects

Grouped, with beat locations:

- **UNKNOWN** — primitive name not in the spec (with the known list for
  that category), enum value outside the spec (pose/expression/viseme/
  outfit/headVariant, component theme/state, chat-bubble
  mode/placement/align/variant/layoutPreset, format/mode/facing), param key
  not in the primitive's `params` (placement keys `x/y/width/height/scale/
  position/rotation/opacity/zIndex/anchor/side` are always allowed), or
  caption `maxWords > 5`.
- **NOT-IMPLEMENTED** — primitive exists but its status on the target
  renderer is not `available|parity`.
- **SAFE-ZONE** — focus element whose known rect leaves the safe zone
  (supporting elements outside are allowed; edge-touching focus passes,
  no double padding).
- **Warnings** (never fail): deprecated alias `sdq` (use `ilham`; SDQ is
  the brand), caption `text` longer than 5 visible words.

Nested component `children` (containers) are validated recursively;
`stage.background` resolves to `background-code` first, then
`background-binary`.

### Two cue dialects, one spec

Both dialects already in the workspace are accepted and mean the same thing:

| | A. Blood contract (`cue.schema.json`) | B. Shared proof cue |
|---|---|---|
| actor | `actor.name` | `actor.id` |
| component | `components[].name` + `params{}` | `components[].type`, flat params |
| thing | `things[].name` | `things[].shape` |
| stage time | `stage.time` | `stage.timeOfDay` |
| caption | `caption.mode/maxWords` | `caption.mode/text` |
| motion | `motion: [...]` | `motion: "pop"` (also per thing/component) |
| chat-bubble copy | `params.words` | flat `text` (alias of `words`) |
| renderer | — (CLI `--target`) | top-level `renderer` |

## Adding or changing a primitive

1. Add it to the Remotion registry (and implement it) and/or flip its
   Bloodshot status in the Blood primitive registry. Never hand-edit
   `primitives.spec.json`.
2. `python3 tools/generate_spec.py && python3 tools/generate_spec.py --check`
3. Re-mirror into the Blood contracts and verify identity:

   ```bash
   B=~/workspace/content-engine-blood/contracts/shared
   cp primitives.spec.json README.md "$B/"
   cp tools/generate_spec.py tools/validate_parity.py "$B/tools/"
   diff primitives.spec.json ~/workspace/content-engine-blood/contracts/shared/primitives.spec.json
   diff tools/validate_parity.py ~/workspace/content-engine-blood/contracts/shared/tools/validate_parity.py
   ```

4. Validate an example cue for both targets before rendering.

## Limits

This is a *parity* validator, not a full cue-schema/transcript validator:
it does not check quote↔transcript matching, beat timing, or layout
geometry beyond safe-zone role rects (no-empty-space, bubble-tail-to-mouth),
or brand/style rules.
Those stay with `cue.schema.json`, `tools/cues.py`, and person check.
Existing Remotion source is untouched by this folder.

## ChatBubble standard v2 + Safe Zone v3 (James manual Reels template) (2026-12-29)

Flexible position, **consistent spacing**: exact `tailGap 72 / tailLength 56`
landscape, `tailGap 64 / tailLength 48` portrait in every preset/variant
(side-mouth, low-strip); detached, tail stops before the mouth, never
connects; compact text-width body, max 2 lines, left aligned.

**Safe Zone v3 portrait (default):** exactly James's manual Reels template supplied 2026-12-29 (fullstackcreative image, labels read verbatim, no alternate margins): L-shaped zone at 1080x1920 — left 70, top 250, upper right 55 for the first 860px of safe height (upper rect x70..1025, y250..1110), lower right 193 (lower rect x70..887, y1110..1500), bottom 420. Landscape unchanged 5% title-safe **x96..1824, y54..1026**. Stored in registry (`safeZone`), generated into `primitives.spec.json`.

**Safe-zone roles (geometry unchanged):** every element carries `safeZoneRole` (alias `role`): `focus` or `supporting`, also recorded per-primitive in the spec (`safeZoneRole`, plus `safeZoneRoleLocked` for caption/chat-bubble).

- **focus** — caption/chat-bubble, main illustration, key text, data, logo, face: must stay fully inside the safe zone. Adapters clamp focus rects (`clampRectForSafeZoneRole` Remotion); the validator rejects (SAFE-ZONE) a focus rect known from `x/y/width/height` (or `w/h`) that leaves the zone.
- **supporting** — decorative, background/stage, props/things, transitions, bottom bar, actor body: may extend into the red zone; adapters must not rigidly clamp them and the validator allows them outside.
- **Defaults:** chat-bubble/caption focus (locked — `supporting` is rejected), label-card focus unless `role: supporting`, other components focus (arrow supporting), things supporting unless `role: focus`, actor supporting unless `role: focus` (the face is always focus and stays inside even when the body/feet enter the red zone), background/stage/transition/bottom-bar supporting.
- **No double padding:** the safe zone already includes the gap/red zone, so focus elements may sit exactly at the safe-zone edge (edge-touching passes validation); do not add extra inset/padding inside the safe zone. The proof cue's focus label-card sits exactly at x70..1025 y250, with an intentional supporting thing (x920..1080) and supporting label-card in the bottom red zone, and a supporting actor whose feet enter the bottom red while the face stays inside.
