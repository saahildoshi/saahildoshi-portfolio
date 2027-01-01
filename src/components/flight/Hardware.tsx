import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as T from 'three';
import { Motion, ease } from './story';

// Isolate the wheel face in the team CAD until the camera clears its side plate.
const wheelCut = [new T.Plane(new T.Vector3(-1, 0, 0), 0.071)];
const paint: Record<string, string> = {
  fins: '#d25328',
  base: '#b7b8b2',
  airframe: '#a13322',
  upper: '#d0c7b5',
  avionics: '#e5aa67',
  payload: '#d89a59',
  camera: '#5b7180',
  nose: '#d26b32',
  chassis: '#71818e',
  drivetrain: '#293641',
  descorer: '#ffb52c',
  intake: '#72b5bf',
  electronics: '#7a988e',
  shooter: '#e79247',
};
const shifts: Record<string, number> = {
  base: -0.48,
  fins: -0.32,
  airframe: -0.25,
  upper: 0.095,
  payload: 0.138,
  camera: 0.18,
  nose: 0.23,
};
const robotOffsets: Record<string, number[]> = {
  descorer: [0, 0.15, 0.34],
  intake: [0, 0.08, 0.16],
  electronics: [0, 0.41, 0],
  drivetrain: [0, -0.25, 0],
  shooter: [0, 0.16, -0.36],
};
type Props = { motion: Motion; robot?: boolean; ready: () => void };

function useParts(url: string) {
  const { scene } = useGLTF(url);
  return useMemo(() => {
    const parts: T.Mesh[] = [];
    scene.traverse((mesh) => {
      if (!(mesh instanceof T.Mesh)) return;
      if (!mesh.geometry.attributes.normal) mesh.geometry.computeVertexNormals();
      parts.push(mesh);
    });
    return parts;
  }, [scene]);
}

export function Hardware({ motion, robot = false, ready }: Props) {
  const parts = useParts(robot ? '/models/robot.glb?v=3' : '/models/rocket.glb?v=3');
  const group = useRef<T.Group>(null!);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    ready();
    invalidate();
  }, [ready, invalidate]);
  useFrame(() => {
    const p = motion.progress;
    group.current.visible = robot ? p >= 38 && p < 59 : p < 31;
    if (!group.current.visible) return;
    const expand = robot ? ease(p, 42, 47) - ease(p, 47, 51) : ease(p, 7, 18);
    const reveal = ease(p, 4, 8) - ease(p, 13, 17);
    for (const item of group.current.children) {
      const mesh = item.children[0] as T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>;
      const name = mesh.name;
      if (robot) {
        const [x, y, z] = robotOffsets[name] || [0, 0, 0];
        // The inner mesh keeps the quantized GLB's scale and origin.
        const enter = 1 - ease(p, 40.2, 43.8);
        item.position.set(x * expand, y * expand, z * expand);
        if (name !== 'shooter') item.position.x -= enter * 1.45;
        mesh.visible = name === 'shooter' || p > 40.2;
        if (name === 'shooter') {
          wheelCut[0].constant = 0.071 + ease(p, 40.4, 43.5) * 0.55;
          mesh.material.clippingPlanes = wheelCut;
        }
        const highlight = ease(p, 50, 53);
        mesh.material.color
          .set(paint[name])
          .multiplyScalar(name === 'descorer' ? 1 : 1 - 0.71 * highlight);
      } else {
        // Slide the rest of the rocket clear before looking back into the threads.
        item.position.y = (shifts[name] || 0) * expand - ease(p, 24, 30.8) * 0.82;
        if (name === 'airframe' || name === 'upper') mesh.material.wireframe = p > 7.2 && p < 13.5;
        if (name === 'airframe' || name === 'upper') {
          mesh.material.opacity = 1 - 0.83 * reveal;
          mesh.material.depthWrite = reveal < 0.01;
        }
      }
    }
  });
  return (
    <group ref={group} dispose={null}>
      {parts
        .filter(({ name }) => name !== 'nose')
        .map(({ name, geometry, position, scale }) => (
          <group key={name}>
            <mesh geometry={geometry} name={name} position={position} scale={scale}>
              <meshStandardMaterial
                color={paint[name]}
                vertexColors={!!geometry.attributes.color}
                metalness={name === 'descorer' ? 0.12 : 0.46}
                roughness={name === 'upper' ? 0.41 : 0.35}
                transparent={['camera', 'upper', 'airframe'].includes(name)}
                opacity={name === 'camera' ? 0.56 : 1}
                side={robot ? T.FrontSide : T.DoubleSide}
              />
            </mesh>
          </group>
        ))}
    </group>
  );
}

export function Cone({ motion }: { motion: Motion }) {
  const [part] = useParts('/models/ranch-nose.glb');
  const mesh = useRef<T.Mesh>(null!);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => invalidate(), [invalidate]);
  useFrame(() => {
    const p = motion.progress;
    // Carry the threaded model all the way from the pad to the close-up.
    mesh.current.visible = p < 38;
    mesh.current.position.y = shifts.nose * ease(p, 7, 18);
    mesh.current.rotation.y = ease(p, 24, 34) * 2.7;
  });
  return (
    <mesh ref={mesh} geometry={part.geometry} dispose={null}>
      <meshStandardMaterial color="#c16b38" roughness={0.31} metalness={0.48} side={T.DoubleSide} />
    </mesh>
  );
}
