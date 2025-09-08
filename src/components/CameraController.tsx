import type React from "react";
import { useGameStore } from "../store/GameStore";
import { useEffect } from "react";
import gsap from "gsap";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";



export const CameraController : React.FC = () => {
    const activeSection = useGameStore((state) => state.activeSection);
    //const [loading, setLoading] = useGameStore((state) => [state.isLoading, state.loadingComplete]);
    const camera = useThree((state) => state.camera);
    useEffect(() => {
        let targetPosition = new THREE.Vector3();
        if (activeSection === "planet") {
            targetPosition.set(0, 0, 30);
        }
        else if (activeSection === "player") {
            targetPosition.set(0, 0, 13);
        }
        const tl = gsap.timeline();
            tl.to(camera.position, {...targetPosition, duration: 5, ease: 'power3.inOut'});
        

    }, [activeSection]);

    return null;
}