import { createContext, useContext, type RefObject } from "react";
import type { DisciplineId } from "@/features/skills/data";
import type { StageId } from "./formations";

/**
 * Links the page and the 3D layer. Stages and the chosen discipline are refs because the render loop
 * reads them every frame and nothing in React needs to re-render when they change.
 */
export interface SceneLink {
  stages: RefObject<Map<StageId, HTMLElement>>;
  discipline: RefObject<DisciplineId>;
  /** True once the live structure has drawn its first frame and the still images can step back. */
  isLive: boolean;
  setIsLive: (isLive: boolean) => void;
}

export const SceneContext = createContext<SceneLink | null>(null);

export function useScene() {
  const scene = useContext(SceneContext);
  if (!scene) throw new Error("useScene must be used within SceneProvider");
  return scene;
}
