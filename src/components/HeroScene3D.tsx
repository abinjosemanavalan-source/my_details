import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Group } from 'three';

interface PointerTarget {
  x: number;
  y: number;
}

interface ArmProps {
  pointerRef: { current: PointerTarget };
}

function RoboticSensorArm({ pointerRef }: ArmProps) {
  const baseRef = useRef<Group>(null);
  const shoulderRef = useRef<Group>(null);
  const elbowRef = useRef<Group>(null);
  const headRef = useRef<Group>(null);
  const ringRef = useRef<Group>(null);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (baseRef.current) {
      baseRef.current.rotation.y += (px * 0.42 + Math.sin(t * 0.35) * 0.08 + 0.18 - baseRef.current.rotation.y) * delta * 3.2;
    }
    if (shoulderRef.current) {
      shoulderRef.current.rotation.z += (-0.32 + py * 0.12 + Math.sin(t * 0.55) * 0.03 - shoulderRef.current.rotation.z) * delta * 3;
    }
    if (elbowRef.current) {
      elbowRef.current.rotation.z += (0.88 - py * 0.16 + Math.cos(t * 0.48) * 0.04 - elbowRef.current.rotation.z) * delta * 3.4;
    }
    if (headRef.current) {
      headRef.current.rotation.y += (px * 0.25 - headRef.current.rotation.y) * delta * 4.5;
      headRef.current.rotation.z += (-0.38 + py * 0.1 - headRef.current.rotation.z) * delta * 4.5;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.26;
    }
  });

  return (
    <group position={[-0.25, -1.62, 0]}>
      {/* Orbital precision rings */}
      <group ref={ringRef} position={[0.25, 1.65, -1.1]}>
        <mesh>
          <torusGeometry args={[2.15, 0.015, 12, 96]} />
          <meshStandardMaterial color="#58A0FF" emissive="#368BFF" emissiveIntensity={1.1} transparent opacity={0.48} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 3]}>
          <torusGeometry args={[1.68, 0.012, 10, 80]} />
          <meshStandardMaterial color="#A882FF" emissive="#8B5CFF" emissiveIntensity={0.9} transparent opacity={0.38} />
        </mesh>
      </group>

      {/* Pedestal base */}
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[0.96, 1.18, 0.2, 48]} />
        <meshStandardMaterial color="#273247" metalness={0.62} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.84, 0.02, 12, 64]} />
        <meshStandardMaterial color="#58A0FF" emissive="#368BFF" emissiveIntensity={1.5} />
      </mesh>

      {/* Turret yaw group */}
      <group ref={baseRef} position={[0, 0.28, 0]}>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.58, 0.7, 0.4, 40]} />
          <meshStandardMaterial color="#34425E" metalness={0.68} roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[0.62, 0.44, 0.54]} />
          <meshStandardMaterial color="#2B3750" metalness={0.65} roughness={0.36} />
        </mesh>

        {/* Shoulder joint */}
        <group ref={shoulderRef} position={[0, 0.66, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.29, 0.29, 0.68, 32]} />
            <meshStandardMaterial color="#465778" metalness={0.74} roughness={0.28} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.35]}>
            <torusGeometry args={[0.18, 0.022, 12, 36]} />
            <meshStandardMaterial color="#58A0FF" emissive="#368BFF" emissiveIntensity={1.8} />
          </mesh>

          {/* Lower arm segment */}
          <mesh position={[0, 0.74, 0]}>
            <boxGeometry args={[0.28, 1.38, 0.34]} />
            <meshStandardMaterial color="#354461" metalness={0.66} roughness={0.32} />
          </mesh>
          <mesh position={[0.155, 0.74, 0]}>
            <boxGeometry args={[0.03, 0.98, 0.09]} />
            <meshStandardMaterial color="#58A0FF" emissive="#368BFF" emissiveIntensity={1.25} />
          </mesh>

          {/* Elbow joint */}
          <group ref={elbowRef} position={[0, 1.44, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.23, 0.23, 0.56, 28]} />
              <meshStandardMaterial color="#4B5D80" metalness={0.75} roughness={0.28} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.29]}>
              <torusGeometry args={[0.14, 0.02, 10, 32]} />
              <meshStandardMaterial color="#A882FF" emissive="#8B5CFF" emissiveIntensity={1.7} />
            </mesh>

            {/* Upper forearm */}
            <mesh position={[0, 0.54, 0]}>
              <boxGeometry args={[0.22, 1.0, 0.26]} />
              <meshStandardMaterial color="#3B4B6B" metalness={0.68} roughness={0.32} />
            </mesh>
            <mesh position={[0.125, 0.54, 0]}>
              <boxGeometry args={[0.024, 0.72, 0.07]} />
              <meshStandardMaterial color="#A882FF" emissive="#8B5CFF" emissiveIntensity={1.1} />
            </mesh>

            {/* Sensor head / wrist actuator */}
            <group ref={headRef} position={[0, 1.08, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} position={[0.18, 0, 0]}>
                <cylinderGeometry args={[0.22, 0.26, 0.48, 32]} />
                <meshStandardMaterial color="#4A5C80" metalness={0.72} roughness={0.26} />
              </mesh>
              <mesh position={[0.43, 0.065, 0.08]} rotation={[0, Math.PI / 2, 0]}>
                <cylinderGeometry args={[0.07, 0.07, 0.045, 24]} />
                <meshStandardMaterial color="#58A0FF" emissive="#368BFF" emissiveIntensity={2.4} />
              </mesh>
              <mesh position={[0.43, -0.065, -0.08]} rotation={[0, Math.PI / 2, 0]}>
                <cylinderGeometry args={[0.05, 0.05, 0.045, 24]} />
                <meshStandardMaterial color="#A882FF" emissive="#8B5CFF" emissiveIntensity={2.1} />
              </mesh>
              <mesh position={[0.44, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.2, 0.014, 10, 40]} />
                <meshStandardMaterial color="#9DC5FF" emissive="#368BFF" emissiveIntensity={1.4} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

interface HeroScene3DProps {
  pointerRef: { current: PointerTarget };
  active: boolean;
}

export default function HeroScene3D({ pointerRef, active }: HeroScene3DProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'demand'}
      camera={{ position: [0.35, 0.45, 6.7], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ width: '100%', height: '100%' }}
    >
      <hemisphereLight args={['#B8D4FF', '#191D2E', 1.35]} />
      <directionalLight position={[4, 6, 7]} intensity={2.2} color="#E6F0FF" />
      <directionalLight position={[-5, 3, 2]} intensity={1.3} color="#C3ADFF" />
      <pointLight position={[2, 2.6, 3.8]} intensity={3.2} distance={12} color="#368BFF" />
      <pointLight position={[-2.4, 0.8, 2.4]} intensity={2.1} distance={10} color="#8B5CFF" />
      <RoboticSensorArm pointerRef={pointerRef} />
    </Canvas>
  );
}