import { Player } from './player/Player';
import { Playground } from './world/Playground';
import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import type { Group } from 'three';
import { Physics } from '@react-three/rapier';
export function GameCanvas() {
  const scenery = useRef<Group>(null);
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 4, 6], fov: 55, near: 0.05 }}
      fallback={<p>WebGL을 지원하는 브라우저에서 열어 주세요.</p>}
    >
      <color attach="background" args={['#ffebca']} />
      <hemisphereLight intensity={1.6} color="#fff9e8" groundColor="#d7b8aa" />
      <directionalLight
        castShadow
        position={[-12, 12, 6]}
        intensity={2.3}
        color="#ffe3b5"
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-normalBias={0.025}
      />
      <Suspense fallback={null}>
        <Physics updatePriority={-1} gravity={[0, -9.81, 0]}>
          <group ref={scenery}>
            <Playground />
          </group>
          <Player scenery={scenery} />
        </Physics>
      </Suspense>
    </Canvas>
  );
}
