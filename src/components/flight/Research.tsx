import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as T from 'three';
import { ease, Motion } from './story';

// Sampled upper and lower contours of the published peregrine profile drawing.
// Display geometry only. The streamlines illustrate flow and are not CFD output.
const profile = [
  [15, 54, 54],
  [18, 45, 57],
  [23, 39, 58],
  [31, 33, 58],
  [43, 27, 56],
  [60, 22, 51],
  [83, 16, 47],
  [110, 13, 43],
  [145, 12, 39],
  [180, 13, 38],
  [220, 18, 39],
  [260, 24, 41],
  [300, 31, 44],
  [340, 38, 48],
  [380, 46, 51],
  [405, 51, 54],
  [421, 55, 55],
];
const point = ([x, u, l]: number[], top: boolean) =>
  new T.Vector2((x - 218) / 203, (34 - (top ? u : l)) / 203);
const shape = new T.Shape([
  ...profile.map((v) => point(v, true)),
  ...profile
    .slice()
    .reverse()
    .map((v) => point(v, false)),
]);
const settings = { depth: 1.5, bevelEnabled: false };
function streamlines() {
  const positions: number[] = [],
    phase: number[] = [];
  for (let row = 0; row < 132; row++) {
    const side = row % 2 ? 1 : -1;
    const distance = 0.14 + 0.016 * (row % 66);
    for (let j = 0; j < 100; j++) {
      for (const k of [j, j + 1]) {
        const x = k * 0.056 - 2.8;
        const curve = Math.exp(-1.7 * (x + 0.22) ** 2);
        positions.push(
          x,
          side * (distance + 0.09 * curve) + 0.04 * curve,
          -1.3 + ((row * 23) % 67) * 0.021,
        );
        phase.push((row * 0.618) % 1);
      }
    }
  }
  const lines = new T.BufferGeometry();
  lines.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  lines.setAttribute('phase', new T.Float32BufferAttribute(phase, 1));
  return lines;
}
const vertexShader = `
attribute float phase;
varying float t;
varying float pos;
void main(){
 t=phase;
 pos=position.x;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
uniform float progress;
varying float t;
varying float pos;
void main(){
 float f=fract(pos*.35+t-progress);
 float trail=smoothstep(.49,1.,f);
 float fade=1.-smoothstep(1.1,2.8,abs(pos));
 gl_FragColor=vec4(mix(vec3(.32,.76,.94),vec3(1.,.68,.28),step(.92,t)),(.13+.72*trail)*fade);
}`;

export function Wind({ motion }: { motion: Motion }) {
  const ref = useRef<T.Group>(null!);
  const lines = useMemo(streamlines, []);
  const uniforms = useMemo(() => ({ progress: { value: 0 } }), []);
  useEffect(() => () => lines.dispose(), [lines]);
  useFrame(() => {
    const p = motion.progress;
    ref.current.visible = p >= 59 && p < 76;
    ref.current.rotation.set(
      0.38 * (1 - ease(p, 61, 69)),
      0.78 * (1 - ease(p, 60, 70)) - 0.48 * ease(p, 70, 76),
      0.08 * (1 - ease(p, 61, 68)) - 0.16 * ease(p, 70, 76),
    );
    uniforms.progress.value = (p - 59) * 0.24;
  });
  return (
    <group ref={ref}>
      <mesh position-z={-1.5}>
        <extrudeGeometry args={[shape, settings]} />
        <meshStandardMaterial color="#a9c4cf" metalness={0.67} roughness={0.3} />
      </mesh>
      <lineSegments geometry={lines}>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={T.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </lineSegments>
    </group>
  );
}

export function Specimen({ motion }: { motion: Motion }) {
  const map = useTexture('/images/young-dawgs/geometry-and-deformation.png');
  const ref = useRef<T.Group>(null!);
  const scan = useMemo(() => new T.Uniform(0), []);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => invalidate(), [invalidate]);
  useFrame(() => {
    const p = motion.progress;
    ref.current.visible = p >= 76 && p < 92;
    const turn = ease(p, 76, 91);
    ref.current.rotation.set(-0.26 + 0.38 * turn, 0.6 - 1.02 * turn, 0.08 - 0.16 * turn);
    scan.value = 1.22 - 1.44 * ease(p, 78, 89);
  });
  // The left panel is the undeformed outline. Offset copies give the lines
  // depth without inventing a volume or changing the reported deformation.
  return (
    <group ref={ref}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position-z={-0.012 * i}>
          <planeGeometry args={[1.7, 1.7]} />
          <shaderMaterial
            transparent
            depthWrite={false}
            uniforms={{ outline: { value: map }, layer: { value: i }, scan }}
            vertexShader="varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
            fragmentShader={`
              uniform sampler2D outline;
              uniform float layer;
              uniform float scan;
              varying vec2 v;
              void main(){
                // Sample only the original specimen boundary, clear of the plot title.
                vec2 uv=(vec2(111.,68.) + v*728.) / vec2(1800.,900.);
                float ink=1.-texture2D(outline,uv).r;
                float light=1.-smoothstep(0.,.12,abs(v.y-scan));
                vec3 tint=mix(vec3(.46,.76,.93),vec3(.96,.99,1.),light);
                gl_FragColor=vec4(tint,min(1.,ink*3.)/(1.+layer));
              }
            `}
          />
        </mesh>
      ))}
    </group>
  );
}
