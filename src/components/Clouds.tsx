// src/components/CloudParticles.tsx

import * as THREE from 'three';
import { useGameStore } from '../store/GameStore';

// A single cloud of particles
const Cloud = ({ position }: { position: THREE.Vector3 }) => {
  // You could customize the geometry and material for each cloud
  return (
    <points position={position}>
      <sphereGeometry args={[0.5, 16, 16]} />
      <pointsMaterial color="white" size={0.05} transparent opacity={0.5} />
    </points>
  );
};

// This component renders all the clouds from the store
export const CloudParticles = () => {
  const clouds = useGameStore((state) => state.clouds);

  return (
    <group>
      {clouds.map((cloud) => (
        <Cloud key={cloud.id} position={cloud.position} />
      ))}
    </group>
  );
};