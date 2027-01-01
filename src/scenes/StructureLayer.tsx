import { Suspense, lazy, useMemo } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MOTION_OK } from "@/motion/gsap";
import { useScene } from "./sceneContext";
import { useSceneStart } from "./useSceneStart";

const StructureCanvas = lazy(() => import("./StructureCanvas"));

/** Devices that would struggle, or visitors saving data, keep the still images. */
function supportsLiveStructure() {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (device.connection?.saveData || (device.deviceMemory ?? 8) < 4) return false;
  return !!document.createElement("canvas").getContext("webgl2");
}

/** The fixed 3D layer behind the page. If it cannot run, the stills in each Stage stay in place. */
export function StructureLayer() {
  const { isLive } = useScene();
  const allowsMotion = useMediaQuery(MOTION_OK);
  const isSupported = useMemo(supportsLiveStructure, []);
  const hasStarted = useSceneStart(useMediaQuery("(pointer: coarse)"));
  if (!allowsMotion || !isSupported || !hasStarted) return null;

  return (
    <div className="structure-layer" data-live={isLive} aria-hidden="true">
      <ErrorBoundary fallback={null}>
        <Suspense fallback={null}><StructureCanvas /></Suspense>
      </ErrorBoundary>
    </div>
  );
}
