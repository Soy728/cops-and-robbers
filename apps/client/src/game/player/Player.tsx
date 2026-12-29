import { useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { CapsuleCollider, RigidBody } from '@react-three/rapier';
import type { Group } from 'three';
import { useFollowCamera } from '../camera/useFollowCamera';
import { usePlayerMovement } from './usePlayerMovement';
import { PlayerModel } from './PlayerModel';

const radius = 0.38;
const halfHeight = 0.52;
const spawn = { x: 0, y: halfHeight + radius + 0.05, z: 0 };

export function Player({ scenery }: { scenery: RefObject<Group | null> }) {
  const model = useFollowCamera(scenery);
  const { body, heading } = usePlayerMovement(spawn);
  // XYZ Euler decomposition folds rotation.y beyond ±90°. Keep yaw independent.
  const yaw = useRef(0);
  useFrame((_, dt) => {
    if (!model.current) return;
    const angle = heading.current - yaw.current;
    yaw.current +=
      Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - Math.exp(-18 * dt));
    model.current.rotation.set(0, yaw.current, 0);
  });
  return (
    <RigidBody
      ref={body}
      position={[spawn.x, spawn.y, spawn.z]}
      colliders={false}
      lockRotations
      ccd
    >
      <CapsuleCollider args={[halfHeight, radius]} friction={0} />
      <group ref={model}>
        <PlayerModel radius={radius} halfHeight={halfHeight} />
      </group>
    </RigidBody>
  );
}
