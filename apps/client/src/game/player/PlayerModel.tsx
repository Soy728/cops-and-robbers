export function PlayerModel({
  radius,
  halfHeight,
}: {
  radius: number;
  halfHeight: number;
}) {
  return (
    <>
      <mesh position={[0, 0.34, -0.35]} castShadow>
        <boxGeometry args={[0.52, 0.08, 0.4]} />
        <meshStandardMaterial color="#ffb62c" />
      </mesh>
      <mesh castShadow receiveShadow>
        <capsuleGeometry args={[radius, halfHeight * 2, 12, 24]} />
        <meshStandardMaterial color="#233acc" />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[radius + 0.005, radius + 0.005, 0.16, 24]} />
        <meshStandardMaterial color="#fff9e4" />
      </mesh>
    </>
  );
}
