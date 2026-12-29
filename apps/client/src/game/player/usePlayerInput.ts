import { useEffect, useRef } from 'react';

export function usePlayerInput() {
  const held = useRef(new Set<string>());
  const jumpPressed = useRef(false);

  useEffect(() => {
    const keys = held.current;
    function press(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey)
        return;
      if (event.code === 'Space') {
        event.preventDefault();
        jumpPressed.current = true;
      }
      keys.add(event.code);
    }
    function release(event: KeyboardEvent) {
      keys.delete(event.code);
    }
    function reset() {
      keys.clear();
      jumpPressed.current = false;
    }
    window.addEventListener('keydown', press);
    window.addEventListener('keyup', release);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('keydown', press);
      window.removeEventListener('keyup', release);
      window.removeEventListener('blur', reset);
    };
  }, []);

  return function readInput() {
    const keys = held.current;
    const jump = jumpPressed.current || keys.has('Space');
    jumpPressed.current = false;
    return {
      right: Number(keys.has('KeyD')) - Number(keys.has('KeyA')),
      ahead: Number(keys.has('KeyW')) - Number(keys.has('KeyS')),
      running: keys.has('ShiftLeft') || keys.has('ShiftRight'),
      jump,
    };
  };
}
