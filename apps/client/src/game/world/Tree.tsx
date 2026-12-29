import { RigidBody } from '@react-three/rapier';
import { Block } from './Block';

export function Tree({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <RigidBody type="fixed" colliders="cuboid">
        <Block size={[0.5, 2.6, 0.5]} position={[0, 1.3, 0]} color="#875536" />
      </RigidBody>
      <mesh castShadow position={[0, 3, 0]} scale={[1.55, 1.9, 1.55]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          flatShading
          color={x > 0 ? '#77a049' : '#508762'}
        />
      </mesh>
    </group>
  );
}
