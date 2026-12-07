import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function OrbitalCore() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
  });
  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.35, 3]} />
        <meshStandardMaterial color="#123d65" metalness={0.55} roughness={0.28} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.78, 48, 48]} />
        <meshPhysicalMaterial color="#087caa" roughness={0.2} metalness={0.35} transparent opacity={0.62} transmission={0.12} />
      </mesh>
      {[0, 1, 2].map((n) => (
        <mesh key={n} rotation={[n * 0.8, n * 0.55, n * 0.45]}>
          <torusGeometry args={[1.72 + n * 0.16, 0.009, 8, 160]} />
          <meshBasicMaterial color={n === 1 ? '#4ce3d3' : '#46a8ff'} transparent opacity={0.8} />
        </mesh>
      ))}
      {Array.from({ length: 10 }).map((_, n) => {
        const angle = (n / 10) * Math.PI * 2;
        const x = Math.cos(angle) * 1.85;
        const y = Math.sin(angle * 2) * 0.6;
        const z = Math.sin(angle) * 1.4;
        return <Float key={n} speed={1.4} floatIntensity={0.4}><mesh position={[x, y, z]}><sphereGeometry args={[0.055 + (n % 3) * 0.018, 16, 16]} /><meshStandardMaterial color={n % 3 === 0 ? '#e7c879' : '#6ed9ed'} emissive="#164c72" emissiveIntensity={0.8} /></mesh></Float>;
      })}
    </group>
  );
}

export default function ScienceScene() {
  return (
    <div className="scene-wrap" aria-label="Decorative animated 3D molecular science illustration">
      <Canvas camera={{ position: [0, 0, 5.8], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.1} />
        <pointLight position={[3, 3, 4]} intensity={24} color="#4bbcff" />
        <pointLight position={[-3, -2, -2]} intensity={12} color="#36d7c4" />
        <OrbitalCore />
        <Sparkles count={90} scale={7} size={1.6} speed={0.22} color="#9bdfff" />
      </Canvas>
    </div>
  );
}
