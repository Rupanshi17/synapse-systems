import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

/* Shared solid material props */
const cyan = { color: "#00D4E8", metalness: 0.7, roughness: 0.2 };
const cyanBright = { color: "#00F0FF", metalness: 0.5, roughness: 0.15, emissive: "#00F0FF", emissiveIntensity: 0.3 };
const violet = { color: "#8B6FFF", metalness: 0.6, roughness: 0.25, emissive: "#7A5CFF", emissiveIntensity: 0.2 };
const dark = { color: "#1a2a3a", metalness: 0.8, roughness: 0.3 };

/* ─── Zoom on hover wrapper ─── */
const ZoomGroup = ({ children, hovered }: { children: React.ReactNode; hovered: boolean }) => {
  const ref = useRef<THREE.Group>(null!);
  const target = hovered ? 1.25 : 1;
  useFrame(() => {
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.08);
  });
  return <group ref={ref}>{children}</group>;
};

/* ─── Hologram Box ─── */
const HologramBox = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      <mesh><boxGeometry args={[0.8, 0.5, 0.8]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[0, -0.3, 0]}><boxGeometry args={[1, 0.06, 1]} /><meshStandardMaterial {...cyan} /></mesh>
      <mesh position={[0, 0, 0]}><boxGeometry args={[0.2, 0.2, 0.2]} /><meshStandardMaterial {...cyanBright} /></mesh>
      {[0, Math.PI/2, Math.PI, Math.PI*1.5].map(a => (
        <mesh key={a} position={[Math.cos(a)*0.35, 0.15, Math.sin(a)*0.35]} rotation={[0, 0, a > Math.PI ? 0.3 : -0.3]}>
          <cylinderGeometry args={[0.012, 0.012, 0.5, 6]} /><meshStandardMaterial {...cyan} />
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
      <mesh><boxGeometry args={[0.6, 0.9, 0.04]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[0, 0, 0.025]}><planeGeometry args={[0.5, 0.75]} /><meshStandardMaterial {...cyanBright} /></mesh>
      <mesh position={[0, -0.5, 0.1]}><cylinderGeometry args={[0.04, 0.08, 0.15, 8]} /><meshStandardMaterial {...violet} /></mesh>
      <mesh position={[0.35, 0.2, 0.15]}><boxGeometry args={[0.15, 0.15, 0.02]} /><meshStandardMaterial {...cyan} /></mesh>
    </group>
  );
};

/* ─── AR/VR Phone ─── */
const ARVRModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref} rotation={[0.2, 0, 0.1]}>
      <mesh><boxGeometry args={[0.5, 0.85, 0.04]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[0, 0, 0.025]}><planeGeometry args={[0.42, 0.75]} /><meshStandardMaterial {...violet} /></mesh>
      <mesh position={[0.3, -0.2, 0.3]}><boxGeometry args={[0.12, 0.12, 0.12]} /><meshStandardMaterial {...cyanBright} /></mesh>
      <mesh position={[-0.15, 0.3, 0.25]}><boxGeometry args={[0.08, 0.08, 0.08]} /><meshStandardMaterial {...cyan} /></mesh>
    </group>
  );
};

/* ─── Projector ─── */
const ProjectorModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.2; });
  return (
    <group ref={ref}>
      <mesh><boxGeometry args={[0.7, 0.35, 0.45]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.03, 0.03, 0.2, 8]} /><meshStandardMaterial {...cyan} /></mesh>
      <mesh position={[0.4, 0, 0]}><cylinderGeometry args={[0.15, 0.12, 0.3, 16]} /><meshStandardMaterial {...cyanBright} /></mesh>
      <mesh position={[0.4, 0, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.1, 0.1, 0.05, 16]} /><meshStandardMaterial {...violet} /></mesh>
    </group>
  );
};

/* ─── Kinetics ─── */
const KineticsModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.25; ref.current.rotation.x += d * 0.05; });
  const cubes = useMemo(() => {
    const arr: { pos: [number,number,number]; s: number }[] = [];
    for (let i = 0; i < 40; i++) arr.push({ pos: [(Math.random()-0.5)*1.2, (Math.random()-0.5)*1.2, (Math.random()-0.5)*1.2], s: 0.04 + Math.random()*0.04 });
    return arr;
  }, []);
  return (
    <group ref={ref}>
      {cubes.map((c, i) => (
        <mesh key={i} position={c.pos}><boxGeometry args={[c.s, c.s, c.s]} /><meshStandardMaterial {...(i%3===0 ? violet : cyanBright)} /></mesh>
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
      <mesh rotation={[Math.PI/6, 0, 0]}><torusGeometry args={[0.5, 0.12, 16, 32]} /><meshStandardMaterial {...cyan} /></mesh>
      <mesh rotation={[Math.PI/6, 0, 0]}><torusGeometry args={[0.5, 0.08, 16, 32]} /><meshStandardMaterial {...violet} /></mesh>
      {[0, 1, 2].map(i => {
        const a = (i/3) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a)*0.5, Math.sin(a)*0.2, Math.sin(a)*0.5]}><boxGeometry args={[0.12, 0.06, 0.03]} /><meshStandardMaterial {...cyanBright} /></mesh>;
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
      <mesh><boxGeometry args={[0.9, 0.25, 0.5]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[-0.4, -0.15, 0]}><cylinderGeometry args={[0.1, 0.08, 0.3, 12]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[0.4, -0.15, 0]}><cylinderGeometry args={[0.1, 0.08, 0.3, 12]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[0.25, 0.14, 0]}><sphereGeometry args={[0.05, 12, 12]} /><meshStandardMaterial {...violet} /></mesh>
      <mesh position={[0.35, 0.14, 0.08]}><sphereGeometry args={[0.05, 12, 12]} /><meshStandardMaterial {...cyanBright} /></mesh>
      <mesh position={[-0.2, 0.14, 0]}><boxGeometry args={[0.15, 0.025, 0.04]} /><meshStandardMaterial {...cyan} /></mesh>
      <mesh position={[-0.2, 0.14, 0]}><boxGeometry args={[0.04, 0.025, 0.15]} /><meshStandardMaterial {...cyan} /></mesh>
      <mesh position={[-0.1, 0.14, 0.15]}><sphereGeometry args={[0.06, 12, 12]} /><meshStandardMaterial {...cyan} /></mesh>
      <mesh position={[0.15, 0.14, -0.1]}><sphereGeometry args={[0.06, 12, 12]} /><meshStandardMaterial {...cyan} /></mesh>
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
          <meshStandardMaterial {...(i % 3 === 0 ? violet : cyanBright)} />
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
      <mesh position={[0, -0.5, 0]}><cylinderGeometry args={[0.35, 0.4, 0.15, 16]} /><meshStandardMaterial {...cyan} /></mesh>
      <mesh position={[0, -0.2, 0]}><cylinderGeometry args={[0.08, 0.1, 0.5, 12]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[0, 0.05, 0]}><sphereGeometry args={[0.1, 12, 12]} /><meshStandardMaterial {...violet} /></mesh>
      <mesh position={[0.15, 0.25, 0]} rotation={[0, 0, -0.4]}><cylinderGeometry args={[0.06, 0.08, 0.4, 12]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh position={[0.28, 0.42, 0]}><sphereGeometry args={[0.07, 12, 12]} /><meshStandardMaterial {...violet} /></mesh>
      <mesh position={[0.35, 0.55, 0.04]}><boxGeometry args={[0.035, 0.15, 0.025]} /><meshStandardMaterial {...cyanBright} /></mesh>
      <mesh position={[0.35, 0.55, -0.04]}><boxGeometry args={[0.035, 0.15, 0.025]} /><meshStandardMaterial {...cyanBright} /></mesh>
    </group>
  );
};

/* ─── Gen AI ─── */
const GenAIModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.3; });
  return (
    <group ref={ref}>
      <mesh><octahedronGeometry args={[0.25, 0]} /><meshStandardMaterial {...cyanBright} /></mesh>
      {[0, 1, 2, 3].map(i => {
        const a = (i/4) * Math.PI * 2;
        const r = 0.5 + (i%2)*0.15;
        return (
          <mesh key={i} position={[Math.cos(a)*r, Math.sin(a)*0.3, Math.sin(a)*r]}>
            <octahedronGeometry args={[0.1 + (i%2)*0.05, 0]} />
            <meshStandardMaterial {...(i%2===0 ? cyanBright : violet)} />
          </mesh>
        );
      })}
      {[0, Math.PI/3, Math.PI*2/3].map((a, i) => (
        <mesh key={i} rotation={[a, a/2, 0]}>
          <torusGeometry args={[0.4, 0.015, 8, 32]} />
          <meshStandardMaterial {...cyan} />
        </mesh>
      ))}
    </group>
  );
};

/* ─── Mini scene wrapper with hover zoom ─── */
const MiniScene = ({ children, hovered }: { children: React.ReactNode; hovered: boolean }) => (
  <div className="w-full h-36 relative">
    <Canvas camera={{ position: [0, 0.5, 2.5], fov: 30 }} style={{ background: "transparent" }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 3]} intensity={0.8} color="#ffffff" />
      <pointLight position={[2, 3, 2]} intensity={0.6} color="#00F0FF" />
      <pointLight position={[-2, 1, -1]} intensity={0.3} color="#7A5CFF" />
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
      key={product.name}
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
