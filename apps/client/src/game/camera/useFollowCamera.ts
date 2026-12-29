import { useEffect, useRef, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, Raycaster, Vector3, type Group } from 'three';

export function useFollowCamera(scenery: RefObject<Group | null>) {
  const target = useRef<Group>(null);
  const canvas = useThree((state) => state.gl.domElement);
  const orbit = useRef({ yaw: 0, pitch: 0.38, zoom: 6, distance: 6 });
  const ray = useRef(new Raycaster());
  const focus = useRef(new Vector3());
  const offset = useRef(new Vector3());

  useEffect(() => {
    let pointer: number | undefined;
    let x = 0,
      y = 0;
    function start(e: PointerEvent) {
      if (e.button !== 0 || pointer !== undefined) return;
      canvas.setPointerCapture(e.pointerId);
      pointer = e.pointerId;
      x = e.clientX;
      y = e.clientY;
    }
    function move(e: PointerEvent) {
      if (e.pointerId !== pointer) return;
      const view = orbit.current;
      view.yaw -= (e.clientX - x) * 0.006;
      view.pitch = MathUtils.clamp(
        view.pitch + (e.clientY - y) * 0.006,
        0.08,
        1.3,
      );
      x = e.clientX;
      y = e.clientY;
    }
    function stop(e: PointerEvent) {
      if (e.pointerId === pointer) pointer = undefined;
    }
    function zoom(e: WheelEvent) {
      e.preventDefault();
      const view = orbit.current;
      view.zoom = MathUtils.clamp(
        view.zoom * Math.exp(e.deltaY * 0.001),
        3,
        10,
      );
    }
    canvas.addEventListener('pointerdown', start);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('lostpointercapture', stop);
    canvas.addEventListener('wheel', zoom, { passive: false });
    return () => {
      canvas.removeEventListener('pointerdown', start);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('lostpointercapture', stop);
      canvas.removeEventListener('wheel', zoom);
    };
  }, [canvas]);

  useFrame(({ camera }, dt) => {
    if (!target.current || !scenery.current) return;
    const center = target.current.getWorldPosition(focus.current);
    center.y += 0.42;
    const view = orbit.current;
    const direction = offset.current.setFromSphericalCoords(
      1,
      Math.PI / 2 - view.pitch,
      view.yaw,
    );
    // Pull in immediately at obstacles, then ease back to the user's zoom.
    const probe = ray.current;
    probe.set(center, direction);
    probe.far = view.zoom + 0.18;
    const hit = probe.intersectObject(scenery.current, true)[0];
    const limit = hit ? Math.max(0.1, hit.distance - 0.18) : view.zoom;
    view.distance = Math.min(
      limit,
      MathUtils.damp(view.distance, view.zoom, 10, dt),
    );
    target.current.visible = view.distance > 0.65;
    camera.position.copy(center).addScaledVector(direction, view.distance);
    camera.lookAt(center);
  });
  return target;
}
