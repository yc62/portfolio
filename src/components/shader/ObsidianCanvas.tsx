"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { BufferAttribute, BufferGeometry, ShaderMaterial, Vector2, type WebGLRenderer } from "three";
import { createFrameSampler, judge, scalesFor } from "@/lib/quality";
import { abandonWebgl } from "@/lib/use-render-tier";
import { fragmentShader, vertexShader } from "./obsidian.glsl";

/** Where the light rests before the pointer moves, in clip space. */
const RESTING_LIGHT = { x: 0.42, y: 0.38 };
const DRIFT_SPEED = 0.055;
const FOLLOW_RATE = 1.8;

function createMaterial() {
  return new ShaderMaterial({
    vertexShader,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uResolution: { value: new Vector2(1, 1) },
      uLight: { value: new Vector2() },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uShade: { value: 0 },
    },
  });
}

/** One oversized triangle covers the screen without the diagonal seam of a quad. */
function createScreenTriangle() {
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
  );
  return geometry;
}

/** Draws only while a section marked data-stage is on screen; those are the ones the glass shows through. */
function usePauseWhenCovered() {
  const setFrameloop = useThree((state) => state.setFrameloop);
  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setFrameloop(onScreen.size > 0 ? "always" : "never");
    });
    document.querySelectorAll("[data-stage]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setFrameloop]);
}

function Surface() {
  usePauseWhenCovered();
  const gl = useThree((state) => state.gl);
  const setDpr = useThree((state) => state.setDpr);
  const material = useRef<ShaderMaterial>(null);
  const [ownMaterial] = useState(createMaterial);
  const [geometry] = useState(createScreenTriangle);
  const pointer = useRef({ ...RESTING_LIGHT });
  const drawn = useRef(false);
  const sample = useMemo(() => createFrameSampler(), []);
  const scales = useMemo(() => scalesFor(window.devicePixelRatio), []);
  const scaleIndex = useRef(0);

  useEffect(
    () => () => {
      ownMaterial.dispose();
      geometry.dispose();
    },
    [ownMaterial, geometry],
  );

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", abandonWebgl);
    return () => canvas.removeEventListener("webglcontextlost", abandonWebgl);
  }, [gl]);

  useFrame((state, delta) => {
    const uniforms = material.current?.uniforms;
    if (!uniforms) return;

    const step = Math.min(delta, 0.05);
    const aspect = window.innerWidth / window.innerHeight;
    const light: Vector2 = uniforms.uLight.value;
    const follow = drawn.current ? 1 - Math.exp(-FOLLOW_RATE * step) : 1;
    light.x += (pointer.current.x * aspect - light.x) * follow;
    light.y += (pointer.current.y - light.y) * follow;

    state.gl.getDrawingBufferSize(uniforms.uResolution.value);
    uniforms.uTime.value += step * DRIFT_SPEED;
    const screens = window.scrollY / window.innerHeight;
    const screensLeft = document.documentElement.scrollHeight / window.innerHeight - 1 - screens;
    uniforms.uScroll.value = screens;
    // The glass opens and closes the page, so it brightens at both ends.
    uniforms.uShade.value = Math.max(0, Math.min(screens, screensLeft));

    if (!drawn.current) {
      drawn.current = true;
      state.gl.domElement.setAttribute("data-ready", "");
    }

    const average = sample(delta * 1000);
    if (average === null) return;
    const verdict = judge(average, scaleIndex.current === scales.length - 1);
    if (verdict === "lower") {
      scaleIndex.current += 1;
      setDpr(scales[scaleIndex.current]);
    } else if (verdict === "abandon") {
      abandonWebgl();
    }
  });

  return (
    <mesh geometry={geometry} frustumCulled={false}>
      <primitive ref={material} object={ownMaterial} attach="material" />
    </mesh>
  );
}

function watchForShaderErrors({ gl }: { gl: WebGLRenderer }) {
  gl.debug.onShaderError = abandonWebgl;
}

/**
 * Holds no state on purpose. Re-rendering Canvas reconfigures the renderer, which
 * drops frames and resets the render scale, so Surface changes both through the store.
 */
export default function ObsidianCanvas() {
  return (
    <Canvas
      className="!absolute inset-0 [&_canvas]:opacity-0 [&_canvas]:transition-opacity [&_canvas]:duration-1000 [&_canvas[data-ready]]:opacity-100"
      dpr={Math.min(window.devicePixelRatio, 1.5)}
      gl={{ antialias: false, alpha: false, depth: false, stencil: false }}
      onCreated={watchForShaderErrors}
      flat
      linear
    >
      <Surface />
    </Canvas>
  );
}
