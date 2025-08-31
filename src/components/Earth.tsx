import type React from "react";
import { useFBX, useTexture } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from 'three';
import { useFrame } from "@react-three/fiber";


export const Earth: React.FC = () => {
    const fbx = useFBX("Earth.fbx");
    const texture = useTexture("Earth_diffuse_2k.png");
    useEffect(() => {
        if (fbx && texture) {
            fbx.traverse((child) => {
                if ((child as THREE.Mesh).isMesh) {
                    (child as THREE.Mesh).material = new THREE.MeshStandardMaterial({
                        map: texture,
                        flatShading: true,
                    });
                    (child as THREE.Mesh).castShadow = true;
                    (child as THREE.Mesh).receiveShadow = true;
                 
                }
            });
        }
    }
        , [fbx, texture]);

    useFrame((state, delta) => {
        if (fbx) {
            fbx.rotation.y += delta * 0.25;
    
        }
    });
    return (
        <primitive object={fbx} scale={10} position={[0, -2, 0]} />);
}