import { describe, expect, it } from "vitest";
import { placeStructure, type StageRect } from "./stageLayout";

const VIEWPORT = 900;
const stage = (top: number, left = 0): StageRect => ({ top, bottom: top + 400, left, width: 400, height: 400 });
const scrolled = (rects: StageRect[], by: number) => rects.map((rect) => ({ ...rect, top: rect.top - by, bottom: rect.bottom - by }));

describe("placeStructure", () => {
  it("stands in the first stage before any scrolling", () => {
    expect(placeStructure([stage(100), stage(1400)], VIEWPORT)).toMatchObject({ index: 0, progress: 0, centerX: 200, centerY: 300, isVisible: true });
  });

  it("travels between stages that share the screen", () => {
    const place = placeStructure(scrolled([stage(200, 0), stage(800, 600)], 100), VIEWPORT);
    expect(place.progress).toBeGreaterThan(0);
    expect(place.progress).toBeLessThan(1);
    expect(place.centerX).toBeGreaterThan(200);
    expect(place.centerX).toBeLessThan(800);
  });

  it("never crosses the text between distant stages", () => {
    const rects = [stage(200, 0), stage(1500, 600)];
    for (let scroll = 0; scroll <= 1500; scroll += 10) {
      const moved = scrolled(rects, scroll);
      const { centerX, centerY } = placeStructure(moved, VIEWPORT);
      const isDocked = moved.some((rect) => centerX === rect.left + 200 && centerY === rect.top + 200);
      expect(isDocked, `floating at scroll ${scroll}`).toBe(true);
    }
  });

  it("finishes in the last stage and reports when nothing is on screen", () => {
    const rects = [stage(100), stage(1400), stage(3000)];
    expect(placeStructure(scrolled(rects, 2900), VIEWPORT)).toMatchObject({ index: 1, progress: 1, centerY: 300 });
    expect(placeStructure(scrolled(rects, 9000), VIEWPORT).isVisible).toBe(false);
  });
});
