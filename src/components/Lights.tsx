import { useRef } from "react";
import * as THREE from 'three';
export interface LightsProps { 
    intensity: number;
}
export const Lights: React.FC<LightsProps> = ({intensity}) => {
    const spotRef = useRef<THREE.AmbientLight>(null);
    return (
        <ambientLight ref={spotRef} intensity={intensity} castShadow color={'#ffffff'}>

        </ambientLight>
        
    );
}
