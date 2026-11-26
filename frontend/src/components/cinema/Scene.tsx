"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";

/**
 * Scroll choreography for the ember core. `at` is page scroll progress (0..1).
 * The core glides between sides of the frame as chapters change, pulling back
 * into depth in the middle of the page and returning for the finale.
 */
const KEYS = [
  { at: 0.0, x: 2.55, y: 0.15, z: 0, s: 1.0 },
  { at: 0.12, x: -2.9, y: -0.2, z: -1.5, s: 0.85 },
  { at: 0.3, x: 2.8, y: 0.6, z: -6, s: 0.6 },
  { at: 0.55, x: 0, y: 0.2, z: -7.5, s: 0.95 },
  { at: 0.8, x: -3.1, y: -0.3, z: -2.5, s: 0.78 },
  { at: 1.0, x: 0, y: -2.2, z: -3, s: 1.05 },
];

function sample(p: number) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].at) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const raw = THREE.MathUtils.clamp((p - a.at) / (b.at - a.at), 0, 1);
  const t = raw * raw * (3 - 2 * raw);
  return {
    x: THREE.MathUtils.lerp(a.x, b.x, t),
    y: THREE.MathUtils.lerp(a.y, b.y, t),
    z: THREE.MathUtils.lerp(a.z, b.z, t),
    s: THREE.MathUtils.lerp(a.s, b.s, t),
  };
}

function radialTexture(size: number, stops: [number, string][]) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => grad.addColorStop(o, col));
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const RIM_VERT = `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const RIM_FRAG = `
uniform vec3 uColor;
uniform float uPower;
uniform float uStrength;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float f = pow(1.0 - max(dot(vNormal, vView), 0.0), uPower);
  gl_FragColor = vec4(uColor * f * uStrength, f);
}`;

const EMBER = new THREE.Color("#ff6a2b");
const TEAL = new THREE.Color("#2fb8ad");

function World({ reduced }: { reduced: boolean }) {
  const core = useRef<THREE.Group>(null!);
  const inner = useRef<THREE.Mesh>(null!);
  const shell = useRef<THREE.Mesh>(null!);
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);
  const dust = useRef<THREE.Points>(null!);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mat = useRef<any>(null);
  const rimUniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color("#ff8a4c") }, uPower: { value: 2.6 }, uStrength: { value: 1.6 } }),
    []
  );
  const mouse = useRef({ x: 0, y: 0 });
  const prog = useRef(0);
  const { size } = useThree();
  const isMobile = size.width < 768;

  const dotTex = useMemo(
    () => radialTexture(64, [[0, "rgba(255,255,255,1)"], [0.35, "rgba(255,255,255,0.55)"], [1, "rgba(255,255,255,0)"]]),
    []
  );
  const glowTex = useMemo(
    () =>
      radialTexture(256, [
        [0, "rgba(255,150,80,0.95)"],
        [0.25, "rgba(255,110,50,0.35)"],
        [0.6, "rgba(255,90,40,0.06)"],
        [1, "rgba(0,0,0,0)"],
      ]),
    []
  );

  const count = isMobile ? 700 : 1800;
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color("#f2b56b"), new THREE.Color("#ff7a3d"), new THREE.Color("#f3ece0"), new THREE.Color("#4fd1c5")];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = 10 - Math.random() * 52;
      positions[i * 3 + 2] = -18 + Math.random() * 22;
      const r = Math.random();
      const col = r < 0.45 ? palette[0] : r < 0.7 ? palette[1] : r < 0.9 ? palette[2] : palette[3];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    return { positions, colors };
  }, [count]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const target = max > 0 ? window.scrollY / max : 0;
    prog.current = reduced ? target : THREE.MathUtils.damp(prog.current, target, 3.5, dt);
    const p = prog.current;
    const t = state.clock.elapsedTime;
    const k = sample(p);

    const xs = isMobile ? 0.22 : 1;
    core.current.position.set(k.x * xs, k.y + (isMobile ? 1.1 : 0) + Math.sin(t * 0.8) * 0.08, k.z);
    core.current.scale.setScalar(k.s * (isMobile ? 0.72 : 1));

    inner.current.rotation.y += dt * 0.12;
    inner.current.rotation.x = Math.sin(t * 0.2) * 0.3;
    shell.current.rotation.y -= dt * 0.05;
    shell.current.rotation.z += dt * 0.03;
    ring1.current.rotation.z += dt * 0.16;
    ring2.current.rotation.z -= dt * 0.1;

    dust.current.position.y = p * 34;
    dust.current.rotation.y = t * 0.012;

    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, mouse.current.x * 0.7, 2.2, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, -mouse.current.y * 0.45, 2.2, dt);
    cam.lookAt(0, 0, -2);

    const shift = Math.sin(p * Math.PI) * 0.45;
    if (mat.current) mat.current.emissive.copy(EMBER).lerp(TEAL, shift);
    rimUniforms.uColor.value.copy(EMBER).lerp(TEAL, shift * 0.8);
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 3, 5]} color="#ff8a4c" intensity={70} />
      <pointLight position={[-5, -3, 3]} color="#4fd1c5" intensity={45} />
      <pointLight position={[-2, 4, -3]} color="#ffb36b" intensity={60} />
      <directionalLight position={[0, 5, 5]} intensity={0.6} color="#f3ece0" />

      <group ref={core}>
        <sprite scale={[10, 10, 1]} position={[0, 0, -1.5]}>
          <spriteMaterial map={glowTex} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.55} />
        </sprite>

        <mesh ref={inner}>
          <icosahedronGeometry args={[1.35, 48]} />
          <MeshDistortMaterial
            ref={mat}
            color="#0d0907"
            emissive="#ff6a2b"
            emissiveIntensity={0.1}
            roughness={0.16}
            metalness={0.92}
            distort={0.38}
            speed={reduced ? 0 : 1.5}
          />
        </mesh>

        {/* Fresnel rim: an eclipse-like corona around the obsidian core */}
        <mesh scale={1.12}>
          <sphereGeometry args={[1.35, 64, 64]} />
          <shaderMaterial
            vertexShader={RIM_VERT}
            fragmentShader={RIM_FRAG}
            uniforms={rimUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh ref={shell}>
          <icosahedronGeometry args={[2.05, 2]} />
          <meshBasicMaterial color="#f2b56b" wireframe transparent opacity={0.09} />
        </mesh>

        <mesh ref={ring1} rotation={[1.15, 0.25, 0]}>
          <torusGeometry args={[2.7, 0.007, 12, 220]} />
          <meshBasicMaterial color="#ff9a62" transparent opacity={0.55} />
        </mesh>
        <mesh ref={ring2} rotation={[1.4, -0.5, 0.3]}>
          <torusGeometry args={[3.35, 0.005, 12, 220]} />
          <meshBasicMaterial color="#4fd1c5" transparent opacity={0.35} />
        </mesh>
      </group>

      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          map={dotTex}
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

export function Scene({ reduced }: { reduced: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      style={{ position: "absolute", inset: 0 }}
    >
      <World reduced={reduced} />
    </Canvas>
  );
}
