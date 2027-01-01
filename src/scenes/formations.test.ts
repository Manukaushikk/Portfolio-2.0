import { describe, expect, it } from "vitest";
import { disciplineIds, disciplineLinks, disciplines, linkedDisciplines } from "@/features/skills/data";
import { PART_COUNT, formations, latticeRoles, stageIds } from "./formations";

describe("formations", () => {
  it.each(stageIds)("%s uses every part of the kit, once, with usable geometry", (id) => {
    const { parts } = formations[id];
    expect(parts).toHaveLength(PART_COUNT);
    for (const { position, rotation, scale } of parts) {
      expect([...position.toArray(), ...rotation.toArray(), ...scale.toArray()].every(Number.isFinite)).toBe(true);
      expect(Math.min(...scale.toArray())).toBeGreaterThan(0);
      expect(rotation.length()).toBeCloseTo(1);
      expect(position.length()).toBeLessThan(3);
    }
  });

  it("gives every discipline a tower of the same size, because no skill is ranked", () => {
    const counts = disciplineIds.map((id) => latticeRoles.filter(({ disciplines: owners }) => owners.length === 1 && owners[0] === id).length);
    expect(new Set(counts).size).toBe(1);
    expect(latticeRoles).toHaveLength(PART_COUNT);
  });
});

describe("disciplines", () => {
  it("connects every discipline, in both directions", () => {
    expect(disciplines.map(({ id }) => id)).toEqual([...disciplineIds]);
    for (const [from, to] of disciplineLinks) {
      expect(linkedDisciplines(from).map(({ id }) => id)).toContain(to);
      expect(linkedDisciplines(to).map(({ id }) => id)).toContain(from);
    }
    expect(disciplineIds.every((id) => linkedDisciplines(id).length > 0)).toBe(true);
  });
});
