import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

export const Galaxy: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null!);

  const { positions, colors } = useMemo(() => {
    const count = 20000; // More particles for a denser look
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorInside = new THREE.Color('#ff6030'); // A warm, orangey color for the core
    const colorOutside = new THREE.Color('#1b3984'); // A cool, blue color for the arms

    const branches = 5; // The number of spiral arms
    const radius = 10; // The radius of the galaxy disc

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // --- Position Logic for Spiral Arms ---
      const currentRadius = Math.random() * radius;
      const spinAngle = currentRadius * 3;
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;

      // Add some randomness for a more natural, cloudy look
      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5;
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.2; // Make it flatter on Y-axis
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5;

      positions[i3] = Math.cos(branchAngle + spinAngle) * currentRadius + randomX;
      positions[i3 + 1] = randomY;
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * currentRadius + randomZ;

      // --- Color Logic ---
      const mixedColor = colorInside.clone();
      mixedColor.lerp(colorOutside, currentRadius / radius); // Mix colors based on distance from center

      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
    }

    return { positions, colors };
  }, []);

  useFrame((state, delta) => {
    pointsRef.current.rotation.y += delta * 0.1;
  });

  return (
    <points ref={pointsRef}
    >
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial 
        size={0.02} 
        sizeAttenuation={true} 
        depthWrite={false} 
        blending={THREE.AdditiveBlending} 
        vertexColors={true} // IMPORTANT: This tells the material to use the custom colors
      />
    </points>
  );
};