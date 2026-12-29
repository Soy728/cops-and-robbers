import { useRef } from 'react';
import { useThree } from '@react-three/fiber';
import {
  useBeforePhysicsStep,
  type RapierRigidBody,
} from '@react-three/rapier';
import { Vector3 } from 'three';
import { usePlayerInput } from './usePlayerInput';

export function usePlayerMovement(spawn: { x: number; y: number; z: number }) {
  const readInput = usePlayerInput();
  const heading = useRef(0);
  const body = useRef<RapierRigidBody>(null);
  const camera = useThree((state) => state.camera);
  const forward = useRef(new Vector3());
  useBeforePhysicsStep((world) => {
    const player = body.current;
    if (!player) return;
    const { right, ahead, running, jump } = readInput();
    const speed = running ? 7 : 4;
    const scale = speed / Math.max(1, Math.hypot(right, ahead));
    const direction = camera
      .getWorldDirection(forward.current)
      .setY(0)
      .normalize();
    let y = player.linvel().y;
    if (jump) {
      const capsule = player.collider(0);
      // Only a supporting surface counts, even when touching a wall.
      world.contactPairsWith(capsule, (other) => {
        world.contactPair(capsule, other, (manifold, flipped) => {
          const up = manifold.normal().y * (flipped ? 1 : -1);
          if (up > 0.65 && manifold.numSolverContacts() > 0 && y <= 0.1) y = 5;
        });
      });
    }
    if (player.translation().y < -4) {
      player.setTranslation(spawn, true);
      y = 0;
    }
    const x = (ahead * direction.x - right * direction.z) * scale;
    const z = (ahead * direction.z + right * direction.x) * scale;
    if (right || ahead) heading.current = Math.atan2(-x, -z);
    player.setLinvel({ x, y, z }, true);
  });

  return { body, heading };
}
