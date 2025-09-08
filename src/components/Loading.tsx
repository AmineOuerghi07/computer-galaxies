// src/components/Loader.tsx
import { useProgress, Html } from '@react-three/drei';

export const Loading = () => {
  const { progress, active } = useProgress();

  return (
    <Html center>
      <div className="w-96">
        <div className="text-white text-center text-lg mb-2">
          Loading...
        </div>
        <div className="w-full bg-gray-700 rounded-full h-4">
          <div
            className="bg-sky-500 h-4 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="text-white text-center text-lg mt-2">
          {Math.round(progress)}%
        </div>
      </div>
    </Html>
  );
};