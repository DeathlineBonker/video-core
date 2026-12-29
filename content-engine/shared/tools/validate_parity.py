#!/usr/bin/env python3
"""Parity validator: can this cue render on the selected renderer?

Checks a cue JSON against primitives.spec.json (the shared source of truth)
for one target renderer. Rejects, with a clear grouped list:
  UNKNOWN          primitive / enum value / param not in the spec
  NOT-IMPLEMENTED  primitive known but status not in available|parity|parity-partial on target
  SAFE-ZONE        focus element (safeZoneRole focus: caption/chat-bubble,
                   main illustration, key text, data, logo, face) whose
                   rect is known from x/y/width/height (or w/h) leaves the
                   safe zone (portrait L-shape x70..1025 y250..1110 /
                   x70..887 y1110..1500; landscape title-safe
                   x96..1824 y54..1026). Supporting elements (decorative,
                   background, props/things, transition, bottom bar, actor
                   body) may extend into the red zone and are allowed
                   outside. Defaults: chat-bubble/caption focus (locked),
                   label-card focus unless role supporting, things
                   supporting unless role focus, actor supporting unless
                   role focus (face always focus). Cue field: safeZoneRole
                   (alias: role). No double padding: the safe zone already
                   includes the gap/red zone, so a focus rect exactly at
                   the safe-zone edge (edge-touching) passes.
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
PLACEMENT = {"x", "y", "width", "height", "w", "h", "scale", "position",
             "rotation", "opacity", "zIndex", "anchor", "side",
             "safeZoneRole", "role"}
SAFE_ZONE_ROLES = ("focus", "supporting")
# Default role per element kind when the cue sets no safeZoneRole/role.
# Mirrors registry safeZone.roles.defaults + spec primitive safeZoneRole.
ROLE_DEFAULTS = {"caption": "focus", "chat-bubble": "focus",
                 "label-card": "focus", "component": "focus",
                 "arrow": "supporting", "thing": "supporting",
                 "actor": "supporting", "background": "supporting",
                 "stage": "supporting", "transition": "supporting",
                 "bottom-bar": "supporting", "rawLayer": "focus"}
ROLE_LOCKED_FOCUS = {"caption", "chat-bubble"}
CANVAS = {"portrait": (1080, 1920), "landscape": (1920, 1080)}


class Report:
    def __init__(self, target: str):
        self.target = target
        self.unknown: list[str] = []
        self.not_implemented: list[str] = []
        self.safe_zone: list[str] = []
        self.warnings: list[str] = []
        self.used: dict[str, list[str]] = {}  # primitive id -> beat locations

    @property
    def ok(self) -> bool:
        return not self.unknown and not self.not_implemented and not self.safe_zone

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
        if self.safe_zone:
            lines.append(f"SAFE-ZONE ({len(self.safe_zone)}) — focus element "
                         "outside the safe zone:")
            lines += [f"  - {u}" for u in self.safe_zone]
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
                "safeZone": self.safe_zone,
                "notImplemented": self.not_implemented,
                "warnings": self.warnings}


class Validator:
    def __init__(self, spec: dict, target: str):
        self.spec = spec
        self.target = target
        self.report = Report(target)
        self.by_id = {p["id"]: p for p in spec["primitives"]}
        self.by_cat_name = {(p["category"], p["name"]): p for p in spec["primitives"]}
        self.format = "portrait"
        self.canvas = CANVAS["portrait"]
        self.current_beat = {}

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

    # -- safe-zone roles ------------------------------------------------------
    def role_of(self, obj: dict, kind: str, where: str,
                params: dict | None = None) -> str:
        """Resolve safeZoneRole (alias role) against the kind default."""
        raw = obj.get("safeZoneRole", obj.get("role"))
        if raw is None and params:
            raw = params.get("safeZoneRole", params.get("role"))
        if raw is not None and raw not in SAFE_ZONE_ROLES:
            self.report.unknown.append(
                f"{where}: safeZoneRole={raw!r} not in enum [focus, supporting]")
            raw = None
        role = raw or ROLE_DEFAULTS.get(kind, "supporting")
        if kind in ROLE_LOCKED_FOCUS and role != "focus":
            self.report.safe_zone.append(
                f"{where}: {kind} is locked safeZoneRole focus "
                "(caption/bubble must stay inside); role supporting rejected")
            role = "focus"
        return role

    def safe_rects(self) -> list[tuple[float, float, float, float]]:
        """Safe zone as (x, y, right, bottom) rects scaled to cue canvas."""
        zone = (self.spec.get("safeZone") or {}).get(self.format) or {}
        canvas = zone.get("canvas") or CANVAS[self.format]
        sx, sy = self.canvas[0] / canvas[0], self.canvas[1] / canvas[1]
        rects = zone.get("safeRects") or ([zone["safeRect"]] if zone.get("safeRect") else [])
        return [(r["x"] * sx, r["y"] * sy,
                 (r["x"] + r["width"]) * sx, (r["y"] + r["height"]) * sy)
                for r in rects]

    @staticmethod
    def _rect_of(obj: dict, params: dict | None = None):
        """(x, y, w, h) when fully known from x/y/width/height or w/h."""
        src = {**(params or {}), **obj}
        x, y = src.get("x"), src.get("y")
        w = src.get("width", src.get("w"))
        h = src.get("height", src.get("h"))
        if all(isinstance(v, (int, float)) and not isinstance(v, bool)
               for v in (x, y, w, h)):
            return float(x), float(y), float(w), float(h)
        return None

    def _inside_safe_zone(self, rect) -> bool:
        x, y, w, h = rect
        rects = self.safe_rects()
        if not rects:
            return True
        # Split by safe-rect edges (portrait L-step); every cell must be
        # contained in some safe rect.
        xs = sorted({x, x + w} | {e for r in rects for e in (r[0], r[2])
                                   if x < e < x + w})
        ys = sorted({y, y + h} | {e for r in rects for e in (r[1], r[3])
                                   if y < e < y + h})
        for x0, x1 in zip(xs, xs[1:]):
            for y0, y1 in zip(ys, ys[1:]):
                if not any(r[0] <= x0 and r[1] <= y0 and x1 <= r[2] and y1 <= r[3]
                           for r in rects):
                    return False
        return True

    def check_safe_zone(self, obj, kind, where, params=None, rect=None, offset=(0.0,0.0), offset_known=True):
        role = self.role_of(obj, kind, where, params)
        src = {**(params or {}), **obj}
        # Invalid geometry is never silently accepted, focus or supporting.
        for k in ("width","w","height","h"):
            v=src.get(k)
            if isinstance(v,(int,float)) and not isinstance(v,bool) and v<=0:
                self.report.safe_zone.append(f"{where}: {kind} {k}={v:g} invalid; width/height must be > 0")
        scale=src.get("scale",1)
        if not isinstance(scale,(int,float)) or isinstance(scale,bool) or scale<=0:
            self.report.safe_zone.append(f"{where}: {kind} scale={scale!r} invalid; scale must be a number > 0"); scale=1
        rotation=src.get("rotation",0)
        if role=="focus" and rotation not in (0,0.0,None):
            self.report.safe_zone.append(f"{where}: {kind} safeZoneRole focus rotation={rotation!r} rejected; rotated focus bounding-box check not implemented, set rotation 0")
        if role != "focus":
            return role
        if rect is None:
            rect = self._rect_of(obj, params)
            if rect is not None:
                x,y,w,h=rect; rect=(x*1,y*1,w*scale,h*scale)
        if rect is None:
            self.report.safe_zone.append(f"{where}: {kind} safeZoneRole focus rect unknown; provide x/y/width/height (or w/h) so geometry can be verified inside the {self.format} safe zone")
            return role
        if not offset_known:
            self.report.safe_zone.append(f"{where}: {kind} safeZoneRole focus nested rect cannot be verified; parent rect unknown, provide parent x/y")
            return role
        x,y,w,h=rect; x+=offset[0]; y+=offset[1]
        if w<=0 or h<=0:
            return role
        if not self._inside_safe_zone((x,y,w,h)):
            zone = " / ".join(f"x{r[0]:g}..{r[2]:g} y{r[1]:g}..{r[3]:g}" for r in self.safe_rects())
            self.report.safe_zone.append(f"{where}: {kind} safeZoneRole focus rect x{x:g}..{x+w:g} y{y:g}..{y+h:g} leaves the {self.format} safe zone ({zone}); move it inside or set safeZoneRole supporting if it is not key content")
        return role

    # -- cue pieces -----------------------------------------------------------
    def actor(self, actor: dict, where: str):
        name = actor.get("name") or actor.get("id")
        prim = self.use("character", name, where)
        if prim:
            self.check_params(prim, actor, where,
                              extra_allowed={"name", "id", "cap", "blink", "facing",
                                             "height"})
            self.check_enum("facing", actor.get("facing"),
                            self.spec["cueEnums"].get("facing", []), where)
        # Supporting by default: body/feet may enter the red zone, but the
        # face is always focus. Focus actor: whole body must stay inside.
        role = self.role_of(actor, "actor", where)
        x, y, h = actor.get("x"), actor.get("y"), actor.get("height", actor.get("h"))
        scale=actor.get("scale",1)
        if not isinstance(scale,(int,float)) or isinstance(scale,bool) or scale<=0:
            self.report.safe_zone.append(f"{where}: actor scale={scale!r} invalid; scale must be a number > 0"); scale=1
        if actor.get("rotation",0) not in (0,0.0,None):
            self.report.safe_zone.append(f"{where}: actor face safeZoneRole focus rotation={actor.get('rotation')!r} rejected; set rotation 0")
        if not all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in (x, y, h)) or h<=0:
            self.report.safe_zone.append(f"{where}: actor x/y/height missing or invalid (x={x!r} y={y!r} height={h!r}); face geometry cannot be verified")
        elif True:
            h=h*scale
            if role == "focus":
                self.check_safe_zone(actor, "actor", where,
                                     rect=(float(x), float(y), 0.6 * h, float(h)))
            else:
                face = (x + 0.12 * h, float(y), 0.36 * h, 0.30 * h)
                if not self._inside_safe_zone(face):
                    self.report.safe_zone.append(
                        f"{where}: actor face (always safeZoneRole focus) at "
                        f"x{face[0]:g}..{face[0] + face[2]:g} "
                        f"y{face[1]:g}..{face[1] + face[3]:g} leaves the "
                        f"{self.format} safe zone; body may extend into the "
                        "red zone, face may not")

    def thing(self, thing: dict, where: str, offset=(0.0,0.0), offset_known=True):
        name = thing.get("name") or thing.get("id") or thing.get("shape") or thing.get("type")
        prim = self.use("thing", name, where)
        if prim:
            # 'shape' is both the dialect-B name key and a thing param.
            self.check_params(prim, thing, where,
                              extra_allowed={"name", "id", "type", "motion"})
        self.check_safe_zone(thing, "thing", where, offset=offset, offset_known=offset_known)
        if thing.get("motion"):
            self.motion(thing["motion"], where)

    def component(self, comp: dict, where: str, offset=(0.0,0.0), offset_known=True):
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
        kind = name if name in ROLE_DEFAULTS else "component"
        cparams=comp.get("params") if isinstance(comp.get("params"), dict) else None
        self.check_safe_zone(comp, kind, where, params=cparams, offset=offset, offset_known=offset_known)
        crect=self._rect_of(comp,cparams)
        child_offset=(offset[0]+crect[0],offset[1]+crect[1]) if crect and offset_known else (0.0,0.0)
        child_known=bool(crect and offset_known)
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
                    self.component(child, f"{where}.children[{i}]", child_offset, child_known)
                else:
                    self.thing(child, f"{where}.children[{i}]", child_offset, child_known)
            else:
                self.thing(child, f"{where}.children[{i}]", child_offset, child_known)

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
            rect=self._rect_of(caption)
            if rect is None:
                rect=self._derived_caption_rect(caption, mode)
            self.check_safe_zone(caption, "caption", where, rect=rect)
            text = caption.get("text")
            if isinstance(text, str) and len(text.split()) > 5:
                self.report.warnings.append(
                    f"{where}: caption text has {len(text.split())} words; "
                    "at most 5 may be visible at once (chunking is renderer's job)")

    def _derived_caption_rect(self, caption, mode):
        # Renderer-derived caption: chat-bubble component in same beat wins;
        # top caption is a strip at safe-zone top edge; bubble derives from
        # actor mouth + ChatBubble standard spacing. Never skip geometry.
        for comp in self.current_beat.get("components") or []:
            if (comp.get("name") or comp.get("type"))=="chat-bubble":
                r=self._rect_of(comp, comp.get("params") if isinstance(comp.get("params"),dict) else None)
                if r: return r
        rects=self.safe_rects()
        if not rects: return None
        if mode=="top":
            x,y,right,bottom=rects[0]; return (x,y,right-x,150)
        actor=self.current_beat.get("actor") or {}
        ax,ay,ah=actor.get("x"),actor.get("y"),actor.get("height",actor.get("h"))
        if all(isinstance(v,(int,float)) and not isinstance(v,bool) for v in (ax,ay,ah)) and ah>0:
            std={"portrait":(64,48,640,150),"landscape":(72,56,760,132)}[self.format]
            tail_gap,tail_len,max_w,min_h=std
            mouth_x=ax+0.48*ah; mouth_y=ay+0.18*ah
            x=mouth_x+tail_gap+tail_len; y=max(rects[0][1],mouth_y-min_h/2)
            text=str(caption.get('text') or ''); est=min(max_w,max(240,len(text)*24+56)); right=rects[-1][2] if y>=rects[-1][1] else rects[0][2]; return (x,y,min(est,right-x),min_h)
        return None

    def beat(self, beat: dict, idx: int):
        self.current_beat=beat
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
            self.check_safe_zone(raw, "rawLayer", where)
        elif isinstance(raw, str):
            self.use("raw-layer", raw, where)
        if beat.get("background"):
            self.stage({"background": beat["background"]}, where)

    def cue(self, cue: dict) -> Report:
        if cue.get("format") in CANVAS:
            self.format = cue["format"]
        w, h = cue.get("width"), cue.get("height")
        self.canvas = (w, h) if (isinstance(w, (int, float))
                                  and isinstance(h, (int, float))
                                  and w > 0 and h > 0) else CANVAS[self.format]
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
