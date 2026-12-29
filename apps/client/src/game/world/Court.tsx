import { RigidBody } from '@react-three/rapier';
import { Block } from './Block';

export function Court() {
  return (
    <>
      <RigidBody type="fixed" colliders="cuboid">
        <Block size={[26, 0.6, 22]} position={[0, -0.3, 0]} color="#e5b780" />
        <Block size={[4, 1.3, 1]} position={[-5, 0.65, -3]} color="#497cb0" />
        <Block size={[1, 1.3, 3]} position={[-6.5, 0.65, -1]} color="#497cb0" />
        <Block size={[2, 2, 2]} position={[4, 1, -4]} color="#cf6045" />
        <Block size={[2, 1, 2]} position={[6, 0.5, -4]} color="#ec983d" />
        <Block size={[3, 0.5, 1]} position={[-3, 0.25, 4]} color="#ec983d" />
        <Block size={[1, 1, 4]} position={[6, 0.5, 3]} color="#40968a" />
      </RigidBody>
      {[-1, 1].map((side) => (
        <group key={side}>
          <Block
            size={[20, 0.01, 0.09]}
            position={[0, 0, side * 7]}
            color="#fff6d8"
          />
          <Block
            size={[0.09, 0.01, 14]}
            position={[side * 10, 0, 0]}
            color="#fff6d8"
          />
        </group>
      ))}
      <Block size={[20, 0.01, 0.09]} position={[0, 0, 0]} color="#fff6d8" />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.008, 0]}
        receiveShadow
      >
        <ringGeometry args={[1.9, 2, 64]} />
        <meshStandardMaterial color="#fff6d8" />
      </mesh>
    </>
  );
}
