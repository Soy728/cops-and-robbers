type Point = [number, number, number];

export function Block({
  size,
  position,
  color,
}: {
  size: Point;
  position: Point;
  color: string;
}) {
  return (
    <mesh castShadow receiveShadow position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
