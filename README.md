# Video Core

video component primitive.

This project was built with [Lovable](https://lovable.dev). Continue developing it in the [Lovable editor](https://lovable.dev/projects/1886c94a-75c2-4cc9-b933-9fa2b3273d3f). Changes made in Lovable are committed to this repository; pushes to `main` sync back into Lovable.

---

## SDQ Content Engine — code primitives

Source of truth is code. Rendered PNG/MP4/contact sheets and raw media are intentionally not in this repo.

## Naming
- **Ilham is the person/character. SDQ is his brand** — shirt text stays SDQ. Registry primary key: `ilham`; `sdq` is a deprecated alias for old cues. Component: `IlhamActor` (`SdqActor` alias), engine: `CharacterEngine` (`SdqEngine` alias).

## Art direction
- Living characters/persons/mascots: detailed pixel art.
- Props, environment, objects, illustration: paper-cut.
- SDQ default: backward cap; no-cap variant: hair8-shaggy.
- Character sits toward an edge (30% smaller), center stays free for explanation primitives.
- Caption: top, max 5 words, spoken word highlighted, large readable type.
- Bottom safe zone must not be empty; character stays above platform safe zone.

## Layout
- `stage-library/src` — Remotion components: IlhamActor, Stage, Thing, motion, proof films.
- `stage-library/scripts` — Python generators for pixel character variants and paper-cut backgrounds.
- `mascot-code` — original SDQ pixel character code and style generators.
- `content-engine/primitives/registry.json` — named primitives/parameters for cues.
- `content-engine/tools` — cue validator and project scaffold.
- `docs/contracts` — phase contracts Fase 0-6.
- `docs/` — roadmap, Pareto component planning, brand plan.

## Workflow
Each video project has stages 00_brief, 01_voice, 02_transcript, 03_cues, 04_scene, 05_render. Output of one stage is input to the next. Primitives are built first so cues can control them accurately.

Cinetic is used for direction/QC (cue timing, tempo, review), Remotion is the stage/render engine. Do not duplicate their roles.

## For Lovable / other agents
Prefer pure React/SVG/Canvas primitives with explicit props so they can be previewed outside Remotion; keep Remotion timing in wrappers. Return full code files plus a manifest of names/parameters, not only images/video.
