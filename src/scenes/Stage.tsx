import { useCallback } from "react";
import { useThemePreference } from "@/hooks/useThemePreference";
import { cn } from "@/lib/utils";
import type { StageId } from "./formations";
import { useScene } from "./sceneContext";

/** Renders of each structure, one per theme: "top-light", "top-dark" and so on. */
const stillFiles = import.meta.glob<string>("../assets/stills/*.webp", { eager: true, import: "default" });
const stillFor = (name: string) => stillFiles[`../assets/stills/${name}.webp`];

/**
 * Space on the page where a structure stands. It shows a still until the live version takes over,
 * and keeps the still when motion is reduced or WebGL is unavailable.
 */
export function Stage({ id, className }: { id: StageId; className?: string }) {
  const { stages, isLive } = useScene();
  const { theme } = useThemePreference();
  const register = useCallback((element: HTMLDivElement) => {
    const registry = stages.current;
    registry.set(id, element);
    return () => void registry.delete(id);
  }, [id, stages]);

  const isHero = id === "top";
  // The hero still fades into the live scene. The others are only worth downloading when there is no live scene.
  const showsStill = isHero || !isLive;
  return (
    <div ref={register} className={cn("stage", className)} data-stage={id} data-live={isLive} aria-hidden="true">
      {showsStill && <img src={stillFor(`${id}-${theme}`)} alt="" loading={isHero ? "eager" : "lazy"} fetchPriority={isHero ? "high" : "auto"} decoding="async" />}
    </div>
  );
}
