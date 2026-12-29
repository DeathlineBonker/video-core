# Parity matrix — Remotion vs Bloodshot (2026-12-28)

Total 122 primitif. Remotion: semua available. Bloodshot parity-partial = render terbukti, fidelitas belum setara/person check pending.

| Kategori | Total | Bloodshot parity-partial | Bloodshot not-started |
|---|---:|---:|---:|
| background-binary | 7 | 7 | 0 |
| background-code | 8 | 0 | 8 |
| bottom-bar | 1 | 0 | 1 |
| caption | 2 | 2 | 0 |
| character | 5 | 2 | 3 |
| component | 10 | 2 | 8 |
| layout-preset | 4 | 0 | 4 |
| motion | 10 | 3 | 7 |
| raw-layer | 4 | 0 | 4 |
| sfx | 7 | 7 | 0 |
| stage-location | 12 | 12 | 0 |
| stage-surface | 6 | 6 | 0 |
| stage-time | 4 | 4 | 0 |
| thing | 34 | 6 | 28 |
| transition | 8 | 6 | 2 |

## Bloodshot bisa sekarang
Ilham sprite pose/expression, label-card, chat-bubble, caption top/bubble + highlight, check/cross/question/exclaim/number-badge, semua stage surface, background binary PNG, motion pop/slide/rise, transisi continuous/pop/slide/rise/none, 7 SFX synth.

## Bloodshot belum (validator + generator gagal keras, terdaftar)
Is/Nara/Kai, browser-window/terminal/code-editor/phone-frame/video-frame/chart/diagram-node/arrow, nested children, 28 thing lain, background code places, layout preset geometry, motion thread-draw/packet-travel/highlight-pulse/count-up/morph-change/camera-pan-zoom/parallax, transisi paper-wipe/zoom-through, rawLayer, outfit/headVariant/gaze/viseme/facing Ilham, bottom-bar.

## Cara pilih renderer
Satu cue JSON. Validasi: `validate_parity.py cue.json --target remotion|bloodshot`. Remotion: composition SharedSceneProof + inputProps {cue}. Bloodshot: `adapters/bloodshot/generate_scene.py cue.json -o scene.blood`.

ChatBubble standard v2 (flexible position, consistent exact spacing
tailGap 72/64 + tailLength 56/48, compact text-width, detached, never
connecting) + Safe Zone v3 James manual Reels template (portrait L-shape upper
x70..1025 y250..1110, lower x70..887 y1110..1500; landscape title-safe
x96..1824 y54..1026) implemented in
both adapters; safe-zone role semantics: focus (caption/bubble, main
illustration, key text, data, logo, face) clamped/validated inside,
supporting (decorative/background/props/transition/bottom-bar/actor body)
may extend into the red zone without rigid clamping; no double padding —
focus may sit exactly at the safe-zone edge. Remotion stills + safe-zone
overlay audit rendered 2026-12-29. Bloodshot scenes generate from the same cues at
1080x1920/1920x1080; render proof pending isolated-env build approval.
