import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { director } from './director';
import { Motion, ease } from './story';
import { Hardware, Cone } from './Hardware';
import { Wind, Specimen } from './Research';

type Props = { motion: Motion; robot: boolean; specimen: boolean; fail: () => void };
function Stage({ motion, robot, specimen, fail }: Props) {
  const { gl, camera, scene, invalidate, size, setDpr } = useThree();
  const portrait =
    (size.width <= 850 || size.width <= size.height + 73) &&
    (size.height > 547 || size.width <= size.height + 73);
  const aspect = size.width / size.height;
  const move = useMemo(() => director(aspect, portrait), [aspect, portrait]);
  const dots = useRef<T.Points>(null!);
  const previous = useRef(-1);
  const hover = useRef(0);
  const [loaded, load] = useState(false);
  const [robotLoaded, loadRobot] = useState(false);
  const mount = useMemo(() => new T.Vector3(), []);
  // Run before the child meshes sample the playhead. Sleep when inputs settle.
  useFrame((_, dt) => {
    // Let the camera mount stay in view while the robot finishes loading.
    const ready = loaded && (motion.progress < 34 || robotLoaded);
    if (motion.advance?.(dt, ready)) invalidate();
  }, -1);
  // Only evaluate sustained animation. Time between isolated scroll events is
  // not frame time. Restore full detail when the camera has settled.
  const samples = useRef({ last: 0, total: 0, count: 0 });
  const fullDpr = Math.max(
    1,
    Math.min(
      window.devicePixelRatio,
      portrait ? 2.75 : 2,
      Math.sqrt(4700000 / (size.width * size.height)),
    ),
  );
  const restore = useRef<ReturnType<typeof setTimeout>>();
  const reduced = useRef(false);
  useEffect(() => {
    reduced.current = false;
    setDpr(fullDpr);
    return () => clearTimeout(restore.current);
  }, [setDpr, fullDpr]);
  const rocketReady = useCallback(() => load(true), []);
  const robotReady = useCallback(() => loadRobot(true), []);
  const dust = useMemo(() => {
    let seed = 13;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return new Float32Array(Array.from({ length: 1200 }, () => random() * 12 - 6));
  }, []);
  useEffect(() => {
    gl.localClippingEnabled = true;
    const gen = new T.PMREMGenerator(gl),
      room = new RoomEnvironment();
    const env = gen.fromScene(room, 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.68;
    room.dispose();
    gen.dispose();
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', fail);
    motion.draw = invalidate;
    invalidate();
    return () => {
      motion.draw = undefined;
      canvas.removeEventListener('webglcontextlost', fail);
      scene.environment = null;
      env.dispose();
    };
  }, [gl, scene, fail, motion, invalidate]);

  // Compile the hidden robot materials during idle time before the wheel close-up.
  useEffect(() => {
    if (!robotLoaded || motion.progress >= 38 || !window.requestIdleCallback) return;
    const task = window.requestIdleCallback(() => {
      if (motion.progress < 38) gl.compile(scene, camera);
    });
    return () => window.cancelIdleCallback(task);
  }, [robotLoaded, gl, camera, motion, scene]);

  // Wake the demand loop on resize and when the next model is ready.
  useEffect(() => invalidate(), [invalidate, move, loaded, robotLoaded]);
  useFrame((_, delta) => {
    const diff = motion.pointer - hover.current;
    if (Math.abs(diff) > 0.001) {
      hover.current = T.MathUtils.damp(hover.current, motion.pointer, 12, Math.min(delta, 0.05));
      invalidate();
    }
    const canvas = gl.domElement;
    const p = motion.progress;
    const ready = loaded && (p < 38 || p >= 60 || robotLoaded);
    canvas.classList.toggle('scene-ready', ready);
    canvas.classList.toggle('wind-shot', p >= 60 && p < 76);
    if (p < 60) move(p, camera as T.PerspectiveCamera, hover.current);
    else {
      const height =
        (portrait ? Math.max(4.4, 2.55 / aspect) : Math.max(2.5, 3.9 / aspect)) *
        (p < 76 ? 0.12 + 0.88 * ease(p, 60, 65) : 1.22 - 0.21 * ease(p, 76, 86) - 0.78 * ease(p, 88, 92));
      const view = camera as T.PerspectiveCamera;
      if (view.fov !== 36) {
        view.fov = 36;
        view.updateProjectionMatrix();
      }
      view.position.set(
        portrait ? 0 : -0.19 * aspect * height,
        portrait ? -0.24 * height : 0,
        height / (2 * Math.tan(Math.PI / 10)),
      );
      view.rotation.set(0, hover.current * 0.012, 0);
    }
    if (motion.callout && (p < 1.8 || previous.current < 1.8)) {
      const opacity = ready ? 1 - ease(p, 0.15, 1.8) : 0;
      motion.callout.style.opacity = String(opacity);
      if (opacity) {
        camera.updateMatrixWorld();
        mount.set(0, 0.815, 0).project(camera);
        motion.callout.style.transform = `translate3d(${((1 + mount.x) * size.width) / 2}px,${((1 - mount.y) * size.height) / 2}px,0)`;
      }
    }
    const curtain =
      ease(p, 37, 38) -
      ease(p, 38, 39.3) +
      ease(p, 58.2, 60) -
      ease(p, 60, 61.5) +
      ease(p, 74, 76) -
      ease(p, 76, 78) +
      ease(p, 89, 92);
    canvas.style.opacity = String(ready ? Math.max(0, 1 - curtain) : 0);
    dots.current.visible = p < 59;
    dots.current.rotation.y = p * 0.013;

    if (motion.progress === previous.current) return;
    previous.current = motion.progress;
    const s = samples.current,
      now = performance.now(),
      dt = now - s.last;
    s.last = now;
    if (!reduced.current) {
      if (dt <= 0 || dt > 80 || document.hidden) {
        s.total = s.count = 0;
        return;
      }
      s.total += dt;
      if (++s.count < 32) return;
      const slow = s.total / s.count > 1000 / 34;
      s.total = s.count = 0;
      if (!slow || fullDpr <= 1.25) return;
      reduced.current = true;
      setDpr(Math.max(1.25, fullDpr * 0.76));
    }
    clearTimeout(restore.current);
    restore.current = setTimeout(() => {
      reduced.current = false;
      setDpr(fullDpr);
      invalidate();
    }, 220);
  });
  return (
    <>
      <hemisphereLight args={['#ecf5ff', '#5e443b', 0.68]} />
      <directionalLight position={[3, 4, 4]} intensity={2.3} color="#fff1d9" />
      <directionalLight position={[-2, 1, -3]} intensity={4} color="#92d9ff" />
      <directionalLight position={[-1, -3, 0]} intensity={1.5} color="#e59763" />
      <points ref={dots} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#d5e7ff"
          transparent
          opacity={0.35}
          size={1.4}
          sizeAttenuation={false}
          depthWrite={false}
        />
      </points>
      <Suspense fallback={null}>
        <Hardware motion={motion} ready={rocketReady} />
        <Cone motion={motion} />
      </Suspense>
      {robot && (
        <Suspense fallback={null}>
          <Hardware robot motion={motion} ready={robotReady} />
        </Suspense>
      )}
      <Wind motion={motion} />
      {specimen && (
        <Suspense fallback={null}>
          <Specimen motion={motion} />
        </Suspense>
      )}
    </>
  );
}

export default function Scene(props: Props) {
  return (
    <Canvas
      frameloop="demand"
      camera={{ fov: 36, near: 0.001, far: 20 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <Stage {...props} />
    </Canvas>
  );
}
