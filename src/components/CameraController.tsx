import type React from "react";
import { useGameStore } from "../store/GameStore";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import gsap from "gsap";

export const CameraController : React.FC = () => {
    const activeSection = useGameStore((state) => state.activeSection);
    const { camera } = useThree();
    useEffect(() => {
        let targetPosition;
        if (activeSection === "planet") {
            targetPosition = {x : 0, y: 0, z: 30};
        }
        else if (activeSection === "player") {
            targetPosition = {x : 0, y: 0, z: 0};
        }

        gsap.to(camera.position, {...targetPosition, duration: 2, ease: 'power3.inOut'});

    }, [activeSection, camera]);

    return null;
}