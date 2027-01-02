/* eslint-disable react/no-unknown-property -- React Three Fiber maps these props to Three.js. */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { ThemeMode } from "@/app/themeContext";
import { disciplineIds } from "@/features/skills/data";
import { PART_COUNT, Tone, formations, latticeRoles, stageIds } from "./formations";
import { readPalette, surfaces } from "./palette";
import { useScene } from "./sceneContext";
import { placeStructure, type StagePlacement } from "./stageLayout";

const { clamp, damp, lerp, smootherstep } = THREE.MathUtils;
const LATTICE = stageIds.indexOf("skills");
/** Share of a transition spent waiting for earlier parts, so the structure reassembles as a wave. */
const STAGGER = 0.45;
const KINETIC_AXIS = new THREE.Vector3(1, 0, 0);

interface StructureProps {
  theme: ThemeMode;
  castShadows: boolean;
  /** Called when the browser takes the graphics context away, for example after the computer sleeps. */
  onLost: () => void;
}

/** The kit of parts: one instanced mesh that stands in whichever reserved space is on screen. */
export function Structure({ theme, castShadows, onLost }: StructureProps) {
  const { stages, discipline, setIsLive } = useScene();
  const { camera, gl, size, invalidate } = useThree();
  const rig = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const floor = useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.ShadowMaterial>>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.DirectionalLight>(null);
  const ambient = useRef<THREE.AmbientLight>(null);

  /** Lights travel with the structure, so they need a target that does too. */
  const [lightTarget] = useState(() => new THREE.Object3D());

  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 2, 0.045), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  /** Everything the loop changes lives here, outside React, so no frame allocates or re-renders. */
  const live = useMemo(() => ({
    hasDrawn: false,
    blend: 0,
    palette: readPalette(),
    target: readPalette(),
    surface: { ...surfaces[theme] },
    pointer: new THREE.Vector2(),
    smoothPointer: new THREE.Vector2(),
    /** 0 until a mouse moves, so the structure rests level on touch screens. */
    hasPointer: 0,
    pointerPull: 0,
    highlight: new Map(disciplineIds.map((id) => [id, 0])),
    position: new THREE.Vector3(),
    scale: new THREE.Vector3(),
    rotation: new THREE.Quaternion(),
    wave: new THREE.Quaternion(),
    matrix: new THREE.Matrix4(),
    color: new THREE.Color(),
    nextColor: new THREE.Color(),
  // The theme only seeds the first frame; later changes ease in through the effect below.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), []);

  useLayoutEffect(() => {
    live.target = readPalette();
    invalidate();
  }, [theme, live, invalidate]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      live.pointer.set(event.clientX, event.clientY);
      live.hasPointer = 1;
    };
    const wake = () => invalidate();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", wake);
    };
  }, [live, invalidate]);

  useEffect(() => () => setIsLive(false), [setIsLive]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onLost);
    // Fiber drops the context itself after unmounting, which must not count as a loss.
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [gl, onLost]);

  useFrame(({ clock }, rawDelta) => {
    const group = rig.current;
    const parts = mesh.current;
    if (!group || !parts || !body.current || !floor.current || !key.current || !fill.current || !rim.current || !ambient.current) return;
    const delta = Math.min(rawDelta, 1 / 20);

    const rects = stageIds.flatMap((id) => stages.current.get(id)?.getBoundingClientRect() ?? []);
    if (rects.length !== stageIds.length) return;
    const place = placeStructure(rects, size.height);

    group.visible = place.isVisible;
    if (!place.isVisible) {
      live.blend = place.index + place.progress;
      return;
    }

    updateLighting(delta);
    updatePlacement(group, place, delta);
    updateParts(parts, clock.elapsedTime, delta);

    if (!live.hasDrawn) {
      live.hasDrawn = true;
      setIsLive(true);
    }
    invalidate();
  });

  function updateLighting(delta: number) {
    const ease = 1 - Math.exp(-5 * delta);
    for (const name of Object.keys(live.palette) as (keyof typeof live.palette)[]) live.palette[name].lerp(live.target[name], ease);
    for (const name of Object.keys(live.surface) as (keyof typeof live.surface)[]) {
      live.surface[name] = lerp(live.surface[name], surfaces[theme][name], ease);
    }
    const { palette, surface } = live;
    key.current!.color.copy(palette.key);
    key.current!.intensity = surface.key;
    fill.current!.color.copy(palette.fill);
    fill.current!.intensity = surface.fill;
    rim.current!.color.copy(palette.rim);
    rim.current!.intensity = surface.rim;
    ambient.current!.intensity = surface.ambient;
    const material = mesh.current!.material as THREE.MeshStandardMaterial;
    material.roughness = surface.roughness;
    material.metalness = surface.metalness;
    material.envMapIntensity = surface.environment;
    floor.current!.material.color.copy(palette.shadow);
  }

  /** Converts the reserved space from pixels to world units and stands the structure in it. */
  function updatePlacement(group: THREE.Group, place: StagePlacement, delta: number) {
    const view = camera as THREE.PerspectiveCamera;
    const unitsPerPixel = (2 * Math.tan(THREE.MathUtils.degToRad(view.fov / 2)) * view.position.z) / size.height;
    const target = place.index + place.progress;
    live.blend = live.hasDrawn ? damp(live.blend, target, 7, delta) : target;

    const index = Math.min(Math.floor(live.blend), stageIds.length - 2);
    const mix = smootherstep(live.blend - index, 0, 1);
    const from = formations[stageIds[index]];
    const to = formations[stageIds[index + 1]];

    group.position.set((place.centerX - size.width / 2) * unitsPerPixel, (size.height / 2 - place.centerY) * unitsPerPixel, 0);
    group.scale.setScalar((place.size / 2) * unitsPerPixel * lerp(from.fit, to.fit, mix));

    // The shadow map covers the structure and nothing more, which keeps its edges fine at any size.
    const reach = group.scale.x * 2.1;
    const shadowCamera = key.current!.shadow.camera;
    if (Math.abs(shadowCamera.right - reach) > 0.01) {
      Object.assign(shadowCamera, { left: -reach, right: reach, top: reach, bottom: -reach });
      shadowCamera.updateProjectionMatrix();
    }

    const half = place.size / 2;
    live.pointerPull = damp(live.pointerPull, live.hasPointer, 3, delta);
    live.smoothPointer.x = damp(live.smoothPointer.x, clamp((live.pointer.x - place.centerX) / half, -2.5, 2.5), 4, delta);
    live.smoothPointer.y = damp(live.smoothPointer.y, clamp((place.centerY - live.pointer.y) / half, -2.5, 2.5), 4, delta);

    body.current!.rotation.x = lerp(from.tilt, to.tilt, mix) - live.smoothPointer.y * 0.06 * live.pointerPull;
    body.current!.rotation.y = lerp(from.yaw, to.yaw, mix) + live.smoothPointer.x * 0.14 * live.pointerPull;
    floor.current!.position.y = lerp(from.floor.y, to.floor.y, mix);
    floor.current!.material.opacity = castShadows ? lerp(from.floor.opacity, to.floor.opacity, mix) * live.surface.shadow : 0;
  }

  function updateParts(parts: THREE.InstancedMesh, time: number, delta: number) {
    const index = Math.min(Math.floor(live.blend), stageIds.length - 2);
    const fraction = live.blend - index;
    const from = formations[stageIds[index]];
    const to = formations[stageIds[index + 1]];
    const tones = { [Tone.Base]: live.palette.base, [Tone.Accent]: live.palette.accent, [Tone.Warm]: live.palette.warm };
    const latticeWeight = clamp(1 - Math.abs(live.blend - LATTICE), 0, 1);
    for (const id of disciplineIds) {
      live.highlight.set(id, damp(live.highlight.get(id) ?? 0, id === discipline.current ? 1 : 0, 6, delta));
    }

    for (let i = 0; i < PART_COUNT; i += 1) {
      const a = from.parts[i];
      const b = to.parts[i];
      const delay = ((i * 61) % PART_COUNT) / PART_COUNT;
      const local = smootherstep(fraction * (1 + STAGGER) - delay * STAGGER, 0, 1);
      const lift = Math.sin(local * Math.PI);

      const phase = lerp(a.phase, b.phase, local);
      const wave = Math.sin(time * 0.55 + phase);
      live.position.lerpVectors(a.position, b.position, local);
      live.position.y += wave * lerp(from.drift, to.drift, local);
      live.position.multiplyScalar(1 + lift * 0.22);
      live.rotation.slerpQuaternions(a.rotation, b.rotation, local);
      live.scale.lerpVectors(a.scale, b.scale, local);

      // Parts near the pointer open, like the fins of a responsive facade.
      const dx = live.position.x - live.smoothPointer.x;
      const dy = live.position.y - live.smoothPointer.y;
      const near = Math.exp(-(dx * dx + dy * dy) * 5) * live.pointerPull;
      const turn = lerp(from.turn, to.turn, local);
      if (turn > 0) {
        live.rotation.multiply(live.wave.setFromAxisAngle(KINETIC_AXIS, wave * turn + near * turn * 4));
      }
      live.position.z += near * 0.05;

      live.color.copy(tones[a.tone]).lerp(live.nextColor.copy(tones[b.tone]), local);
      if (latticeWeight > 0) highlightLattice(i, latticeWeight);

      parts.setMatrixAt(i, live.matrix.compose(live.position, live.rotation, live.scale));
      parts.setColorAt(i, live.color);
    }
    parts.instanceMatrix.needsUpdate = true;
    if (parts.instanceColor) parts.instanceColor.needsUpdate = true;
  }

  /** The chosen discipline's tower opens its floors, and its bridges thicken. */
  function highlightLattice(i: number, weight: number) {
    const role = latticeRoles[i];
    if (role.disciplines.length === 0) return;
    const strongest = Math.max(...role.disciplines.map((id) => live.highlight.get(id) ?? 0)) * weight;
    if (role.disciplines.length === 1) {
      live.position.y += strongest * (0.06 + role.level * 0.26);
      live.color.lerp(live.palette.accent, strongest);
    } else {
      const thickness = 1 + strongest * 1.1;
      live.scale.x *= thickness;
      live.scale.z *= thickness;
      live.color.lerp(live.palette.base, (1 - strongest) * 0.7 * weight);
    }
  }

  return (
    <group ref={rig}>
      <primitive object={lightTarget} />
      <ambientLight ref={ambient} />
      <directionalLight
        ref={key}
        target={lightTarget}
        position={[-2.6, 4.2, 3.4]}
        castShadow={castShadows}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0008}
        shadow-normalBias={0.02}
        shadow-radius={4}
      >
        <orthographicCamera attach="shadow-camera" args={[-3, 3, 3, -3, 0.1, 30]} />
      </directionalLight>
      <directionalLight ref={fill} target={lightTarget} position={[3, 0.5, 2.5]} />
      <directionalLight ref={rim} target={lightTarget} position={[2, 2.4, -3.5]} />
      <group ref={body}>
        <instancedMesh ref={mesh} args={[geometry, undefined, PART_COUNT]} castShadow={castShadows} receiveShadow={castShadows} frustumCulled={false}>
          <meshStandardMaterial />
        </instancedMesh>
        <mesh ref={floor} rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[9, 9]} />
          <shadowMaterial transparent depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
