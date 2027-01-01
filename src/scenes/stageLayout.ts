import { MathUtils } from "three";

/** The part of a DOMRect the layout needs. */
export interface StageRect {
  top: number;
  bottom: number;
  left: number;
  width: number;
  height: number;
}

export interface StagePlacement {
  /** Index of the formation being left, and how far the next one has been assembled. */
  index: number;
  progress: number;
  centerX: number;
  centerY: number;
  size: number;
  isVisible: boolean;
}

const centerOf = (rect: StageRect) => ({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, size: Math.min(rect.width, rect.height) });

/**
 * Turns the on-screen position of each reserved space into where the structure stands and what it is
 * becoming. Spaces close enough to share the screen hand the structure over in full view. Spaces
 * further apart swap while both are out of sight, so parts never fly across the text in between.
 */
export function placeStructure(rects: readonly StageRect[], viewportHeight: number): StagePlacement {
  let index = 0;
  let progress = 0;
  let travels = false;

  for (let next = 1; next < rects.length; next += 1) {
    const gap = rects[next].top - rects[next - 1].bottom;
    const canTravel = gap < viewportHeight * 0.45;
    const wait = canTravel ? 0 : Math.max(0, viewportHeight - gap);
    const entered = viewportHeight - rects[next].top - wait;
    if (entered <= 0) break;
    const distance = Math.min(rects[next].height, viewportHeight) * 0.85;
    progress = MathUtils.clamp(entered / distance, 0, 1);
    index = next - 1;
    travels = canTravel;
    if (progress < 1) break;
  }

  const from = centerOf(rects[index]);
  const to = centerOf(rects[Math.min(index + 1, rects.length - 1)]);
  const mix = progress === 0 ? 0 : travels ? MathUtils.smootherstep(progress, 0, 1) : 1;
  const centerY = MathUtils.lerp(from.y, to.y, mix);
  const size = MathUtils.lerp(from.size, to.size, mix);
  return {
    index,
    progress,
    centerX: MathUtils.lerp(from.x, to.x, mix),
    centerY,
    size,
    isVisible: centerY > -size && centerY < viewportHeight + size,
  };
}
