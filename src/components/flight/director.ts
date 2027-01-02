import { Euler, PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { ease } from './story';

// Scroll %, pivot in CAD space, viewing angles, frame height, screen offsets.
type Shot = [number, number, number, number, number, number, number, number, number, number];

function shots(aspect: number, portrait: boolean): Shot[] {
  const x = portrait ? 0 : 0.19,
    y = portrait ? 0.245 : 0;
  const fit = (height: number) =>
    portrait ? height * Math.max(2.6, 1.36 / aspect) : height * Math.max(1, 1.53 / aspect);
  const wide = aspect > 2;
  return [
    [
      0,
      0,
      0,
      0,
      0.02,
      0.37,
      portrait ? -Math.min(1.16, 0.45 + aspect * 0.54) : wide ? -1.34 : -1.235,
      portrait ? Math.max(2.32, 3.83 - aspect * 1.12, 1.67 / aspect) : Math.max(1.07, 2.45 / aspect),
      0,
      portrait ? -0.09 : -0.055,
    ],
    [6, 0, -0.78, 0, 0.46, 1, -1.15, 0.63, 0, 0],
    [12, 0, 0.04, 0, -0.25, 1.95, -1.45, 0.58, 0, 0],
    [17, 0, 0.85, 0, -0.2, 2.6, -0.74, fit(0.82), x, y],
    [23, 0, 0.979, 0, -0.32, 3.18, -0.86, fit(0.61), x, y],
    [26, 0, 1.108, 0, -0.24, 3.55, -1.04, fit(0.4), x, y],
    [30, 0, 1.16, 0, -0.73, 4.05, -0.74, fit(0.245), x, y],
    [34, 0, 1.14, 0, -1.18, 4.38, -0.55, fit(0.205), x, y],
    [36, 0, 1.105, 0, -Math.PI / 2, 4.53, 0, 0.107, 0, 0],
    [38, 0, 1.105, 0, -Math.PI / 2, 4.6, 0, 0.041, 0, 0],
  ];
}
function robotShots(aspect: number, portrait: boolean): Shot[] {
  const x = portrait ? 0 : 0.19,
    y = portrait ? 0.25 : 0;
  const fit = portrait ? Math.max(2.75, 1.4 / aspect) : Math.max(1, 1.56 / aspect);
  return [
    [38, 0.069, -0.081, -0.337, 0, -Math.PI / 2, 0, 0.14, 0, 0],
    [40, 0.069, -0.081, -0.337, 0, -Math.PI / 2, 0, 0.33, 0, 0],
    [43, 0.02, -0.06, -0.23, 0.3, -1.19, 0, 1.54 * fit, x, y],
    [47, 0, 0, 0, 0.72, -0.49, 0, 2 * fit, x, y],
    [51, 0, -0.045, 0.12, 0.66, 0.58, 0, 1.64 * fit, x, y],
    [53, 0, -0.13, 0.39, 0.43, 0.42, 0, 1.01 * fit, x, y],
    [57, 0, -0.194, 0.51, 0.32, 0.15, 0, (portrait ? 1.01 : 0.9) * fit, x, y],
    [60, 0, -0.2, 0.57, 0.02, 0, 0, 0.24, 0, 0],
  ];
}

// Shape-preserving cubic interpolation. Adjacent spans share a velocity.
// A turn or a hold flattens just that channel, without stopping the whole camera.
function path(keys: Shot[]) {
  const values = keys.map((key) => key.map((v, j) => (j === 7 ? Math.log(v) : v)));
  const tangents = values.map((key, i) =>
    key.map((value, j) => {
      if (!i || i === keys.length - 1) return 0;
      const prev = values[i - 1],
        next = values[i + 1];
      const left = (value - prev[j]) / (key[0] - prev[0]);
      const right = (next[j] - value) / (next[0] - key[0]);
      return left * right > 0 ? (2 * left * right) / (left + right) : 0;
    }),
  );
  const frame = new Float64Array(10);
  return (p: number) => {
    let i = 1;
    while (i < keys.length - 1 && keys[i][0] < p) i++;
    const a = values[i - 1],
      b = values[i],
      duration = b[0] - a[0];
    const t = Math.min(1, Math.max(0, (p - a[0]) / duration));
    const blend = t * t * (3 - 2 * t);
    for (let j = 1; j < frame.length; j++) {
      frame[j] =
        a[j] +
        (b[j] - a[j]) * blend +
        t * (1 - t) * duration * ((1 - t) * tangents[i - 1][j] - t * tangents[i][j]);
    }
    return frame;
  };
}

export function director(aspect: number, portrait: boolean) {
  const rocket = path(shots(aspect, portrait)),
    robot = path(robotShots(aspect, portrait));
  const pivot = new Vector3(),
    rotation = new Quaternion(),
    angles = new Euler();
  return (p: number, camera: PerspectiveCamera, hover: number) => {
    const frame = p < 38 ? rocket(p) : robot(p);
    pivot.set(frame[1], frame[2], frame[3]);
    rotation.setFromEuler(angles.set(frame[4], frame[5], frame[6], 'ZXY')).invert();
    const fov = 36 + 9 * (ease(p, 2, 8) - ease(p, 12, 17)) + 8 * (ease(p, 33, 37) - ease(p, 39, 45));
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    const height = Math.exp(frame[7]);
    camera.position
      .set(
        -frame[8] * height * aspect,
        -frame[9] * height,
        height / (2 * Math.tan((fov * Math.PI) / 360)),
      )
      .applyQuaternion(rotation)
      .add(pivot);
    camera.quaternion.copy(rotation);
    camera.rotateY(hover * 0.014);
  };
}
