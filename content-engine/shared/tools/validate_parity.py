#!/usr/bin/env python3
"""Parity validator: can this cue render on the selected renderer?

Checks a cue JSON against primitives.spec.json (the shared source of truth)
for one target renderer. Rejects, with a clear grouped list:
  UNKNOWN          primitive / enum value / param not in the spec
  NOT-IMPLEMENTED  primitive known but status not in available|parity|parity-partial on target
Warnings (do not fail): deprecated alias use (sdq -> ilham), caption text
longer than maxWords visible words.

Two cue dialects are accepted, because both exist in the workspace:
  A. Blood contract  (content-engine-blood/contracts/cue.schema.json):
     actor.name, components[].name + params{}, things[].name,
     stage.time, caption.mode, motion[].
  B. Shared proof cue (content-engine/shared/examples/proof-cue.json):
     actor.id, components[].type with flat params, things[].shape,
     stage.timeOfDay, caption.text, motion as a string, top-level renderer.

Renderer selection: --target wins; else cue.renderer if it names a renderer
("remotion"/"bloodshot"/"blood"); else remotion. "blood" is an alias for
"bloodshot" (the Blood contracts use that name).

Usage:
  python3 tools/validate_parity.py CUE.json [--target remotion|bloodshot]
                                            [--spec PATH] [--json]
Exit: 0 = parity OK, 1 = rejected, 2 = usage / IO error.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

OK_STATUSES = {"available", "parity", "parity-partial"}
# Placement keys any primitive may carry regardless of its own param list.
PLACEMENT = {"x", "y", "width", "height", "scale", "position", "rotation",
             "opacity", "zIndex", "anchor", "side"}


class Report:
    def __init__(self, target: str):
        self.target = target
        self.unknown: list[str] = []
        self.not_implemented: list[str] = []
        self.warnings: list[str] = []
        self.used: dict[str, list[str]] = {}  # primitive id -> beat locations

    @property
    def ok(self) -> bool:
        return not self.unknown and not self.not_implemented

    def render_text(self, cue_path: str) -> str:
        lines = [f"cue: {cue_path}", f"target renderer: {self.target}",
                 f"primitives used: {len(self.used)}"]
        for pid in sorted(self.used):
            lines.append(f"  used {pid}  (beats: {', '.join(sorted(set(self.used[pid])))})")
        for w in self.warnings:
            lines.append(f"WARNING: {w}")
        if self.unknown:
            lines.append(f"UNKNOWN ({len(self.unknown)}) — not in primitives.spec.json:")
            lines += [f"  - {u}" for u in self.unknown]
        if self.not_implemented:
            lines.append(f"NOT-IMPLEMENTED on {self.target} "
                         f"({len(self.not_implemented)}) — status is not available|parity|parity-partial:")
            lines += [f"  - {u}" for u in self.not_implemented]
        lines.append("RESULT: PASS — cue can render on " + self.target if self.ok
                     else f"RESULT: FAIL — cue cannot render on {self.target}")
        return "\n".join(lines)

    def as_dict(self, cue_path: str) -> dict:
        return {"cue": cue_path, "target": self.target, "ok": self.ok,
                "used": {k: sorted(set(v)) for k, v in sorted(self.used.items())},
                "unknown": self.unknown,
                "notImplemented": self.not_implemented,
                "warnings": self.warnings}


class Validator:
    def __init__(self, spec: dict, target: str):
        self.spec = spec
        self.target = target
        self.report = Report(target)
        self.by_id = {p["id"]: p for p in spec["primitives"]}
        self.by_cat_name = {(p["category"], p["name"]): p for p in spec["primitives"]}

    # -- core ---------------------------------------------------------------
    def use(self, category: str, name, where: str) -> dict | None:
        """Resolve a primitive reference; record unknown / not-implemented."""
        if not isinstance(name, str) or not name:
            self.report.unknown.append(f"{where}: {category} name missing/not a string: {name!r}")
            return None
        prim = self.by_cat_name.get((category, name))
        if prim is None:
            known = sorted(n for (c, n) in self.by_cat_name if c == category)
            self.report.unknown.append(
                f"{where}: unknown {category} '{name}' (known: {', '.join(known)})")
            return None
        alias_of = (prim.get("extra") or {}).get("aliasOf")
        if alias_of:
            self.report.warnings.append(
                f"{where}: '{name}' is a deprecated alias of '{alias_of}'; "
                f"new cues should use '{alias_of}'")
        self.report.used.setdefault(prim["id"], []).append(where)
        status = prim[self.target]["status"]
        if status not in OK_STATUSES:
            msg = f"{prim['id']} status={status} on {self.target} (used at {where})"
            if msg not in self.report.not_implemented:
                self.report.not_implemented.append(msg)
        return prim

    def check_params(self, prim: dict, given: dict, where: str,
                     extra_allowed: set[str] | None = None):
        allowed = set(prim["params"]) | PLACEMENT | (extra_allowed or set())
        for key in sorted(given):
            if key not in allowed:
                self.report.unknown.append(
                    f"{where}: unknown param '{key}' for {prim['id']} "
                    f"(allowed: {', '.join(sorted(allowed))})")
        for key, values in prim["enums"].items():
            if key in given and values and given[key] not in values:
                self.report.unknown.append(
                    f"{where}: {prim['id']} param '{key}'={given[key]!r} "
                    f"not in enum [{', '.join(map(str, values))}]")

    def check_enum(self, label: str, value, values: list, where: str):
        if value is not None and values and value not in values:
            self.report.unknown.append(
                f"{where}: {label}={value!r} not in enum [{', '.join(map(str, values))}]")

    # -- cue pieces -----------------------------------------------------------
    def actor(self, actor: dict, where: str):
        name = actor.get("name") or actor.get("id")
        prim = self.use("character", name, where)
        if prim:
            self.check_params(prim, actor, where,
                              extra_allowed={"name", "id", "cap", "blink", "facing"})
            self.check_enum("facing", actor.get("facing"),
                            self.spec["cueEnums"].get("facing", []), where)

    def thing(self, thing: dict, where: str):
        name = thing.get("name") or thing.get("id") or thing.get("shape") or thing.get("type")
        prim = self.use("thing", name, where)
        if prim:
            # 'shape' is both the dialect-B name key and a thing param.
            self.check_params(prim, thing, where,
                              extra_allowed={"name", "id", "type", "motion"})
        if thing.get("motion"):
            self.motion(thing["motion"], where)

    def component(self, comp: dict, where: str):
        name = comp.get("name") or comp.get("type") or comp.get("id")
        prim = self.use("component", name, where)
        if prim:
            flat = {k: v for k, v in comp.items()
                    if k not in ("name", "type", "id", "children", "params", "motion")}
            params = comp.get("params") or {}
            if not isinstance(params, dict):
                self.report.unknown.append(f"{where}: component params not an object")
                params = {}
            # theme/state/label may sit flat (dialect A) or in params.
            # Dialect B writes chat-bubble copy as flat `text` (= registry
            # param `words`); accept it as an alias, not an unknown param.
            alias = {"text"} if name == "chat-bubble" else set()
            self.check_params(prim, {**flat, **params}, where,
                              extra_allowed={"theme", "state", "label"} | alias)
            # Nested layout preset reference inside chat-bubble params.
            for key in ("layoutPreset", "preset"):
                val = params.get(key) or flat.get(key)
                if val:
                    self.use("layout-preset", val, where)
        if comp.get("motion"):
            self.motion(comp["motion"], where)
        for i, child in enumerate(comp.get("children") or []):
            if not isinstance(child, dict):
                self.report.unknown.append(f"{where}.children[{i}]: not an object")
            elif child.get("name") or child.get("type"):
                # Container children: component if that name is a component,
                # else thing (e.g. label-card exists as both; component wins
                # only when it carries params/children/theme).
                cname = child.get("name") or child.get("type")
                if ("component", cname) in self.by_cat_name and (
                        "params" in child or "children" in child or "theme" in child
                        or ("thing", cname) not in self.by_cat_name):
                    self.component(child, f"{where}.children[{i}]")
                else:
                    self.thing(child, f"{where}.children[{i}]")
            else:
                self.thing(child, f"{where}.children[{i}]")

    def motion(self, motion, where: str):
        for name in [motion] if isinstance(motion, str) else (motion or []):
            self.use("motion", name, where)

    def stage(self, stage: dict, where: str):
        if stage.get("surface"):
            self.use("stage-surface", stage["surface"], where)
        if stage.get("location"):
            self.use("stage-location", stage["location"], where)
        time = stage.get("time") or stage.get("timeOfDay")
        if time:
            self.use("stage-time", time, where)
        bg = stage.get("background")
        if bg:
            # Cue enum mixes code places + a few binary places; a name may
            # exist in both (warung/ruang-kerja/...). Prefer code, else binary.
            if ("background-code", bg) in self.by_cat_name:
                self.use("background-code", bg, where)
            elif ("background-binary", bg) in self.by_cat_name:
                self.use("background-binary", bg, where)
            else:
                self.use("background-code", bg, where)  # records UNKNOWN + list

    def caption(self, caption: dict, where: str):
        mode = caption.get("mode", "top")
        prim = self.use("caption", mode, where)
        if prim:
            self.check_params(prim, caption, where, extra_allowed={"mode"})
            max_words = caption.get("maxWords", (prim.get("extra") or {}).get("maxWords", 5))
            if isinstance(max_words, int) and max_words > 5:
                self.report.unknown.append(
                    f"{where}: caption maxWords={max_words} exceeds spec maximum 5")
            text = caption.get("text")
            if isinstance(text, str) and len(text.split()) > 5:
                self.report.warnings.append(
                    f"{where}: caption text has {len(text.split())} words; "
                    "at most 5 may be visible at once (chunking is renderer's job)")

    def beat(self, beat: dict, idx: int):
        where = f"beat {beat.get('id') or idx}"
        if isinstance(beat.get("actor"), dict):
            self.actor(beat["actor"], where)
        for actor in beat.get("actors") or []:
            self.actor(actor, where)
        for thing in beat.get("things") or []:
            self.thing(thing, where)
        for comp in beat.get("components") or []:
            self.component(comp, where)
        if isinstance(beat.get("stage"), dict):
            self.stage(beat["stage"], where)
        if isinstance(beat.get("caption"), dict):
            self.caption(beat["caption"], where)
        if beat.get("layoutPreset"):
            self.use("layout-preset", beat["layoutPreset"], where)
        if beat.get("motion"):
            self.motion(beat["motion"], where)
        if beat.get("transition"):
            self.use("transition", beat["transition"], where)
        sfx = beat.get("sfx")
        for name in [sfx] if isinstance(sfx, str) else (sfx or []):
            self.use("sfx", name, where)
        raw = beat.get("rawLayer")
        if isinstance(raw, dict) and raw.get("kind"):
            self.use("raw-layer", raw["kind"], where)
        elif isinstance(raw, str):
            self.use("raw-layer", raw, where)
        if beat.get("background"):
            self.stage({"background": beat["background"]}, where)

    def cue(self, cue: dict) -> Report:
        self.check_enum("format", cue.get("format"),
                        self.spec["cueEnums"].get("format", []), "cue")
        self.check_enum("mode", cue.get("mode"),
                        self.spec["cueEnums"].get("mode", []), "cue")
        if isinstance(cue.get("stage"), dict):
            self.stage(cue["stage"], "cue")
        beats = cue.get("beats")
        if not isinstance(beats, list) or not beats:
            self.report.unknown.append("cue: 'beats' missing or empty")
            return self.report
        for i, beat in enumerate(beats):
            if isinstance(beat, dict):
                self.beat(beat, i)
            else:
                self.report.unknown.append(f"beat {i}: not an object")
        return self.report


def default_spec_path() -> Path:
    here = Path(__file__).resolve()
    for cand in (here.parent.parent / "primitives.spec.json",
                 here.parent / "primitives.spec.json",
                 Path.cwd() / "primitives.spec.json"):
        if cand.is_file():
            return cand
    return here.parent.parent / "primitives.spec.json"


def normalize_target(value: str | None) -> str | None:
    if not value:
        return None
    v = value.strip().lower()
    if v in ("blood", "bloodshot"):
        return "bloodshot"
    if v == "remotion":
        return "remotion"
    return None  # e.g. "shared" = renderer not yet selected


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("cue", type=Path)
    ap.add_argument("--target", choices=["remotion", "bloodshot", "blood"],
                    help="renderer to validate for (default: cue.renderer, else remotion)")
    ap.add_argument("--spec", type=Path, default=None)
    ap.add_argument("--json", action="store_true", help="machine-readable report")
    args = ap.parse_args(argv)

    spec_path = args.spec or default_spec_path()
    try:
        spec = json.loads(spec_path.read_text())
        cue = json.loads(args.cue.read_text())
    except (OSError, json.JSONDecodeError) as e:
        print(f"error: {e}", file=sys.stderr)
        return 2
    if not isinstance(cue, dict):
        print("error: cue JSON is not an object", file=sys.stderr)
        return 2

    target = normalize_target(args.target) or normalize_target(cue.get("renderer")) or "remotion"
    report = Validator(spec, target).cue(cue)
    if args.json:
        print(json.dumps(report.as_dict(str(args.cue)), indent=2, sort_keys=True))
    else:
        print(report.render_text(str(args.cue)))
    return 0 if report.ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
