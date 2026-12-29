import { Court } from './Court';
import { Tree } from './Tree';

export function Playground() {
  return (
    <>
      <Court />
      {[-10, -6, -2, 2, 6, 10].map((x) => (
        <Tree key={x} x={x} z={-9} />
      ))}
      <Tree x={-11.5} z={-4} />
      <Tree x={-11.5} z={2} />
      <Tree x={11.5} z={-1} />
    </>
  );
}
