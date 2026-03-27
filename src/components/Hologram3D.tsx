import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ─── Actuator: Layered cylinders + rings ─── */
const ActuatorModel = () => {
  const groupRef = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    groupRef.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={groupRef}>
      {/* Main body */}
      <mesh>
        <cylinderGeometry args={[0.4, 0.5, 1.4, 16]} />
        <meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.3} />
      </mesh>
      {/* Inner core */}
      <mesh>
        <cylinderGeometry args={[0.2, 0.2, 1.6, 8]} />
        <meshStandardMaterial color="#00F0FF" transparent opacity={0.6} />
      </mesh>
      {/* Top ring */}
      <mesh position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.45, 0.03, 8, 32]} />
        <meshStandardMaterial color="#7A5CFF" emissive="#7A5CFF" emissiveIntensity={0.8} />
      </mesh>
      {/* Bottom ring */}
      <mesh position={[0, -0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.03, 8, 32]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.5} />
      </mesh>
      {/* Floating accent rings */}
      {[0.3, -0.3].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.55, 0.01, 8, 32]} />
          <meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.2} />
        </mesh>
      ))}
      {/* Pistons */}
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle) => (
        <mesh
          key={angle}
          position={[Math.cos(angle) * 0.35, 0, Math.sin(angle) * 0.35]}
        >
          <cylinderGeometry args={[0.04, 0.04, 1, 6]} />
          <meshStandardMaterial color="#00F0FF" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
};

/* ─── Processor: Layered chip with circuit traces ─── */
const ProcessorModel = () => {
  const groupRef = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    groupRef.current.rotation.y += delta * 0.15;
  });

  const pins = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i < 8; i++) {
      const t = (i / 8) * Math.PI * 2;
      arr.push([Math.cos(t) * 0.75, -0.15, Math.sin(t) * 0.75]);
    }
    return arr;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Main die */}
      <mesh>
        <boxGeometry args={[1, 0.15, 1]} />
        <meshStandardMaterial color="#7A5CFF" wireframe transparent opacity={0.35} />
      </mesh>
      {/* Inner die */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.6]} />
        <meshStandardMaterial color="#00F0FF" transparent opacity={0.5} />
      </mesh>
      {/* Core cube */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1} transparent opacity={0.7} />
      </mesh>
      {/* Orbiting ring */}
      <mesh position={[0, 0.25, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[0.4, 0.015, 8, 32]} />
        <meshStandardMaterial color="#7A5CFF" emissive="#7A5CFF" emissiveIntensity={0.6} />
      </mesh>
      {/* Pins */}
      {pins.map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 4]} />
          <meshStandardMaterial color="#00F0FF" transparent opacity={0.3} />
        </mesh>
      ))}
      {/* Data traces - horizontal lines */}
      {[-0.3, 0, 0.3].map((z) => (
        <mesh key={z} position={[0, 0.08, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 1, 4]} />
          <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.4} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
};

/* ─── Sensor Array: Dome + scanning elements ─── */
const SensorModel = () => {
  const groupRef = useRef<THREE.Group>(null!);
  const scanRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    groupRef.current.rotation.y += delta * 0.15;
    if (scanRef.current) {
      scanRef.current.rotation.y += delta * 0.8;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Dome */}
      <mesh>
        <sphereGeometry args={[0.6, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#00F0FF" wireframe transparent opacity={0.25} />
      </mesh>
      {/* Inner sphere */}
      <mesh>
        <sphereGeometry args={[0.35, 12, 8]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} transparent opacity={0.4} />
      </mesh>
      {/* Base plate */}
      <mesh position={[0, -0.05, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.65, 0.7, 0.1, 16]} />
        <meshStandardMaterial color="#7A5CFF" wireframe transparent opacity={0.3} />
      </mesh>
      {/* Scanning plane */}
      <mesh ref={scanRef} position={[0, 0.15, 0]}>
        <planeGeometry args={[1.2, 0.01]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1.5} transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      {/* Orbital rings */}
      {[0.5, 0.65, 0.8].map((r, i) => (
        <mesh key={i} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, (i * Math.PI) / 3]}>
          <torusGeometry args={[r, 0.01, 8, 32]} />
          <meshStandardMaterial color="#00F0FF" transparent opacity={0.15} />
        </mesh>
      ))}
      {/* Sensor nodes */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.55, 0.3, Math.sin(angle) * 0.55]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#7A5CFF" emissive="#7A5CFF" emissiveIntensity={1} />
          </mesh>
        );
      })}
    </group>
  );
};

/* ─── Hologram Scene wrapper ─── */
const HologramScene = ({ model }: { model: "actuator" | "processor" | "sensor" }) => {
  const ModelComponent = {
    actuator: ActuatorModel,
    processor: ProcessorModel,
    sensor: SensorModel,
  }[model];

  return (
    <div className="w-full h-52 relative">
      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--cyan-glow) / 0.3) 2px, hsl(var(--cyan-glow) / 0.3) 3px)",
        }}
      />
      {/* Base glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-2 rounded-full blur-lg animate-glow-pulse z-10"
        style={{ background: "hsl(var(--cyan-glow) / 0.5)" }}
      />

      <Canvas
        camera={{ position: [0, 1.2, 2.8], fov: 35 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.15} />
        <pointLight position={[2, 3, 2]} intensity={0.4} color="#00F0FF" />
        <pointLight position={[-2, 1, -1]} intensity={0.2} color="#7A5CFF" />

        <Float speed={1.5} rotationIntensity={0} floatIntensity={0.4} floatingRange={[-0.08, 0.08]}>
          <ModelComponent />
        </Float>
      </Canvas>

      {/* Corner brackets */}
      {[
        "top-0 left-2 border-t border-l",
        "top-0 right-2 border-t border-r",
        "bottom-2 left-2 border-b border-l",
        "bottom-2 right-2 border-b border-r",
      ].map((pos) => (
        <div
          key={pos}
          className={`absolute w-4 h-4 ${pos} border-primary/20 z-10`}
        />
      ))}
    </div>
  );
};

export default HologramScene;
