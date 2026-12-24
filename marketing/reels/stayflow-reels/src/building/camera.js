import {Easing, interpolate} from "remotion";
import * as THREE from "three";

// time in seconds, position, target
const KEYS = [
  [0, [-0.2, 3.3, 3.5], [0, 2.4, 0]],
  [0.45, [-0.4, 3.4, 4.3], [0, 2.45, 0]],
  [2.4, [-7.4, 7, 23.6], [0, 4.7, 0]],
  [7.6, [-4.4, 6, 24.4], [0, 4.7, 0]],
  [10.1, [3.6, 7.6, 24.6], [0, 4.7, 0]],
  [12.3, [7.4, 8, 23.2], [0.1, 4.75, 0]],
  [15.0, [-6.8, 7.8, 23.4], [-0.1, 4.75, 0]],
  [17.4, [-2, 6.6, 25.4], [0, 4.8, 0]],
  [20.0, [0, 9.6, 27], [0, 10.2, 0]],
  [27.0, [3, 9.8, 28], [0, 10.2, 0]],
];
const times = KEYS.map((k) => k[0]);
const ease = {easing: Easing.inOut(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp"};
export const FOV = 38;
export const cameraAt = (t) => {
  const at = (part) => [0, 1, 2].map((i) => interpolate(t, times, KEYS.map((k) => k[part][i]), ease));
  return {position: at(1), target: at(2)};
};
const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
export const project = (t, point) => {
  const {position, target} = cameraAt(t);
  cam.position.set(...position);
  cam.lookAt(...target);
  cam.updateMatrixWorld();
  const v = new THREE.Vector3(...point).project(cam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (-v.y * 0.5 + 0.5) * 1920};
};
