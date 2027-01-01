import { Euler, MathUtils, Matrix4, Quaternion, Vector3 } from "three";
import { disciplineIds, disciplineLinks, type DisciplineId } from "@/features/skills/data";

/**
 * One kit of parts, six structures.
 *
 * Every section's structure is assembled from the same PART_COUNT boxes, so moving between two
 * sections means moving parts, never swapping models. Formations are pure data in a space of
 * roughly -1 to 1; Structure.tsx animates between them.
 */
export const PART_COUNT = 168;

export const stageIds = ["top", "about", "skills", "projects", "experience", "contact"] as const;
export type StageId = (typeof stageIds)[number];

/** Which material colour a part takes. */
export const Tone = { Base: 0, Accent: 1, Warm: 2 } as const;
export type Tone = (typeof Tone)[keyof typeof Tone];

export interface Part {
  position: Vector3;
  rotation: Quaternion;
  scale: Vector3;
  tone: Tone;
  /** Offset in the idle wave, so neighbours move one after another. */
  phase: number;
}

export interface Formation {
  parts: readonly Part[];
  /** Resting angle of the whole structure, in radians. */
  tilt: number;
  yaw: number;
  /** Size relative to the space reserved for it on the page. */
  fit: number;
  /** How far parts turn and drift in the idle wave. */
  turn: number;
  drift: number;
  /** Height and strength of the ground shadow. */
  floor: { y: number; opacity: number };
}

const TAU = Math.PI * 2;
const UP = new Vector3(0, 1, 0);

const part = (position: Vector3, rotation: Quaternion, scale: Vector3, tone: Tone = Tone.Base, phase = 0): Part => ({
  position, rotation, scale, tone, phase,
});

const turned = (x: number, y: number, z: number) => new Quaternion().setFromEuler(new Euler(x, y, z));

/** A box stretched between two points. */
function beam(from: Vector3, to: Vector3, thickness: number, tone: Tone = Tone.Base, phase = 0): Part {
  const direction = to.clone().sub(from);
  const length = direction.length();
  const rotation = new Quaternion().setFromUnitVectors(UP, direction.normalize());
  return part(from.clone().add(to).multiplyScalar(0.5), rotation, new Vector3(thickness, length, thickness), tone, phase);
}

/** Hero: two rings of fins, each passing through the other. */
function interlock(): Part[] {
  const perRing = PART_COUNT / 2;
  const ring = (center: Vector3, plane: Quaternion, tone: Tone) =>
    Array.from({ length: perRing }, (_, index) => {
      const angle = (index / perRing) * TAU;
      const radial = new Vector3(Math.cos(angle), Math.sin(angle), 0);
      const tangent = new Vector3(-Math.sin(angle), Math.cos(angle), 0);
      const basis = new Matrix4().makeBasis(tangent, radial, new Vector3(0, 0, -1));
      // Three half turns around the loop: the last fin meets the first exactly.
      const rotation = new Quaternion().setFromRotationMatrix(basis).multiply(turned(angle * 1.5, 0, 0));
      const width = 0.36 + 0.1 * Math.sin(angle * 2);
      const position = radial.multiplyScalar(0.6).applyQuaternion(plane).add(center);
      const isBrace = index % 14 === 0;
      return part(position, plane.clone().multiply(rotation), new Vector3(0.016, width, 0.15), isBrace ? Tone.Warm : tone, angle);
    });
  return [
    ...ring(new Vector3(-0.3, 0.06, 0), turned(0.25, 0.2, 0), Tone.Base),
    ...ring(new Vector3(0.3, -0.06, 0), turned(Math.PI / 2 + 0.25, 0.2, 0.2), Tone.Accent),
  ];
}

/** About: three ribbons of slats that weave along one another. */
function ribbons(): Part[] {
  const perRibbon = PART_COUNT / 3;
  return Array.from({ length: PART_COUNT }, (_, index) => {
    const ribbon = Math.floor(index / perRibbon);
    const along = (index % perRibbon) / (perRibbon - 1);
    const phase = along * TAU * 0.85 + ribbon * (TAU / 3);
    const position = new Vector3(MathUtils.lerp(-1.1, 1.1, along), 0.42 * Math.sin(phase), 0.34 * Math.cos(phase));
    const length = 0.5 + 0.22 * Math.sin(along * Math.PI);
    return part(position, turned(phase * 0.9, 0.2, 0.25 * Math.cos(phase)), new Vector3(0.018, 0.045, length), [Tone.Base, Tone.Accent, Tone.Warm][ribbon], phase);
  });
}

/** Ring order around the central tower, chosen so every link joins neighbours. */
const ringOrder: readonly DisciplineId[] = ["ui", "quality", "tools", "security", "api", "state"];
const FLOORS = 12;
const COLUMNS = 4;
const CABLES = 5;

/** What each part of the lattice belongs to, so the chosen discipline can light up. */
export interface LatticeRole {
  disciplines: readonly DisciplineId[];
  /** 0 at the ground, 1 at the roof. */
  level: number;
}

const towerPosition = (id: DisciplineId) => {
  const slot = ringOrder.indexOf(id);
  if (slot < 0) return new Vector3(0, 0, 0);
  const angle = (slot / ringOrder.length) * TAU + Math.PI / 6;
  return new Vector3(Math.cos(angle) * 0.82, 0, Math.sin(angle) * 0.82);
};

/** Skills: seven towers of equal height joined by bridges. Equal, because the site ranks no skill above another. */
function lattice(): { parts: Part[]; roles: LatticeRole[] } {
  const parts: Part[] = [];
  const roles: LatticeRole[] = [];
  const add = (item: Part, disciplines: readonly DisciplineId[], level: number) => {
    parts.push(item);
    roles.push({ disciplines, level });
  };
  const height = 0.62;
  const level = (ratio: number) => MathUtils.lerp(-height / 2, height / 2, ratio);

  disciplineIds.forEach((id, tower) => {
    const base = towerPosition(id);
    for (let floor = 0; floor < FLOORS; floor += 1) {
      const ratio = floor / (FLOORS - 1);
      add(part(base.clone().setY(level(ratio)), turned(0, 0, 0), new Vector3(0.3, 0.016, 0.3), Tone.Base, tower), [id], ratio);
    }
    for (let column = 0; column < COLUMNS; column += 1) {
      const corner = new Vector3(column % 2 ? 0.11 : -0.11, 0, column < 2 ? 0.11 : -0.11).add(base);
      add(part(corner, turned(0, 0, 0), new Vector3(0.018, height, 0.018), Tone.Base, tower), [id], 0.5);
    }
  });

  disciplineLinks.forEach((link, index) => {
    const [from, to] = link.map(towerPosition);
    const inset = to.clone().sub(from).normalize().multiplyScalar(0.15);
    for (let cable = 0; cable < CABLES; cable += 1) {
      const ratio = 0.18 + cable * 0.16;
      add(beam(from.clone().add(inset).setY(level(ratio)), to.clone().sub(inset).setY(level(ratio)), 0.012, Tone.Warm, index), link, ratio);
    }
  });

  // The rest becomes the ground plan the towers stand on.
  const remaining = PART_COUNT - parts.length;
  for (let index = 0; index < remaining; index += 1) {
    const offset = MathUtils.lerp(-1.1, 1.1, Math.floor(index / 2) / (remaining / 2 - 1));
    const half = Math.sqrt(Math.max(0.05, 1.3 - offset * offset));
    const across = index % 2 === 0;
    const from = across ? new Vector3(-half, level(-0.06), offset) : new Vector3(offset, level(-0.06), -half);
    const to = across ? new Vector3(half, level(-0.06), offset) : new Vector3(offset, level(-0.06), half);
    add(beam(from, to, 0.008), [], 0);
  }
  return { parts, roles };
}

/** Projects: a corridor of portal frames, each turned a little further than the last. */
function portals(): Part[] {
  const frames = PART_COUNT / 4;
  return Array.from({ length: frames }, (_, index) => {
    const depth = index / (frames - 1);
    const half = MathUtils.lerp(0.82, 0.3, depth);
    const twist = turned(0, 0, depth * 1.35);
    const tone = index % 7 === 0 ? Tone.Warm : index % 7 === 3 ? Tone.Accent : Tone.Base;
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) =>
      new Vector3(x * half * 1.15, y * half * 0.85, 0).applyQuaternion(twist).setZ(MathUtils.lerp(0.7, -1.5, depth)));
    return corners.map((corner, side) => {
      const edge = beam(corner, corners[(side + 1) % 4], 0.03, tone, depth * 4);
      edge.scale.y += 0.03;
      return edge;
    });
  }).flat();
}

/** Experience: terraces that rise from a low first landing. */
function terraces(): Part[] {
  const rows = 12;
  const depth = PART_COUNT / rows;
  return Array.from({ length: PART_COUNT }, (_, index) => {
    const step = index % rows;
    const lane = Math.floor(index / rows);
    const isFirstLanding = step < 3;
    const curve = Math.cos(((lane - (depth - 1) / 2) / depth) * Math.PI) * 0.16;
    const height = (isFirstLanding ? 0.1 + step * 0.03 : 0.24 + (step - 3) * 0.105) + curve;
    const gap = isFirstLanding ? -0.08 : 0;
    const tone = isFirstLanding ? Tone.Warm : lane % 5 === 2 ? Tone.Accent : Tone.Base;
    return part(
      new Vector3(MathUtils.lerp(-0.92, 0.95, step / (rows - 1)) + gap, height / 2 - 0.62, MathUtils.lerp(-0.72, 0.72, lane / (depth - 1))),
      turned(0, 0, 0),
      new Vector3(0.135, height, 0.082),
      tone,
      step * 0.5 + lane * 0.2,
    );
  });
}

/** Closing: the kit laid out flat, a calm horizon. */
function horizon(): Part[] {
  const columns = 28;
  const rows = PART_COUNT / columns;
  return Array.from({ length: PART_COUNT }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const tone = (column * 5 + row * 3) % 23 === 0 ? Tone.Warm : (column + row * 4) % 9 === 0 ? Tone.Accent : Tone.Base;
    return part(
      new Vector3(MathUtils.lerp(-2.6, 2.6, column / (columns - 1)), 0, MathUtils.lerp(-0.9, 0.9, row / (rows - 1))),
      turned(0, 0, 0),
      new Vector3(0.035, 0.05, 0.27),
      tone,
      column * 0.32 + row * 0.5,
    );
  });
}

const skills = lattice();

/** One entry per part, in the same order as the skills formation. */
export const latticeRoles: readonly LatticeRole[] = skills.roles;

export const formations: Readonly<Record<StageId, Formation>> = {
  top: { parts: interlock(), tilt: 0.32, yaw: -0.5, fit: 0.88, turn: 0.16, drift: 0.012, floor: { y: -0.98, opacity: 0.22 } },
  about: { parts: ribbons(), tilt: 0.42, yaw: -0.45, fit: 0.84, turn: 0.34, drift: 0.05, floor: { y: -0.9, opacity: 0.22 } },
  skills: { parts: skills.parts, tilt: 0.62, yaw: 0.5, fit: 0.86, turn: 0, drift: 0, floor: { y: -0.36, opacity: 0.28 } },
  projects: { parts: portals(), tilt: 0.14, yaw: -0.34, fit: 0.9, turn: 0, drift: 0.02, floor: { y: -1, opacity: 0 } },
  experience: { parts: terraces(), tilt: 0.5, yaw: 0.62, fit: 0.8, turn: 0, drift: 0.018, floor: { y: -0.63, opacity: 0.22 } },
  contact: { parts: horizon(), tilt: 0.3, yaw: -0.16, fit: 1.5, turn: 0.1, drift: 0.085, floor: { y: -0.3, opacity: 0.18 } },
};
