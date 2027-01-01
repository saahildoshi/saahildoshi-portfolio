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
      portrait ? -0.7 : wide ? -1.34 : -1.235,
      portrait ? Math.max(2.45, 1.63 / aspect) : Math.max(0.91, 2.33 / aspect),
      0,
      -0.09,
    ],
    [7, 0, -0.86, 0, 0.46, 1, -1.15, 0.49, 0, 0],
    [12, 0, 0.04, 0, -0.25, 1.95, -1.45, 0.46, 0, 0],
    [17, 0, 0.85, 0, -0.2, 2.6, -0.74, fit(0.82), x, y],
    [23, 0, 0.979, 0, -0.32, 3.18, -0.86, fit(0.61), x, y],
    [29, 0, 0.99, 0, -0.24, 3.55, -1.04, fit(0.57), x, y],
    [32, 0, 1.16, 0, -0.73, 0.4, -0.74, fit(0.245), x, y],
    [34, 0, 1.14, 0, -1.18, 0.1, -0.55, fit(0.205), x, y],
    [36, 0, 1.105, 0, -Math.PI / 2, 0, 0, 0.107, 0, 0],
    [38, 0, 1.105, 0, -Math.PI / 2, 0, 0, 0.012, 0, 0],
  ];
}
function robotShots(aspect: number, portrait: boolean): Shot[] {
  const x = portrait ? 0 : 0.19,
    y = portrait ? 0.25 : 0;
  const fit = portrait ? Math.max(2.75, 1.4 / aspect) : Math.max(1, 1.56 / aspect);
  return [
    [38, 0.069, -0.081, -0.337, 0, -Math.PI / 2, 0, 0.035, 0, 0],
    [40, 0.069, -0.081, -0.337, 0, -Math.PI / 2, 0, 0.33, 0, 0],
    [43, 0.02, -0.06, -0.23, 0.3, -1.19, 0, 1.45 * fit, x, y],
    [47, 0, 0, 0, 0.72, -0.49, 0, 2 * fit, x, y],
    [51, 0, -0.045, 0.12, 0.66, 0.58, 0, 1.64 * fit, x, y],
    [53, 0, -0.13, 0.39, 0.43, 0.42, 0, 1.01 * fit, x, y],
    [57, 0, -0.13, 0.39, 0.32, 0.26, 0, 1.01 * fit, x, y],
    [60, 0, -0.2, 0.57, 0.02, 0, 0, 0.06, 0, 0],
  ];
}

const q = (s: Shot) => new Quaternion().setFromEuler(new Euler(s[4], s[5], s[6], 'ZXY'));
export function director(aspect: number, portrait: boolean) {
  const sets = [shots(aspect, portrait), robotShots(aspect, portrait)];
  const pivot = new Vector3(),
    rotation = new Quaternion();
  return (p: number, camera: PerspectiveCamera, hover: number) => {
    const keys = sets[Number(p >= 38)];
    let i = 1;
    while (i < keys.length - 1 && keys[i][0] < p) i++;
    const a = keys[i - 1],
      b = keys[i],
      t = ease(p, a[0], b[0]);
    const mix = (n: number) => a[n] + (b[n] - a[n]) * t;
    pivot.set(mix(1), mix(2), mix(3));
    rotation.slerpQuaternions(q(a), q(b), t).invert();
    const fov = 36 + 9 * (ease(p, 2, 8) - ease(p, 12, 17)) + 8 * (ease(p, 33, 37) - ease(p, 39, 45));
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    const height = Math.exp(Math.log(a[7]) * (1 - t) + Math.log(b[7]) * t);
    camera.position
      .set(-mix(8) * height * aspect, -mix(9) * height, height / (2 * Math.tan((fov * Math.PI) / 360)))
      .applyQuaternion(rotation)
      .add(pivot);
    camera.quaternion.copy(rotation);
    camera.rotateY(hover * 0.014);
  };
}
