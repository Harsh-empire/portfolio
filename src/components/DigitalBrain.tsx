"use client";
import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";
import { FadeUp, StaggeredHeading } from "@/components/FadeUp";
import { useScroll, MotionValue } from "framer-motion";

const technologies = [
  "python", "java", "dart", "fastapi", "ollama", "tflite", "kafka", "docker"
];

function SatelliteNode({ position }: { position: THREE.Vector3 }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const lineRef = useRef<any>(null);
  const { mouse, raycaster, camera } = useThree();

  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const points = useMemo(() => [new THREE.Vector3(0, 0, 0), position], [position]);

  useFrame(() => {
    raycaster.setFromCamera(mouse, camera);
    raycaster.ray.intersectPlane(plane, target);

    if (meshRef.current && lineRef.current) {
      const d = position.distanceTo(target);
      const intensity = Math.max(0.15, 1 - d / 3.5);

      const scale = 1 + intensity * 1.4;
      meshRef.current.scale.setScalar(scale);

      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = intensity * 2.2;

      const lineMat = lineRef.current.material;
      lineMat.opacity = intensity * 0.6;
    }
  });

  return (
    <group>
      <Line ref={lineRef} points={points} color="#00ffcc" lineWidth={1} transparent opacity={0.15} />
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#00ffcc" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function ParticleGlobe({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const pointsRef = useRef<THREE.Points>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { mouse, raycaster, camera } = useThree();

  const hitPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const cursorWorld = useMemo(() => new THREE.Vector3(999, 999, 999), []);

  const numParticles = 5500;

  const { formedPositions, scatteredPositions, colors } = useMemo(() => {
    const fPos = new Float32Array(numParticles * 3);
    const sPos = new Float32Array(numParticles * 3);
    const cols = new Float32Array(numParticles * 3);

    const palette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#d4d4d8"),
      new THREE.Color("#00ffcc"),
      new THREE.Color("#ff6b35"),
      new THREE.Color("#a1a1aa"),
    ];

    for (let i = 0; i < numParticles; i++) {
      const i3 = i * 3;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numParticles);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      // Outer shell + inner neural core
      const isInner = i % 4 === 0;
      const baseR = isInner ? 1.15 : 1.78;
      const ripple = 0.05 * Math.sin(phi * 6.0) * Math.cos(theta * 5.0);
      const r = baseR + ripple;

      const fx = r * Math.sin(phi) * Math.cos(theta);
      const fy = r * Math.cos(phi);
      const fz = r * Math.sin(phi) * Math.sin(theta);

      fPos[i3] = fx;
      fPos[i3 + 1] = fy;
      fPos[i3 + 2] = fz;

      const turbulence = 2.6 + Math.sin(fx * 3) + Math.cos(fy * 3);
      sPos[i3] = fx * turbulence + (Math.random() - 0.5) * 1.4;
      sPos[i3 + 1] = fy * turbulence + (Math.random() - 0.5) * 1.4;
      sPos[i3 + 2] = fz * turbulence + (Math.random() - 0.5) * 1.4;

      const pick =
        i % 11 === 0
          ? palette[2]
          : i % 19 === 0
          ? palette[3]
          : i % 3 === 0
          ? palette[0]
          : palette[1];
      cols[i3] = pick.r;
      cols[i3 + 1] = pick.g;
      cols[i3 + 2] = pick.b;
    }

    return { formedPositions: fPos, scatteredPositions: sPos, colors: cols };
  }, []);

  const currentPositions = useMemo(() => new Float32Array(scatteredPositions), [scatteredPositions]);
  const hoverProgressRef = useRef(0);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();

    // Scroll progress (forms the globe)
    const rawProgress = scrollProgress.get();
    const scrollT = Math.min(Math.max(rawProgress * 1.5, 0), 1);
    const formedProgress =
      scrollT < 0.5 ? 2 * scrollT * scrollT : -1 + (4 - 2 * scrollT) * scrollT;

    // Hover explosion progress (scatters dots back out into swirling cloud smoothly)
    const targetHover = isHovered ? 1 : 0;
    hoverProgressRef.current += (targetHover - hoverProgressRef.current) * Math.min(1, 8 * delta);

    // Final progress: 1 = fully formed globe, 0 = exploded/scattered particle cloud
    const finalProgress = formedProgress * (1 - hoverProgressRef.current);

    pointsRef.current.rotation.y = t * 0.16;
    pointsRef.current.rotation.x = Math.sin(t * 0.25) * 0.1;

    if (isHovered) {
      raycaster.setFromCamera(mouse, camera);
      raycaster.ray.intersectPlane(hitPlane, cursorWorld);
    } else {
      cursorWorld.set(999, 999, 999);
    }

    const posAttr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    const invMatrix = new THREE.Matrix4().copy(pointsRef.current.matrixWorld).invert();
    const localCursor = cursorWorld.clone().applyMatrix4(invMatrix);

    for (let i = 0; i < numParticles; i++) {
      const i3 = i * 3;
      const scatterSwirl = (1 - finalProgress) * Math.sin(t * 1.8 + i * 0.05) * 0.25;
      let tx = THREE.MathUtils.lerp(scatteredPositions[i3] + scatterSwirl, formedPositions[i3], finalProgress);
      let ty = THREE.MathUtils.lerp(scatteredPositions[i3 + 1] - scatterSwirl, formedPositions[i3 + 1], finalProgress);
      let tz = THREE.MathUtils.lerp(scatteredPositions[i3 + 2] + scatterSwirl, formedPositions[i3 + 2], finalProgress);

      // Subtle living pulse
      const pulse = Math.sin(t * 1.6 + i * 0.015) * 0.025;
      tx += pulse;
      ty += pulse;

      // Smooth cursor ripple displacement on hover
      if (isHovered) {
        const dx = arr[i3] - localCursor.x;
        const dy = arr[i3 + 1] - localCursor.y;
        const dz = arr[i3 + 2] - localCursor.z;
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq < 1.6 && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const force = (1.26 - dist) * 0.45;
          tx += (dx / dist) * force;
          ty += (dy / dist) * force;
          tz += (dz / dist) * force + Math.sin(t * 8 - dist * 5) * 0.08;
        }
      }

      arr[i3] += (tx - arr[i3]) * 0.12;
      arr[i3 + 1] += (ty - arr[i3 + 1]) * 0.12;
      arr[i3 + 2] += (tz - arr[i3 + 2]) * 0.12;
    }

    posAttr.needsUpdate = true;
  });

  return (
    <group
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      <mesh visible={false}>
        <sphereGeometry args={[2.3, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[currentPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          vertexColors
          transparent
          opacity={0.88}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function NeuralNetwork({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const { viewport } = useThree();
  const isWide = viewport.width > 7.5;
  const offsetX = isWide ? 2.1 : 0;

  const nodes = useMemo(() => {
    return technologies.map((tech, i) => {
      const phi = Math.acos(-1 + (2 * i) / technologies.length);
      const theta = Math.sqrt(technologies.length * Math.PI) * phi;
      const radius = 2.45;
      return {
        position: new THREE.Vector3(
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        ),
        label: tech,
      };
    });
  }, []);

  return (
    <group position={[offsetX, isWide ? 0 : -0.6, 0]}>
      <ParticleGlobe scrollProgress={scrollProgress} />
      {nodes.map((node, i) => (
        <SatelliteNode key={i} position={node.position} />
      ))}
    </group>
  );
}

export default function DigitalBrainSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  return (
    <section
      ref={containerRef}
      id="brain"
      className="relative w-full min-h-screen bg-black/85 backdrop-blur-sm border-t border-white/5 flex items-center font-readex py-28 px-6 md:px-10 overflow-hidden"
    >
      {/* Full-bleed 3D Canvas across the ENTIRE section so scatter never clips in a box */}
      <div className="absolute inset-0 w-full h-full z-10 cursor-grab active:cursor-grabbing" data-cursor="drag">
        <Canvas camera={{ position: [0, 0, 8.6], fov: 44 }} dpr={[1, 2]}>
          <ambientLight intensity={1.2} />
          <pointLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#00ffcc" />
          <NeuralNetwork scrollProgress={scrollYProgress} />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} dampingFactor={0.05} />
        </Canvas>
      </div>

      {/* Left Content */}
      <div className="relative z-20 max-w-7xl mx-auto w-full pointer-events-none">
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          <FadeUp as="div" className="inline-flex items-center gap-2 border border-white/10 rounded-full px-4 py-1.5 bg-white/5 mb-6 backdrop-blur-md">
            <span className="text-white/60 text-[10px] uppercase tracking-widest font-readex">architecture</span>
          </FadeUp>

          <StaggeredHeading
            text="the digital brain."
            className="text-white font-medium lowercase"
            style={{
              fontSize: "clamp(36px, 6vw, 80px)",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          />

          <FadeUp delay={0.6} as="p" y={24} className="mt-8">
            <span className="text-white/60 text-sm md:text-base leading-relaxed lowercase max-w-md block">
              this interactive particle globe maps my core engineering stack—connecting local llms, on-device tflite vision, and high-throughput rest &amp; kafka backends.
            </span>
          </FadeUp>

          <FadeUp delay={0.8} as="div" className="mt-12 flex flex-wrap gap-3 max-w-lg pointer-events-auto">
            {technologies.map((tech) => (
              <div
                key={tech}
                className="px-4 py-2 rounded-full border border-white/10 bg-black/60 text-white/70 text-xs font-readex uppercase tracking-widest backdrop-blur-md"
              >
                {tech}
              </div>
            ))}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
