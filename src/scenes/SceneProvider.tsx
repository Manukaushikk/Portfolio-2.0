import { useMemo, useRef, useState, type ReactNode } from "react";
import { disciplines, type DisciplineId } from "@/features/skills/data";
import type { StageId } from "./formations";
import { SceneContext } from "./sceneContext";

export function SceneProvider({ children }: { children: ReactNode }) {
  const stages = useRef(new Map<StageId, HTMLElement>());
  const discipline = useRef<DisciplineId>(disciplines[0].id);
  const [isLive, setIsLive] = useState(false);
  const scene = useMemo(() => ({ stages, discipline, isLive, setIsLive }), [isLive]);
  return <SceneContext.Provider value={scene}>{children}</SceneContext.Provider>;
}
