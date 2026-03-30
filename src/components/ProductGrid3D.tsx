import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

/* Shared materials */
const mat = {
  body: { color: "#0a1828", metalness: 0.9, roughness: 0.15 },
  chrome: { color: "#c0d8e8", metalness: 1, roughness: 0.05 },
  cyan: { color: "#00E5FF", metalness: 0.6, roughness: 0.1, emissive: "#00E5FF", emissiveIntensity: 0.25 },
  cyanGlow: { color: "#00F0FF", metalness: 0.4, roughness: 0.1, emissive: "#00F0FF", emissiveIntensity: 0.5 },
  violet: { color: "#9370FF", metalness: 0.7, roughness: 0.15, emissive: "#7A5CFF", emissiveIntensity: 0.2 },
  glass: { color: "#40e0ff", metalness: 0.3, roughness: 0.05, transparent: true, opacity: 0.35 },
  screen: { color: "#003845", metalness: 0.2, roughness: 0.1, emissive: "#00B8D4", emissiveIntensity: 0.6 },
  rubber: { color: "#0d1520", metalness: 0.1, roughness: 0.8 },
};

/* ─── Zoom on hover ─── */
const ZoomGroup = ({ children, hovered }: { children: React.ReactNode; hovered: boolean }) => {
  const ref = useRef<THREE.Group>(null!);
  const target = hovered ? 1.3 : 1;
  useFrame(() => { ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.08); });
  return <group ref={ref}>{children}</group>;
};

/* ═══════════════════════════════════════════
   1. 3D HOLOGRAM — Glass pyramid display
   ═══════════════════════════════════════════ */
const HologramBox = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      {/* Base platform */}
      <mesh position={[0, -0.35, 0]}><boxGeometry args={[1, 0.08, 1]} /><meshStandardMaterial {...mat.body} /></mesh>
      <mesh position={[0, -0.28, 0]}><boxGeometry args={[0.9, 0.04, 0.9]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* Glass walls */}
      {[0, Math.PI/2, Math.PI, Math.PI*1.5].map((a, i) => (
        <mesh key={i} position={[Math.cos(a)*0.4, 0, Math.sin(a)*0.4]} rotation={[0, a, 0]}>
          <boxGeometry args={[0.8, 0.55, 0.02]} /><meshStandardMaterial {...mat.glass} />
        </mesh>
      ))}
      {/* Top frame */}
      <mesh position={[0, 0.28, 0]}><boxGeometry args={[0.85, 0.03, 0.85]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* Holographic object inside */}
      <mesh position={[0, -0.05, 0]} rotation={[0.5, 0.5, 0]}><octahedronGeometry args={[0.15, 0]} /><meshStandardMaterial {...mat.cyanGlow} /></mesh>
      {/* Light cone */}
      <mesh position={[0, -0.15, 0]}><coneGeometry args={[0.25, 0.3, 16, 1, true]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.08} side={THREE.DoubleSide} /></mesh>
    </group>
  );
};

/* ═══════════════════════════════════════════
   2. INTERACTIVE SCREENS — Tablet on stand
   ═══════════════════════════════════════════ */
const ScreenModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      {/* Stand base */}
      <mesh position={[0, -0.55, 0]}><cylinderGeometry args={[0.2, 0.25, 0.06, 24]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* Stand pole */}
      <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.025, 0.03, 0.5, 12]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* Tablet body */}
      <mesh position={[0, 0.1, 0]} rotation={[0.08, 0.25, 0]}>
        <boxGeometry args={[0.55, 0.8, 0.03]} /><meshStandardMaterial {...mat.body} />
      </mesh>
      {/* Screen */}
      <mesh position={[0.003, 0.1, 0.017]} rotation={[0.08, 0.25, 0]}>
        <planeGeometry args={[0.48, 0.7]} /><meshStandardMaterial {...mat.screen} />
      </mesh>
      {/* Camera dot */}
      <mesh position={[0, 0.43, 0.02]} rotation={[0.08, 0.25, 0]}>
        <sphereGeometry args={[0.012, 12, 12]} /><meshStandardMaterial {...mat.body} />
      </mesh>
      {/* Floating touch elements */}
      <mesh position={[0.35, 0.2, 0.12]} rotation={[0.08, 0.25, 0]}>
        <boxGeometry args={[0.1, 0.1, 0.015]} /><meshStandardMaterial {...mat.cyan} />
      </mesh>
    </group>
  );
};

/* ═══════════════════════════════════════════
   3. AR & VR — VR Headset
   ═══════════════════════════════════════════ */
const ARVRModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref} rotation={[0.1, 0.2, 0]}>
      {/* Main body */}
      <mesh><boxGeometry args={[0.75, 0.4, 0.45]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Front visor - rounded */}
      <mesh position={[0, 0, 0.24]}>
        <boxGeometry args={[0.7, 0.35, 0.05]} /><meshStandardMaterial {...mat.glass} />
      </mesh>
      {/* Lenses inside */}
      <mesh position={[-0.15, 0, 0.2]}><cylinderGeometry args={[0.1, 0.1, 0.04, 24]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      <mesh position={[0.15, 0, 0.2]}><cylinderGeometry args={[0.1, 0.1, 0.04, 24]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      <mesh position={[-0.15, 0, 0.22]}><cylinderGeometry args={[0.07, 0.07, 0.02, 24]} /><meshStandardMaterial {...mat.screen} /></mesh>
      <mesh position={[0.15, 0, 0.22]}><cylinderGeometry args={[0.07, 0.07, 0.02, 24]} /><meshStandardMaterial {...mat.screen} /></mesh>
      {/* Head strap */}
      <mesh position={[-0.4, 0.05, -0.05]} rotation={[0, 0.3, 0]}><boxGeometry args={[0.12, 0.06, 0.35]} /><meshStandardMaterial {...mat.rubber} /></mesh>
      <mesh position={[0.4, 0.05, -0.05]} rotation={[0, -0.3, 0]}><boxGeometry args={[0.12, 0.06, 0.35]} /><meshStandardMaterial {...mat.rubber} /></mesh>
      {/* Top strap */}
      <mesh position={[0, 0.22, -0.1]}><boxGeometry args={[0.08, 0.03, 0.4]} /><meshStandardMaterial {...mat.rubber} /></mesh>
      {/* LED indicator */}
      <mesh position={[0, 0.21, 0.22]}><sphereGeometry args={[0.02, 12, 12]} /><meshStandardMaterial {...mat.cyanGlow} /></mesh>
    </group>
  );
};

/* ═══════════════════════════════════════════
   4. PROJECTION MAPPING — Projector
   ═══════════════════════════════════════════ */
const ProjectorModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      {/* Body */}
      <mesh><boxGeometry args={[0.75, 0.3, 0.55]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Top panel */}
      <mesh position={[0, 0.16, 0]}><boxGeometry args={[0.72, 0.02, 0.52]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* Lens barrel */}
      <mesh position={[0.42, 0, 0]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.13, 0.15, 0.12, 24]} /><meshStandardMaterial {...mat.chrome} />
      </mesh>
      <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.1, 0.12, 0.08, 24]} /><meshStandardMaterial {...mat.body} />
      </mesh>
      {/* Lens glass */}
      <mesh position={[0.55, 0, 0]} rotation={[0, 0, Math.PI/2]}>
        <circleGeometry args={[0.09, 24]} /><meshStandardMaterial {...mat.glass} />
      </mesh>
      {/* Vents */}
      {[-0.15, -0.05, 0.05, 0.15].map(z => (
        <mesh key={z} position={[-0.38, 0.05, z]}><boxGeometry args={[0.01, 0.08, 0.06]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      ))}
      {/* Feet */}
      {[[-0.25, -0.18, 0.2], [0.25, -0.18, 0.2], [-0.25, -0.18, -0.2], [0.25, -0.18, -0.2]].map((p, i) => (
        <mesh key={i} position={p as [number,number,number]}><cylinderGeometry args={[0.03, 0.04, 0.04, 12]} /><meshStandardMaterial {...mat.rubber} /></mesh>
      ))}
      {/* Light beam */}
      <mesh position={[0.7, 0, 0]} rotation={[0, 0, Math.PI/2]}>
        <coneGeometry args={[0.35, 0.6, 16, 1, true]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.06} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

/* ═══════════════════════════════════════════
   5. KINETICS — Articulated kinetic sculpture
   ═══════════════════════════════════════════ */
const KineticsModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((s, d) => { ref.current.rotation.y += d * 0.2; });
  const cubes = useMemo(() => {
    const arr: { pos: [number,number,number]; s: number; phase: number }[] = [];
    for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) for (let z = 0; z < 5; z++) {
      if (Math.random() > 0.6) {
        arr.push({ pos: [(x-2)*0.18, (y-2)*0.18, (z-2)*0.18], s: 0.06 + Math.random()*0.04, phase: Math.random()*Math.PI*2 });
      }
    }
    return arr;
  }, []);
  return (
    <group ref={ref}>
      {cubes.map((c, i) => (
        <mesh key={i} position={c.pos}>
          <boxGeometry args={[c.s, c.s, c.s]} />
          <meshStandardMaterial {...(i%4===0 ? mat.violet : i%3===0 ? mat.cyan : mat.chrome)} />
        </mesh>
      ))}
      {/* Central sphere */}
      <mesh><sphereGeometry args={[0.08, 16, 16]} /><meshStandardMaterial {...mat.cyanGlow} /></mesh>
    </group>
  );
};

/* ═══════════════════════════════════════════
   6. CUSTOM LED DISPLAY — Curved LED band
   ═══════════════════════════════════════════ */
const LEDModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      {/* Curved LED strip body */}
      <mesh rotation={[Math.PI/8, 0, 0]}>
        <torusGeometry args={[0.45, 0.09, 16, 32, Math.PI * 1.3]} /><meshStandardMaterial {...mat.body} />
      </mesh>
      {/* Inner screen surface */}
      <mesh rotation={[Math.PI/8, 0, 0]}>
        <torusGeometry args={[0.45, 0.07, 16, 32, Math.PI * 1.3]} /><meshStandardMaterial {...mat.screen} />
      </mesh>
      {/* LED pixels along the strip */}
      {Array.from({length: 12}).map((_, i) => {
        const a = (i/12) * Math.PI * 1.3 - Math.PI*0.65;
        return (
          <mesh key={i} position={[Math.cos(a)*0.45, Math.sin(a)*0.45*0.12 + 0.06, Math.sin(a)*0.45]} rotation={[Math.PI/8, 0, 0]}>
            <boxGeometry args={[0.04, 0.04, 0.02]} />
            <meshStandardMaterial {...(i%3===0 ? mat.cyanGlow : i%3===1 ? mat.violet : mat.cyan)} />
          </mesh>
        );
      })}
      {/* Support bracket */}
      <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.06, 0.15, 0.12, 16]} /><meshStandardMaterial {...mat.chrome} /></mesh>
    </group>
  );
};

/* ═══════════════════════════════════════════
   7. INTERACTIVE GAMES — Realistic Game Controller
   ═══════════════════════════════════════════ */
const GamepadModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.18; });
  return (
    <group ref={ref} rotation={[0.35, 0, 0]}>
      {/* Main body - wider center */}
      <mesh><boxGeometry args={[0.85, 0.18, 0.45]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Rounded top */}
      <mesh position={[0, 0.06, 0]}><boxGeometry args={[0.8, 0.08, 0.42]} /><meshStandardMaterial {...mat.body} /></mesh>

      {/* Left grip */}
      <mesh position={[-0.38, -0.18, 0.05]}><cylinderGeometry args={[0.09, 0.07, 0.35, 16]} /><meshStandardMaterial {...mat.rubber} /></mesh>
      {/* Right grip */}
      <mesh position={[0.38, -0.18, 0.05]}><cylinderGeometry args={[0.09, 0.07, 0.35, 16]} /><meshStandardMaterial {...mat.rubber} /></mesh>

      {/* Left analog stick base */}
      <mesh position={[-0.2, 0.11, 0.05]}><cylinderGeometry args={[0.07, 0.07, 0.03, 20]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Left analog stick */}
      <mesh position={[-0.2, 0.14, 0.05]}><cylinderGeometry args={[0.045, 0.05, 0.04, 20]} /><meshStandardMaterial {...mat.rubber} /></mesh>
      {/* Left stick cap (concave look) */}
      <mesh position={[-0.2, 0.165, 0.05]}><cylinderGeometry args={[0.04, 0.045, 0.01, 20]} /><meshStandardMaterial {...mat.chrome} /></mesh>

      {/* Right analog stick base */}
      <mesh position={[0.12, 0.11, -0.08]}><cylinderGeometry args={[0.07, 0.07, 0.03, 20]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Right analog stick */}
      <mesh position={[0.12, 0.14, -0.08]}><cylinderGeometry args={[0.045, 0.05, 0.04, 20]} /><meshStandardMaterial {...mat.rubber} /></mesh>
      <mesh position={[0.12, 0.165, -0.08]}><cylinderGeometry args={[0.04, 0.045, 0.01, 20]} /><meshStandardMaterial {...mat.chrome} /></mesh>

      {/* D-pad */}
      <mesh position={[-0.2, 0.11, -0.1]}><boxGeometry args={[0.12, 0.02, 0.035]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      <mesh position={[-0.2, 0.11, -0.1]}><boxGeometry args={[0.035, 0.02, 0.12]} /><meshStandardMaterial {...mat.chrome} /></mesh>

      {/* Face buttons - ABXY style */}
      {[[0.28, 0.12, 0.08], [0.22, 0.12, 0.02], [0.34, 0.12, 0.02], [0.28, 0.12, -0.04]].map((p, i) => (
        <mesh key={i} position={p as [number,number,number]}>
          <cylinderGeometry args={[0.025, 0.025, 0.02, 16]} />
          <meshStandardMaterial {...([mat.cyanGlow, mat.violet, mat.cyan, mat.violet][i])} />
        </mesh>
      ))}

      {/* Bumpers / shoulder buttons */}
      <mesh position={[-0.28, 0.1, 0.22]}><boxGeometry args={[0.2, 0.03, 0.06]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      <mesh position={[0.28, 0.1, 0.22]}><boxGeometry args={[0.2, 0.03, 0.06]} /><meshStandardMaterial {...mat.chrome} /></mesh>

      {/* Triggers */}
      <mesh position={[-0.28, 0.04, 0.26]}><boxGeometry args={[0.14, 0.06, 0.04]} /><meshStandardMaterial {...mat.body} /></mesh>
      <mesh position={[0.28, 0.04, 0.26]}><boxGeometry args={[0.14, 0.06, 0.04]} /><meshStandardMaterial {...mat.body} /></mesh>

      {/* Center buttons */}
      <mesh position={[-0.04, 0.11, 0.05]}><cylinderGeometry args={[0.018, 0.018, 0.015, 12]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      <mesh position={[0.04, 0.11, 0.05]}><cylinderGeometry args={[0.018, 0.018, 0.015, 12]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* Home button */}
      <mesh position={[0, 0.115, 0.05]}><cylinderGeometry args={[0.025, 0.025, 0.015, 16]} /><meshStandardMaterial {...mat.cyanGlow} /></mesh>

      {/* Light bar */}
      <mesh position={[0, 0.1, 0.23]}><boxGeometry args={[0.25, 0.015, 0.01]} /><meshStandardMaterial {...mat.cyanGlow} /></mesh>
    </group>
  );
};

/* ═══════════════════════════════════════════
   8. DYNAMIC LED WALL — Panel grid wall
   ═══════════════════════════════════════════ */
const LEDWallModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.15; });
  const panels = useMemo(() => {
    const arr: { pos: [number,number,number]; h: number; ci: number }[] = [];
    for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) {
      arr.push({ pos: [(x-2)*0.18, (y-2)*0.18, 0], h: 0.08 + Math.random()*0.12, ci: Math.floor(Math.random()*3) });
    }
    return arr;
  }, []);
  return (
    <group ref={ref}>
      {/* Back plate */}
      <mesh position={[0, 0, -0.06]}><boxGeometry args={[1, 1, 0.03]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Frame */}
      <mesh position={[0, 0, -0.04]}><boxGeometry args={[1.05, 1.05, 0.01]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* LED panels */}
      {panels.map((p, i) => (
        <mesh key={i} position={[p.pos[0], p.pos[1], p.h/2]}>
          <boxGeometry args={[0.15, 0.15, p.h]} />
          <meshStandardMaterial {...([mat.cyanGlow, mat.violet, mat.cyan][p.ci])} />
        </mesh>
      ))}
    </group>
  );
};

/* ═══════════════════════════════════════════
   9. ROBOTICS — Industrial robot arm
   ═══════════════════════════════════════════ */
const RobotArmModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      {/* Heavy base */}
      <mesh position={[0, -0.55, 0]}><cylinderGeometry args={[0.35, 0.4, 0.12, 24]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      <mesh position={[0, -0.48, 0]}><cylinderGeometry args={[0.28, 0.32, 0.06, 24]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Swivel joint */}
      <mesh position={[0, -0.4, 0]}><cylinderGeometry args={[0.14, 0.14, 0.1, 20]} /><meshStandardMaterial {...mat.violet} /></mesh>
      {/* Lower arm */}
      <mesh position={[0, -0.2, 0]}><cylinderGeometry args={[0.07, 0.09, 0.4, 16]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Elbow joint */}
      <mesh position={[0, 0.02, 0]}><sphereGeometry args={[0.1, 20, 20]} /><meshStandardMaterial {...mat.violet} /></mesh>
      {/* Upper arm */}
      <mesh position={[0.12, 0.22, 0]} rotation={[0, 0, -0.35]}><cylinderGeometry args={[0.055, 0.07, 0.38, 16]} /><meshStandardMaterial {...mat.body} /></mesh>
      {/* Wrist joint */}
      <mesh position={[0.24, 0.38, 0]}><sphereGeometry args={[0.065, 16, 16]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* Gripper mount */}
      <mesh position={[0.3, 0.48, 0]}><cylinderGeometry args={[0.04, 0.05, 0.1, 12]} /><meshStandardMaterial {...mat.chrome} /></mesh>
      {/* Gripper fingers */}
      <mesh position={[0.3, 0.56, 0.035]}><boxGeometry args={[0.025, 0.12, 0.015]} /><meshStandardMaterial {...mat.cyan} /></mesh>
      <mesh position={[0.3, 0.56, -0.035]}><boxGeometry args={[0.025, 0.12, 0.015]} /><meshStandardMaterial {...mat.cyan} /></mesh>
      {/* Finger tips */}
      <mesh position={[0.3, 0.62, 0.035]} rotation={[0.3, 0, 0]}><boxGeometry args={[0.025, 0.04, 0.015]} /><meshStandardMaterial {...mat.cyanGlow} /></mesh>
      <mesh position={[0.3, 0.62, -0.035]} rotation={[-0.3, 0, 0]}><boxGeometry args={[0.025, 0.04, 0.015]} /><meshStandardMaterial {...mat.cyanGlow} /></mesh>
      {/* Cables */}
      <mesh position={[-0.06, -0.1, 0.08]}><cylinderGeometry args={[0.012, 0.012, 0.5, 6]} /><meshStandardMaterial {...mat.rubber} /></mesh>
    </group>
  );
};

/* ═══════════════════════════════════════════
   10. GEN AI — Neural network / brain
   ═══════════════════════════════════════════ */
const GenAIModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.25; });
  const nodes = useMemo(() => {
    const arr: [number,number,number][] = [];
    for (let i = 0; i < 20; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 0.35 + Math.random() * 0.15;
      arr.push([r*Math.sin(phi)*Math.cos(theta), r*Math.sin(phi)*Math.sin(theta), r*Math.cos(phi)]);
    }
    return arr;
  }, []);
  return (
    <group ref={ref}>
      {/* Core brain sphere */}
      <mesh><sphereGeometry args={[0.22, 24, 24]} /><meshStandardMaterial {...mat.violet} /></mesh>
      {/* Inner glow */}
      <mesh><sphereGeometry args={[0.18, 16, 16]} /><meshStandardMaterial {...mat.cyanGlow} /></mesh>
      {/* Neural nodes */}
      {nodes.map((p, i) => (
        <mesh key={i} position={p}><sphereGeometry args={[0.03, 10, 10]} /><meshStandardMaterial {...(i%2===0 ? mat.cyanGlow : mat.cyan)} /></mesh>
      ))}
      {/* Orbital rings */}
      {[0, 1, 2].map(i => (
        <mesh key={i} rotation={[i*0.8, i*1.2, i*0.4]}>
          <torusGeometry args={[0.42+i*0.05, 0.012, 8, 48]} /><meshStandardMaterial {...mat.chrome} />
        </mesh>
      ))}
      {/* Sparkle diamonds */}
      {[0, 1, 2, 3].map(i => {
        const a = (i/4)*Math.PI*2;
        return (
          <mesh key={`d${i}`} position={[Math.cos(a)*0.6, Math.sin(a)*0.25, Math.sin(a)*0.6]}>
            <octahedronGeometry args={[0.06, 0]} /><meshStandardMaterial {...mat.cyanGlow} />
          </mesh>
        );
      })}
    </group>
  );
};

/* ─── Mini scene wrapper with hover zoom ─── */
const MiniScene = ({ children, hovered }: { children: React.ReactNode; hovered: boolean }) => (
  <div className="w-full h-36 relative">
    <Canvas camera={{ position: [0, 0.5, 2.5], fov: 30 }} style={{ background: "transparent" }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1} color="#ffffff" />
      <pointLight position={[2, 2, 3]} intensity={0.5} color="#00F0FF" />
      <pointLight position={[-3, 1, -2]} intensity={0.3} color="#7A5CFF" />
      <hemisphereLight color="#00F0FF" groundColor="#1a1a2e" intensity={0.15} />
      <Float speed={1.5} rotationIntensity={0} floatIntensity={0.3} floatingRange={[-0.05, 0.05]}>
        <ZoomGroup hovered={hovered}>
          {children}
        </ZoomGroup>
      </Float>
    </Canvas>
  </div>
);

const products = [
  { name: "3D Hologram", Component: HologramBox },
  { name: "Interactive Screens", Component: ScreenModel },
  { name: "AR & VR", Component: ARVRModel },
  { name: "Projection Mapping", Component: ProjectorModel },
  { name: "Kinetics", Component: KineticsModel },
  { name: "Custom LED Display", Component: LEDModel },
  { name: "Interactive Games", Component: GamepadModel },
  { name: "Dynamic LED Wall", Component: LEDWallModel },
  { name: "Robotics", Component: RobotArmModel },
  { name: "Gen AI", Component: GenAIModel },
];

const ProductCard = ({ product, i }: { product: typeof products[0]; i: number }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: i * 0.06 }}
      className="group glass-panel glass-panel-hover rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-500 hover:border-primary/30"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <MiniScene hovered={hovered}>
        <product.Component />
      </MiniScene>
      <p className="text-foreground font-heading text-sm font-medium text-center mt-2 group-hover:text-primary transition-colors duration-300">
        {product.name}
      </p>
    </motion.div>
  );
};

const ProductGrid3D = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse at 50% 30%, hsl(var(--cyan-glow) / 0.04) 0%, transparent 60%)"
      }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">Our Capabilities</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Emotional, Human-like Experiences
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge technology solutions that bridge the gap between digital innovation and physical interaction.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid3D;
