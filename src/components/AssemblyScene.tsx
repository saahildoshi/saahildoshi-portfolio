'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Group, MathUtils, Mesh } from 'three';

type Props = {
  kind: 'rocket' | 'robot';
  view: string;
  spin: boolean;
  zoom: number;
  angle: number;
  reset: number;
  onReady: () => void;
  onDrag: () => void;
  onFailure: () => void;
};

const colors: Record<string, string> = {
  fins: '#e77c3f',
  nose: '#f08445',
  airframe: '#d4dde3',
  upper: '#eee8de',
  camera: '#384958',
  payload: '#e2a562',
  avionics: '#79cfdd',
  base: '#929da9',
  retrieval: '#ff872e',
  intake: '#63bdce',
  shooter: '#ebcb82',
  chassis: '#a3afba',
};
const offsets: Record<string, number> = {
  base: -0.7,
  fins: -0.39,
  airframe: -0.38,
  upper: 0.18,
  payload: 0.34,
  camera: 0.42,
  nose: 0.51,
};

function Assembly({ kind, view, spin, zoom, angle, onReady }: Props) {
  const { scene } = useGLTF('/models/' + kind + '.glb');
  const group = useRef<Group>(null);
  const invalidate = useThree((state) => state.invalidate);
  const rocket = kind === 'rocket';
  const focus = view === 'payload';
  const exploded = view === 'exploded';
  const meshes = useMemo(() => {
    const parts: Mesh[] = [];
    scene.traverse((part) => {
      if (part instanceof Mesh) {
        if (!part.geometry.attributes.normal) part.geometry.computeVertexNormals();
        parts.push(part);
      }
    });
    return parts;
  }, [scene]);
  useEffect(() => {
    onReady();
  }, [onReady]);
  useFrame((_, delta) => {
    if (!group.current) return;
    if (spin) group.current.rotation.y += Math.min(delta, 0.05) * 0.22;
    const scale = zoom * (focus ? 4.6 : exploded ? 0.63 : 1);
    const next = MathUtils.damp(group.current.scale.x, scale, 8, Math.min(delta, 0.05));
    group.current.scale.setScalar(Math.abs(scale - next) < 0.001 ? scale : next);
    if (group.current.scale.x !== scale || spin) invalidate();
  });
  return (
    <group rotation={rocket ? [0, 0, -0.63] : [0.35, -0.5, 0]}>
      <group rotation={[0, angle, 0]}>
        <group ref={group}>
          {meshes.map(({ name, geometry }) => {
            const selected = focus ? ['camera', 'payload', 'nose'].includes(name) : view === name;
            const dim = !rocket && view !== 'assembled' && !selected;
            const y = exploded ? (offsets[name] ?? 0) : focus ? -0.83 : 0;
            return (
              <mesh key={name} geometry={geometry} position={[0, y, 0]} visible={!focus || selected}>
                <meshStandardMaterial
                  color={dim ? '#52616c' : (colors[name] ?? '#ccd4d8')}
                  metalness={0.38}
                  roughness={0.36}
                  transparent={dim || name === 'camera'}
                  opacity={dim ? 0.16 : name === 'camera' ? 0.62 : 1}
                  depthWrite={!dim}
                />
              </mesh>
            );
          })}
        </group>
      </group>
    </group>
  );
}

function CameraReset({ reset }: { reset: number }) {
  const camera = useThree((state) => state.camera);
  useEffect(() => {
    camera.position.set(0, 0, 3.3);
    camera.lookAt(0, 0, 0);
  }, [camera, reset]);
  return null;
}

export default function AssemblyScene(props: Props) {
  return (
    <Canvas
      frameloop="demand"
      camera={{ position: [0, 0, 3.3], fov: 36 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) =>
        gl.domElement.addEventListener('webglcontextlost', props.onFailure, { once: true })
      }
    >
      <hemisphereLight args={['#f6f8ff', '#787c89', 1.65]} />
      <directionalLight position={[4, 5, 4]} intensity={3.1} color="#fff2df" />
      <directionalLight position={[-4, 2, -3]} intensity={4.5} color="#86cfff" />
      <directionalLight position={[1, -5, 1]} intensity={1.4} color="#ffd6b0" />
      <Suspense fallback={null}>
        <Assembly {...props} key={props.reset} />
      </Suspense>
      <CameraReset reset={props.reset} />
      <OrbitControls
        key={props.reset}
        makeDefault
        enablePan={false}
        enableZoom={false}
        onStart={props.onDrag}
      />
    </Canvas>
  );
}
