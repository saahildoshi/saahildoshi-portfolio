import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { director } from './director';
import { Motion, ease } from './story';
import { Hardware, Cone } from './Hardware';
import { Wind, Specimen } from './Research';

type Props = { motion: Motion; robot: boolean; fail: () => void };
function Stage({ motion, robot, fail }: Props) {
  const { gl, camera, scene, invalidate, size, setDpr } = useThree();
  const portrait =
    (size.width <= 850 || size.width <= size.height + 73) &&
    (size.height > 547 || size.width <= size.height + 73);
  const aspect = size.width / size.height;
  const move = useMemo(() => director(aspect, portrait), [aspect, portrait]);
  const dots = useRef<T.Points>(null!);
  const previous = useRef(-1);
  const samples = useRef({ last: 0, total: 0, count: 0, degraded: false });
  const [loaded, load] = useState(false);
  const [robotLoaded, loadRobot] = useState(false);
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

  useFrame(() => {
    const canvas = gl.domElement;
    const p = motion.progress;
    const ready = loaded && (p < 38 || p >= 60 || robotLoaded);
    canvas.classList.toggle('scene-ready', ready);
    canvas.classList.toggle('wind-shot', p >= 60 && p < 76);
    if (p < 60) move(p, camera as T.PerspectiveCamera, motion.pointer);
    else {
      const height =
        (portrait ? Math.max(4.4, 2.55 / aspect) : Math.max(2.5, 3.9 / aspect)) *
        (p < 76 ? 0.12 + 0.88 * ease(p, 60, 65) : 1 - 0.55 * ease(p, 77, 82));
      const view = camera as T.PerspectiveCamera;
      view.fov = 36;
      view.updateProjectionMatrix();
      view.position.set(
        portrait ? 0 : -0.19 * aspect * height,
        portrait ? -0.24 * height : 0,
        height / (2 * Math.tan(Math.PI / 10)),
      );
      view.rotation.set(0, motion.pointer * 0.012, 0);
    }
    const replace =
      ease(p, 23, 24.6) -
      ease(p, 30, 31) +
      ease(p, 53, 55) -
      ease(p, 57, 59) +
      ease(p, 71, 73) -
      ease(p, 74, 76) +
      ease(p, 80, 82);
    const curtain =
      ease(p, 37, 38) -
      ease(p, 38, 39.3) +
      ease(p, 58, 59) -
      ease(p, 60, 61.5) +
      ease(p, 74, 76) -
      ease(p, 76, 78);
    canvas.style.opacity = String(ready ? Math.max(0, 1 - replace - curtain) : 0);
    dots.current.visible = p < 59;
    dots.current.rotation.y = p * 0.013;

    if (motion.progress === previous.current) return;
    previous.current = motion.progress;
    const s = samples.current,
      now = performance.now(),
      dt = now - s.last;
    s.last = now;
    if (dt > 0 && dt < 85 && !document.hidden) {
      s.total += dt;
      s.count++;
      if (s.count >= 50) {
        if (s.total / s.count > 1000 / 30) {
          if (s.degraded) fail();
          else {
            s.degraded = true;
            setDpr(0.8);
            dots.current.geometry.setDrawRange(0, 70);
          }
        }
        s.total = s.count = 0;
      }
    } else {
      s.total = s.count = 0;
    }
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
      </Suspense>
      <Suspense fallback={null}>
        <Cone motion={motion} />
      </Suspense>
      {robot && (
        <Suspense fallback={null}>
          <Hardware robot motion={motion} ready={robotReady} />
        </Suspense>
      )}
      <Wind motion={motion} />
      {robot && (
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
      dpr={[1, window.innerWidth <= 850 ? 1.25 : 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <Stage {...props} />
    </Canvas>
  );
}
