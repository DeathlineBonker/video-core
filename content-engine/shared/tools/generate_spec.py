#!/usr/bin/env python3
"""Generate primitives.spec.json — the shared primitive source of truth.

Inputs (read-only; this script never modifies them):
  1. Remotion registry   content-engine/primitives/registry.json        (v2)
  2. Blood contracts     content-engine-blood/contracts/primitive-registry.json
     (per-engine status; the Bloodshot column comes from there)

Output is deterministic: fixed category order, registry order within a
category, sorted JSON keys, no timestamps. Re-running on unchanged inputs
produces a byte-identical file (input SHA-256s are recorded in the spec).

Usage:
  python3 tools/generate_spec.py [--registry PATH] [--blood-registry PATH]
                                 [--out PATH] [--check]
  --check  exit 1 if the existing spec differs from a fresh generation
           (drift detection for CI / pre-render), write nothing.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from pathlib import Path

SPEC_VERSION = 1
CATEGORY_ORDER = [
    "character", "thing", "component",
    "stage-surface", "stage-location", "stage-time",
    "background-code", "background-binary",
    "caption", "layout-preset",
    "transition", "sfx", "motion", "raw-layer", "bottom-bar",
]
ASSET_SUFFIXES = (".png", ".wav", ".mp3", ".webp", ".svg")

# Safe-zone role semantics (geometry in registry safeZone, unchanged):
# focus = caption/chat-bubble, main illustration, key text, data, logo,
# face -> must stay inside, clamped/validated. supporting = decorative,
# background/stage, props/things, transitions, bottom bar, actor body ->
# may extend into the red zone, never rigidly clamped. Cue field is
# safeZoneRole (alias: role); caption/chat-bubble are locked focus.
SAFE_ZONE_ROLE_DEFAULTS = {
    "character": "supporting",       # body may bleed; face stays focus
    "thing": "supporting",           # props, unless role focus
    "component": "focus",            # key text/data; label-card focus
    "stage-surface": "supporting",
    "stage-location": "supporting",
    "stage-time": "supporting",
    "background-code": "supporting",
    "background-binary": "supporting",
    "caption": "focus",              # locked
    "layout-preset": "supporting",   # illustration/objectSlots may bleed
    "transition": "supporting",
    "sfx": "supporting",
    "motion": "supporting",
    "raw-layer": "focus",
    "bottom-bar": "supporting",
}
SAFE_ZONE_ROLE_OVERRIDES = {("component", "arrow"): "supporting"}
SAFE_ZONE_ROLE_LOCKED_FOCUS = {("caption", "top"), ("caption", "bubble"),
                               ("component", "chat-bubble")}


def safe_zone_role(category: str, name: str) -> str:
    return SAFE_ZONE_ROLE_OVERRIDES.get(
        (category, name), SAFE_ZONE_ROLE_DEFAULTS.get(category, "supporting"))



def find_input(candidates: list[Path]) -> Path | None:
    for c in candidates:
        if c.is_file():
            return c
    return None


def default_paths() -> tuple[Path | None, Path | None, Path]:
    here = Path(__file__).resolve().parent   # .../shared/tools/
    shared = here.parent                     # .../shared/
    out = shared / "primitives.spec.json"
    # Works from content-engine/shared/ and from the mirror at
    # content-engine-blood/contracts/shared/ alike.
    registry = find_input([
        shared.parent / "primitives" / "registry.json",
        shared.parents[2] / "content-engine" / "primitives" / "registry.json",
        Path.home() / "workspace/content-engine/primitives/registry.json",
    ])
    blood = find_input([
        shared.parent.parent / "content-engine-blood/contracts/primitive-registry.json",
        shared.parent / "primitive-registry.json",
        Path.home() / "workspace/content-engine-blood/contracts/primitive-registry.json",
    ])
    return registry, blood, out


def collect_assets(obj) -> list[str]:
    """Every asset-looking path string under obj, sorted, de-duplicated."""
    found: set[str] = set()

    def walk(o):
        if isinstance(o, str):
            if o.endswith(ASSET_SUFFIXES) and "{" not in o:
                found.add(o)
        elif isinstance(o, dict):
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)

    walk(obj)
    return sorted(found)


def build_spec(reg: dict, blood: dict, reg_sha: str, blood_sha: str | None) -> dict:
    prims: list[dict] = []

    def blood_entry(*path: str) -> dict:
        node = blood
        for key in path:
            if not isinstance(node, dict) or key not in node:
                return {}
            node = node[key]
        return node if isinstance(node, dict) else {}

    def add(category: str, name: str, *, params=None, enums=None, assets=None,
            remotion_impl=None, blood_path=None, extra=None):
        entry = blood_entry(*(blood_path or ()))
        b = entry.get("blood") or {}
        r = entry.get("remotion") or {}
        prim = {
            "id": f"{category}:{name}",
            "name": name,
            "category": category,
            "params": params or [],
            "enums": enums or {},
            "assets": assets or [],
            "remotion": {
                "status": r.get("status", "available"),
                "implementation": r.get("implementation") or remotion_impl,
            },
            "bloodshot": {
                "status": b.get("status", "not-started"),
                "implementation": b.get("implementation"),
            },
            "parityPriority": entry.get("parityPriority"),
            "safeZoneRole": safe_zone_role(category, name),
        }
        if (category, name) in SAFE_ZONE_ROLE_LOCKED_FOCUS:
            prim["safeZoneRoleLocked"] = True
        if b.get("note"):
            prim["bloodshot"]["note"] = b["note"]
        if extra:
            prim["extra"] = extra
        prims.append(prim)
        return prim

    # --- characters (ilham/is/nara/kai + deprecated sdq alias) -------------
    for name, ch in reg["characters"].items():
        enums = {
            "pose": ch.get("poses", []),
            "expression": ch.get("expressions", []),
            "viseme": ch.get("visemes", []),
        }
        if ch.get("outfits"):
            enums["outfit"] = list(ch["outfits"].keys())
        if ch.get("headVariants"):
            enums["headVariant"] = list(ch["headVariants"].keys())
        extra = {k: ch[k] for k in
                 ("contract", "identity", "grid", "name", "brand", "engine",
                  "aliases", "deprecated", "aliasOf", "variantLayers")
                 if k in ch}
        # Alias (sdq) inherits the canonical character's Bloodshot status.
        canonical = ch.get("aliasOf", name)
        add("character", name,
            params=ch.get("parameters", []), enums=enums,
            assets=collect_assets({k: ch.get(k) for k in ("outfits", "caps")}),
            remotion_impl=ch.get("component"),
            blood_path=("characters", canonical), extra=extra)

    # --- things -------------------------------------------------------------
    for name in reg["things"]:
        add("thing", name, params=reg.get("thingParameters", []),
            remotion_impl="content-engine/primitives/registry.json#/things",
            blood_path=("things", name))

    # --- components ---------------------------------------------------------
    for name, comp in reg["components"].items():
        enums = {"theme": comp.get("themes", []), "state": comp.get("states", [])}
        for key, enum_key in (("modes", "mode"), ("placements", "placement"),
                              ("aligns", "align"), ("variants", "variant")):
            if comp.get(key):
                enums[enum_key] = comp[key]
        if comp.get("layoutPresets"):
            enums["layoutPreset"] = list(comp["layoutPresets"].keys())
            enums["preset"] = list(comp["layoutPresets"].keys())
        extra = {k: comp[k] for k in
                 ("component", "style", "proof", "maxWords", "highlight",
                  "note", "layoutHelper", "layoutPresets", "layoutRule", "standard")
                 if k in comp}
        add("component", name, params=comp.get("parameters", []), enums=enums,
            remotion_impl=comp.get("file"),
            blood_path=("components", name), extra=extra)

    # --- stage --------------------------------------------------------------
    stage = reg["stage"]
    for name in stage["surfaces"]:
        add("stage-surface", name,
            remotion_impl="content-engine/primitives/registry.json#/stage/surfaces",
            blood_path=("stage", "surfaces", name))
    for name in stage["locations"]:
        add("stage-location", name,
            remotion_impl="content-engine/primitives/registry.json#/stage/locations",
            blood_path=("stage", "locations", name))
    for name in stage["times"]:
        add("stage-time", name, params=["timeOfDay"],
            enums={"timeOfDay": stage["times"]},
            remotion_impl="content-engine/primitives/registry.json#/stage/times",
            blood_path=("stage", "times", name))

    # --- backgrounds: code places + binary places ---------------------------
    bg = reg["backgrounds"]
    for name, place in bg["places"].items():
        add("background-code", name,
            params=["format", "timeOfDayOverlay"],
            enums={"format": stage["formats"]},
            assets=[place["file"]] if place.get("file") else [],
            remotion_impl=f"content-engine/{place['file']}" if place.get("file") else None,
            blood_path=("backgrounds", "places", name),
            extra={"label": place.get("label"), "kind": "code-background"})
    for name, place in bg["binaryPlaces"].items():
        add("background-binary", name,
            params=place.get("parameters", ["format", "timeOfDayOverlay"]),
            enums={"format": stage["formats"]},
            assets=sorted((place.get("files") or {}).values()),
            remotion_impl=(f"content-engine/{place['files']['landscape']}"
                           if (place.get("files") or {}).get("landscape") else None),
            blood_path=("backgrounds", "binaryPlaces", name),
            extra={"label": place.get("label"), "kind": place.get("kind"),
                   "style": place.get("style"),
                   "personCheck": place.get("personCheck")})

    # --- caption ------------------------------------------------------------
    cap = reg["caption"]
    for mode in cap["modes"]:
        add("caption", mode,
            params=["mode", "maxWords", "highlight", "text", "safeZoneRole"],
            enums={"mode": cap["modes"], "highlight": [cap["highlight"]]},
            remotion_impl=("stage-library/src/components/ChatBubble.tsx"
                           if mode == "bubble"
                           else "content-engine/primitives/registry.json#/caption"),
            blood_path=("caption", mode),
            extra={"maxWords": cap["maxWords"], "defaultMode": cap["defaultMode"],
                   "lines": cap["lines"], "font": cap["font"], "size": cap["size"],
                   "bubble": cap["bubble"], "bubbleStandard": cap.get("bubbleStandard")})

    # --- layout presets (defined on chat-bubble in the registry) ------------
    presets = (reg["components"].get("chat-bubble") or {}).get("layoutPresets") or {}
    for name, desc in presets.items():
        add("layout-preset", name, params=["preset", "side", "format", "safeZoneRole"],
            enums={"format": stage["formats"]},
            remotion_impl="stage-library/src/components/ChatBubble.tsx",
            blood_path=("layoutPresets", name), extra={"description": desc})

    # --- transitions / sfx / motion / raw layer -----------------------------
    for name in reg["transitions"]:
        add("transition", name,
            remotion_impl="content-engine/primitives/registry.json#/transitions",
            blood_path=("transitions", name))
    for name in reg["sfx"]:
        add("sfx", name, assets=[f"primitives/audio/sfx/{name}.wav"],
            remotion_impl=f"content-engine/primitives/audio/sfx/{name}.wav",
            blood_path=("sfx", name))
    for name in reg["motion"]:
        add("motion", name,
            remotion_impl="content-engine/primitives/registry.json#/motion",
            blood_path=("motion", name))
    for name in reg["rawLayer"]:
        add("raw-layer", name, params=["kind", "src", "safeZoneRole"],
            enums={"kind": reg["rawLayer"]},
            remotion_impl="content-engine/primitives/registry.json#/rawLayer",
            blood_path=("rawLayer", name))

    # --- bottom bar ---------------------------------------------------------
    bb = reg["bottomBar"]
    add("bottom-bar", "bottom-bar", params=list(bb.keys()),
        remotion_impl="content-engine/primitives/registry.json#/bottomBar",
        blood_path=("bottomBar",), extra=dict(bb))

    prims.sort(key=lambda p: CATEGORY_ORDER.index(p["category"]))  # stable

    counts: dict[str, int] = {}
    for p in prims:
        counts[p["category"]] = counts.get(p["category"], 0) + 1

    return {
        "specVersion": SPEC_VERSION,
        "generatedFrom": {
            "remotionRegistry": "content-engine/primitives/registry.json",
            "remotionRegistryVersion": reg.get("version"),
            "remotionRegistrySha256": reg_sha,
            "bloodRegistry": "content-engine-blood/contracts/primitive-registry.json",
            "bloodRegistryVersion": blood.get("version"),
            "bloodRegistrySha256": blood_sha,
            "generator": "content-engine/shared/tools/generate_spec.py",
            "note": "Deterministic: no timestamps. Do not hand-edit; "
                    "change the registries and re-run the generator.",
        },
        "renderers": ["remotion", "bloodshot"],
        "statusVocabulary": blood.get("statusVocabulary") or {
            "available": "Implemented in that renderer.",
            "not-started": "Not implemented; cues using it must fail validation for that renderer.",
            "parity-partial": "Partially implemented; fails parity validation until parity.",
            "parity": "Contract-equivalent and person-checked.",
        },
        "parityRule": "A cue may render on a renderer only if every primitive "
                      "it uses has status available|parity for that renderer.",
        "cueEnums": {
            "format": stage["formats"],
            "mode": stage["modes"],
            "facing": ["left", "right", "front"],
            "safeZoneRole": ["focus", "supporting"],
        },
        "componentContract": reg.get("componentContract"),
        "safeZone": reg.get("safeZone"),
        "backgroundPolicy": {
            "style": bg.get("style"),
            "binaryPolicy": bg.get("binaryPolicy"),
            "binaryManifest": bg.get("binaryManifest"),
            "binaryStyleContract": bg.get("binaryStyleContract"),
            "usage": bg.get("usage"),
        },
        "deprecatedAliases": {
            name: {"aliasOf": ch["aliasOf"]}
            for name, ch in reg["characters"].items() if ch.get("aliasOf")
        },
        "counts": {**counts, "total": len(prims)},
        "primitives": prims,
    }


def main(argv=None) -> int:
    d_reg, d_blood, d_out = default_paths()
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--registry", type=Path, default=d_reg)
    ap.add_argument("--blood-registry", type=Path, default=d_blood)
    ap.add_argument("--out", type=Path, default=d_out)
    ap.add_argument("--check", action="store_true",
                    help="fail if --out differs from a fresh generation")
    args = ap.parse_args(argv)

    if not args.registry or not args.registry.is_file():
        print(f"error: Remotion registry not found: {args.registry}", file=sys.stderr)
        return 2
    reg_bytes = args.registry.read_bytes()
    reg = json.loads(reg_bytes)
    blood, blood_sha = {}, None
    if args.blood_registry and args.blood_registry.is_file():
        blood_bytes = args.blood_registry.read_bytes()
        blood = json.loads(blood_bytes)
        blood_sha = hashlib.sha256(blood_bytes).hexdigest()
    else:
        print("warning: blood primitive-registry not found; "
              "all bloodshot statuses default to not-started", file=sys.stderr)

    spec = build_spec(reg, blood, hashlib.sha256(reg_bytes).hexdigest(), blood_sha)
    text = json.dumps(spec, indent=2, sort_keys=True, ensure_ascii=False) + "\n"

    if args.check:
        current = args.out.read_text() if args.out.is_file() else None
        if current != text:
            print(f"DRIFT: {args.out} differs from generated spec; "
                  "re-run generate_spec.py", file=sys.stderr)
            return 1
        print(f"OK: {args.out} matches generated spec "
              f"({spec['counts']['total']} primitives)")
        return 0

    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(text)
    counts = spec["counts"]
    print(f"wrote {args.out} ({counts['total']} primitives)")
    for cat in CATEGORY_ORDER:
        if cat in counts:
            print(f"  {cat}: {counts[cat]}")
    by_status: dict[str, int] = {}
    for p in spec["primitives"]:
        key = f"remotion={p['remotion']['status']} bloodshot={p['bloodshot']['status']}"
        by_status[key] = by_status.get(key, 0) + 1
    for key in sorted(by_status):
        print(f"  {key}: {by_status[key]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
