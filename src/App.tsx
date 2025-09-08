
import { Canvas } from '@react-three/fiber'
import './App.css'
import {  OrbitControls, Stars } from '@react-three/drei'
import { Earth } from './components/Earth'
import { Lights } from './components/Lights'
import { useGameStore } from './store/GameStore'
import { CameraController } from './components/CameraController'
import { CloudParticles } from './components/Clouds'
import { Suspense, useRef } from 'react'
import { Loading } from './components/Loading'
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";





function App() {
  const switchSection = useGameStore((state) => state.switchSection);
  const orbitRef = useRef<OrbitControlsImpl>(null);
  return (
    <div className="relative w-full h-screen bg-black">
     
      <Canvas camera={{ position: [0, 0, 30], fov: 75 }} className='w-full' >
        <Suspense fallback={<Loading />} >
        <color attach="background" args={["black"]}/>
        <Stars fade={false} depth={500}/>
        <OrbitControls ref={orbitRef} enablePan={false} enableZoom={false}/>
        <Lights intensity={0.8}/>
        <Earth />
        <CloudParticles />
        <CameraController />
        </Suspense>
      </Canvas>
   
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-500" onClick={() => switchSection("player")}>
          Dive In
        </button>
        <button className="bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-500 ml-4" onClick={() => switchSection("planet")}>
          Explore More
        </button>
      </div>
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 text-white">
        <div className='text-5xl font-bold text-center'> Amine's Journey </div>
      </div>
      <div className='text-current text-center text-xl font-bold'> HELLO </div>
    </div>
  )
}

export default App
