import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

/* ─── 3D Hologram Box ─── */
const HologramBox = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      <mesh><boxGeometry args={[0.8, 0.5, 0.8]} /><meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.3} /></mesh>
      <mesh position={[0, -0.3, 0]}><boxGeometry args={[1, 0.05, 1]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.2} /></mesh>
      <mesh position={[0, 0, 0]}><boxGeometry args={[0.2, 0.2, 0.2]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1} transparent opacity={0.6} /></mesh>
      {/* Pyramid hologram lines */}
      {[0, Math.PI/2, Math.PI, Math.PI*1.5].map(a => (
        <mesh key={a} position={[Math.cos(a)*0.35, 0.15, Math.sin(a)*0.35]} rotation={[0, 0, a > Math.PI ? 0.3 : -0.3]}>
          <cylinderGeometry args={[0.008, 0.008, 0.5, 4]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.25} />
        </mesh>
      ))}
    </group>
  );
};

/* ─── Interactive Screen ─── */
const ScreenModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref} rotation={[0.1, 0.3, 0]}>
      <mesh><boxGeometry args={[0.6, 0.9, 0.04]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.3} /></mesh>
      <mesh position={[0, 0, 0.025]}><planeGeometry args={[0.5, 0.75]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.5} transparent opacity={0.4} /></mesh>
      <mesh position={[0, -0.5, 0.1]}><cylinderGeometry args={[0.04, 0.08, 0.15, 8]} /><meshStandardMaterial color="#7A5CFF" transparent opacity={0.4} /></mesh>
      {/* Floating elements */}
      <mesh position={[0.35, 0.2, 0.15]}><boxGeometry args={[0.15, 0.15, 0.02]} /><meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.3} /></mesh>
    </group>
  );
};

/* ─── AR/VR Phone ─── */
const ARVRModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref} rotation={[0.2, 0, 0.1]}>
      <mesh><boxGeometry args={[0.5, 0.85, 0.04]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.35} /></mesh>
      <mesh position={[0, 0, 0.025]}><planeGeometry args={[0.42, 0.75]} /><meshStandardMaterial color="#7A5CFF" emissive="#7A5CFF" emissiveIntensity={0.3} transparent opacity={0.3} /></mesh>
      {/* Floating AR cubes */}
      <mesh position={[0.3, -0.2, 0.3]}><boxGeometry args={[0.12, 0.12, 0.12]} /><meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.4} /></mesh>
      <mesh position={[-0.15, 0.3, 0.25]}><boxGeometry args={[0.08, 0.08, 0.08]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} transparent opacity={0.5} /></mesh>
    </group>
  );
};

/* ─── Projector ─── */
const ProjectorModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      <mesh><boxGeometry args={[0.7, 0.35, 0.45]} /><meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.3} /></mesh>
      <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.03, 0.03, 0.2, 8]} /><meshStandardMaterial color="#7A5CFF" transparent opacity={0.5} /></mesh>
      <mesh position={[0.4, 0, 0]}><cylinderGeometry args={[0.15, 0.12, 0.3, 12]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.4} transparent opacity={0.4} /></mesh>
      <mesh position={[0.4, 0, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.1, 0.1, 0.05, 12]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.6} /></mesh>
    </group>
  );
};

/* ─── Kinetics - particle cube cluster ─── */
const KineticsModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.25; ref.current.rotation.x += d * 0.05; });
  const cubes = useMemo(() => {
    const arr: [number,number,number][] = [];
    for (let i = 0; i < 40; i++) arr.push([(Math.random()-0.5)*1.2, (Math.random()-0.5)*1.2, (Math.random()-0.5)*1.2]);
    return arr;
  }, []);
  return (
    <group ref={ref}>
      {cubes.map((pos, i) => (
        <mesh key={i} position={pos}><boxGeometry args={[0.06, 0.06, 0.06]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.4} transparent opacity={0.5 + Math.random()*0.3} /></mesh>
      ))}
    </group>
  );
};

/* ─── LED Ring ─── */
const LEDModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      <mesh rotation={[Math.PI/6, 0, 0]}><torusGeometry args={[0.5, 0.12, 8, 32]} /><meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.3} /></mesh>
      <mesh rotation={[Math.PI/6, 0, 0]}><torusGeometry args={[0.5, 0.08, 8, 32]} /><meshStandardMaterial color="#7A5CFF" emissive="#7A5CFF" emissiveIntensity={0.6} transparent opacity={0.4} /></mesh>
      {/* LED text blocks */}
      {[0, 1, 2].map(i => {
        const a = (i/3) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a)*0.5, Math.sin(a)*0.2, Math.sin(a)*0.5]}><boxGeometry args={[0.12, 0.06, 0.02]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1} /></mesh>;
      })}
    </group>
  );
};

/* ─── Game Controller ─── */
const GamepadModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref} rotation={[0.3, 0, 0]}>
      <mesh><boxGeometry args={[0.9, 0.25, 0.5]} /><meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.3} /></mesh>
      {/* Grips */}
      <mesh position={[-0.4, -0.15, 0]}><cylinderGeometry args={[0.1, 0.08, 0.3, 8]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.4} /></mesh>
      <mesh position={[0.4, -0.15, 0]}><cylinderGeometry args={[0.1, 0.08, 0.3, 8]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.4} /></mesh>
      {/* Buttons */}
      <mesh position={[0.25, 0.14, 0]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#7A5CFF" emissive="#7A5CFF" emissiveIntensity={1} /></mesh>
      <mesh position={[0.35, 0.14, 0.08]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} /></mesh>
      {/* D-pad */}
      <mesh position={[-0.2, 0.14, 0]}><boxGeometry args={[0.15, 0.02, 0.04]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.5} /></mesh>
      <mesh position={[-0.2, 0.14, 0]}><boxGeometry args={[0.04, 0.02, 0.15]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.5} /></mesh>
      {/* Sticks */}
      <mesh position={[-0.1, 0.14, 0.15]}><sphereGeometry args={[0.06, 8, 8]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.5} /></mesh>
      <mesh position={[0.15, 0.14, -0.1]}><sphereGeometry args={[0.06, 8, 8]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.5} /></mesh>
    </group>
  );
};

/* ─── LED Wall ─── */
const LEDWallModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.15; });
  const panels = useMemo(() => {
    const arr: { pos: [number,number,number]; h: number }[] = [];
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
      arr.push({ pos: [(x-1.5)*0.25, (y-1.5)*0.25, 0], h: 0.1 + Math.random()*0.15 });
    }
    return arr;
  }, []);
  return (
    <group ref={ref}>
      {panels.map((p, i) => (
        <mesh key={i} position={[p.pos[0], p.pos[1], p.h/2]}>
          <boxGeometry args={[0.2, 0.2, p.h]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#7A5CFF" : "#00F0FF"} emissive={i % 3 === 0 ? "#7A5CFF" : "#00F0FF"} emissiveIntensity={0.4} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
};

/* ─── Robotic Arm ─── */
const RobotArmModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      {/* Base */}
      <mesh position={[0, -0.5, 0]}><cylinderGeometry args={[0.35, 0.4, 0.15, 12]} /><meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.3} /></mesh>
      {/* Lower arm */}
      <mesh position={[0, -0.2, 0]}><cylinderGeometry args={[0.08, 0.1, 0.5, 8]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.4} /></mesh>
      {/* Joint */}
      <mesh position={[0, 0.05, 0]}><sphereGeometry args={[0.1, 8, 8]} /><meshStandardMaterial color="#7A5CFF" emissive="#7A5CFF" emissiveIntensity={0.6} /></mesh>
      {/* Upper arm */}
      <mesh position={[0.15, 0.25, 0]} rotation={[0, 0, -0.4]}><cylinderGeometry args={[0.06, 0.08, 0.4, 8]} /><meshStandardMaterial color="#00F0FF" transparent opacity={0.4} /></mesh>
      {/* Joint 2 */}
      <mesh position={[0.28, 0.42, 0]}><sphereGeometry args={[0.07, 8, 8]} /><meshStandardMaterial color="#7A5CFF" emissive="#7A5CFF" emissiveIntensity={0.6} /></mesh>
      {/* Gripper */}
      <mesh position={[0.35, 0.55, 0.04]}><boxGeometry args={[0.03, 0.15, 0.02]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.5} /></mesh>
      <mesh position={[0.35, 0.55, -0.04]}><boxGeometry args={[0.03, 0.15, 0.02]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.5} /></mesh>
    </group>
  );
};

/* ─── Gen AI - sparkle stars ─── */
const GenAIModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state, d) => { ref.current.rotation.y += d * 0.3; });
  return (
    <group ref={ref}>
      {/* Central star */}
      <mesh><octahedronGeometry args={[0.25, 0]} /><meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1} transparent opacity={0.7} /></mesh>
      {/* Orbiting stars */}
      {[0, 1, 2, 3].map(i => {
        const a = (i/4) * Math.PI * 2;
        const r = 0.5 + (i%2)*0.15;
        return (
          <mesh key={i} position={[Math.cos(a)*r, Math.sin(a)*0.3, Math.sin(a)*r]}>
            <octahedronGeometry args={[0.1 + (i%2)*0.05, 0]} />
            <meshStandardMaterial color={i%2===0 ? "#00F0FF" : "#7A5CFF"} emissive={i%2===0 ? "#00F0FF" : "#7A5CFF"} emissiveIntensity={0.8} transparent opacity={0.6} />
          </mesh>
        );
      })}
      {/* Connecting lines */}
      {[0, Math.PI/3, Math.PI*2/3].map((a, i) => (
        <mesh key={i} position={[0, 0, 0]} rotation={[a, a/2, 0]}>
          <torusGeometry args={[0.4, 0.008, 4, 32]} />
          <meshStandardMaterial color="#00F0FF" transparent opacity={0.15} />
        </mesh>
      ))}
    </group>
  );
};

/* ─── Mini scene wrapper ─── */
const MiniScene = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full h-36 relative">
    <Canvas camera={{ position: [0, 0.5, 2.5], fov: 30 }} style={{ background: "transparent" }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.2} />
      <pointLight position={[2, 3, 2]} intensity={0.5} color="#00F0FF" />
      <pointLight position={[-2, 1, -1]} intensity={0.2} color="#7A5CFF" />
      <Float speed={1.5} rotationIntensity={0} floatIntensity={0.3} floatingRange={[-0.05, 0.05]}>
        {children}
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

const ProductGrid3D = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Background glow */}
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
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group glass-panel glass-panel-hover rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-500 hover:border-primary/30"
            >
              <MiniScene>
                <product.Component />
              </MiniScene>
              <p className="text-foreground font-heading text-sm font-medium text-center mt-2 group-hover:text-primary transition-colors duration-300">
                {product.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid3D;
