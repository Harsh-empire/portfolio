"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type ShapeMode = "cube" | "blob" | "disc";
const SHAPE_SEQUENCE: ShapeMode[] = ["cube", "blob", "disc"];

function MorphingParticles({
  shapeMode,
  mouseNDC,
  isHovering,
}: {
  shapeMode: ShapeMode;
  mouseNDC: React.MutableRefObject<THREE.Vector2>;
  isHovering: React.MutableRefObject<boolean>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const { camera } = useThree();
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const hitPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const cursorWorld = useMemo(() => new THREE.Vector3(999, 999, 999), []);

  const count = 6500;

  const { cubePos, blobPos, discPos, colors } = useMemo(() => {
    const cPos = new Float32Array(count * 3);
    const bPos = new Float32Array(count * 3);
    const dPos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const perFace = Math.floor(count / 6);

    const palette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#d4d4d8"),
      new THREE.Color("#00ffcc"),
      new THREE.Color("#ff6b35"),
      new THREE.Color("#a1a1aa"),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // 1. Compact Cube surface (fits cleanly inside viewport without clipping)
      const face = Math.floor(i / perFace) % 6;
      const u = (Math.random() - 0.5) * 2.4;
      const v = (Math.random() - 0.5) * 2.4;
      const depth = 1.2 - Math.random() * 0.1;
      let cx = 0,
        cy = 0,
        cz = 0;
      if (face === 0) {
        cx = depth;
        cy = u;
        cz = v;
      } else if (face === 1) {
        cx = -depth;
        cy = u;
        cz = v;
      } else if (face === 2) {
        cx = u;
        cy = depth;
        cz = v;
      } else if (face === 3) {
        cx = u;
        cy = -depth;
        cz = v;
      } else if (face === 4) {
        cx = u;
        cy = v;
        cz = depth;
      } else {
        cx = u;
        cy = v;
        cz = -depth;
      }
      cPos[i3] = cx;
      cPos[i3 + 1] = cy;
      cPos[i3 + 2] = cz;

      // 2. Organic Neural Blob (compact perturbed sphere)
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const wave =
        1.38 +
        0.22 * Math.sin(phi * 4.0) * Math.cos(theta * 3.0) +
        0.11 * Math.cos(phi * 6.0);
      bPos[i3] = wave * Math.sin(phi) * Math.cos(theta);
      bPos[i3 + 1] = wave * Math.cos(phi);
      bPos[i3 + 2] = wave * Math.sin(phi) * Math.sin(theta);

      // 3. Orbital Disc / Torus Ring
      const angle = (i / count) * Math.PI * 2 * 18;
      const ringR = 0.5 + (i / count) * 1.45;
      const thickness = (Math.random() - 0.5) * 0.24;
      dPos[i3] = Math.cos(angle) * ringR;
      dPos[i3 + 1] = thickness + Math.sin(ringR * 4.0) * 0.1;
      dPos[i3 + 2] = Math.sin(angle) * ringR;

      const pick =
        i % 17 === 0
          ? palette[2]
          : i % 23 === 0
          ? palette[3]
          : i % 3 === 0
          ? palette[0]
          : palette[1];
      cols[i3] = pick.r;
      cols[i3 + 1] = pick.g;
      cols[i3 + 2] = pick.b;
    }

    return { cubePos: cPos, blobPos: bPos, discPos: dPos, colors: cols };
  }, []);

  const currentPositions = useMemo(() => new Float32Array(cubePos), [cubePos]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();

    pointsRef.current.rotation.y = t * 0.18 + mouseNDC.current.x * 0.2;
    pointsRef.current.rotation.x =
      (shapeMode === "disc" ? 0.55 : 0.24) + Math.sin(t * 0.35) * 0.08 - mouseNDC.current.y * 0.15;

    if (isHovering.current) {
      raycaster.setFromCamera(mouseNDC.current, camera);
      raycaster.ray.intersectPlane(hitPlane, cursorWorld);
    } else {
      cursorWorld.set(999, 999, 999);
    }

    const targetArr =
      shapeMode === "cube" ? cubePos : shapeMode === "blob" ? blobPos : discPos;

    const posAttr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    const invMatrix = new THREE.Matrix4().copy(pointsRef.current.matrixWorld).invert();
    const localCursor = cursorWorld.clone().applyMatrix4(invMatrix);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      let tx = targetArr[i3];
      let ty = targetArr[i3 + 1];
      let tz = targetArr[i3 + 2];

      const breath = Math.sin(t * 1.4 + i * 0.01) * 0.02;
      tx += breath;
      ty += breath;

      if (isHovering.current) {
        const dx = arr[i3] - localCursor.x;
        const dy = arr[i3 + 1] - localCursor.y;
        const dz = arr[i3 + 2] - localCursor.z;
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq < 1.2 && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const force = (1.1 - dist) * 0.36;
          tx += (dx / dist) * force;
          ty += (dy / dist) * force;
          tz += (dz / dist) * force + Math.sin(t * 8 - dist * 5) * 0.06;
        }
      }

      arr[i3] += (tx - arr[i3]) * 0.065;
      arr[i3 + 1] += (ty - arr[i3 + 1]) * 0.065;
      arr[i3 + 2] += (tz - arr[i3 + 2]) * 0.065;
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[currentPositions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleMorphCube() {
  const [shapeIndex, setShapeIndex] = useState(0);
  const mouseNDC = useRef(new THREE.Vector2(0, 0));
  const isHovering = useRef(false);

  // Auto-morph smoothly every 2 seconds in an infinite loop
  useEffect(() => {
    const interval = setInterval(() => {
      setShapeIndex((prev) => (prev + 1) % SHAPE_SEQUENCE.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseNDC.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseNDC.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    isHovering.current = true;
  };

  return (
    <section
      onMouseMove={handlePointerMove}
      onMouseLeave={() => {
        isHovering.current = false;
      }}
      className="relative w-full min-h-[82vh] bg-[#050505] border-t border-white/5 overflow-hidden flex flex-col items-center justify-center py-24 px-6 font-readex select-none"
    >
      {/* 3D WebGL Particle Canvas - camera pulled back so shape never clips */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 7.6], fov: 42 }} dpr={[1, 2]}>
          <MorphingParticles
            shapeMode={SHAPE_SEQUENCE[shapeIndex]}
            mouseNDC={mouseNDC}
            isHovering={isHovering}
          />
        </Canvas>
      </div>

      {/* Subtle radial vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,5,5,0.85)_88%)] z-[1]" />

      {/* Clean Foreground Typography (no highlight boxes) */}
      <div className="relative z-10 max-w-3xl mx-auto text-center pointer-events-none">
        <span className="inline-block text-[#00ffcc] text-[10px] font-mono uppercase tracking-[0.25em] mb-4 px-3 py-1 rounded-full border border-[#00ffcc]/20 bg-black/50 backdrop-blur-md">
          local llms • autonomous agents • ml pipelines
        </span>

        <h2 className="text-white font-medium tracking-tighter lowercase leading-[1.02] text-4xl sm:text-6xl md:text-7xl mb-6">
          foundational systems for frontier ai.
        </h2>

        <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed lowercase">
          building adversarial code verification, on-device tflite vision, and fast-inference rest backends in python, java, and flutter.
        </p>
      </div>
    </section>
  );
}
