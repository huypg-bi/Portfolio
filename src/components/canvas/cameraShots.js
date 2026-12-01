import * as THREE from 'three';
import { isCompactViewport, MONITOR_OUTER, SCREEN } from './layout';

const UP = new THREE.Vector3(0, 1, 0);

/**
 * Tính vị trí camera sao cho khối `size` (rộng, cao) quanh điểm `focus`
 * nằm gọn trong vùng `region` của màn hình (tọa độ 0..1, gốc ở góc trên-trái).
 * Camera được tịnh tiến ngang/dọc (không xoay) để đặt chủ thể lệch tâm,
 * nhờ vậy màn hình 3D vẫn nhìn thẳng, không bị méo.
 */
function frame({ focus, size: [boxW, boxH], dir, region: [cx, cy, rw, rh], pull = 1 }, aspect, tan) {
  const direction = new THREE.Vector3(...dir).normalize();
  const distance = Math.max(boxW / (rw * 2 * tan * aspect), boxH / (rh * 2 * tan)) * pull;
  const viewH = 2 * distance * tan;
  const viewW = viewH * aspect;

  const target = new THREE.Vector3(...focus);
  const position = target.clone().addScaledVector(direction, distance);

  const right = new THREE.Vector3().crossVectors(UP, direction).normalize();
  const up = new THREE.Vector3().crossVectors(direction, right).normalize();
  const offset = right.multiplyScalar(-(cx - 0.5) * viewW).addScaledVector(up, (cy - 0.5) * viewH);

  return { position: position.add(offset), target: target.add(offset) };
}

const monitorFocus = SCREEN.center;
const monitorSize = [MONITOR_OUTER.width, MONITOR_OUTER.height];
const zoomSize = [SCREEN.width + 0.12, SCREEN.height + 0.12];

const WIDE = {
  hero: { focus: [-0.1, 0.75, 0], size: [5.8, 3.4], dir: [-0.3, 0.34, 1], region: [0.71, 0.53, 0.58, 0.76] },
  about: { focus: [0, 0.5, -0.3], size: [7.6, 4.2], dir: [0.75, 0.48, 0.9], region: [0.27, 0.55, 0.48, 0.74], pull: 1.2 },
  projects: { focus: monitorFocus, size: monitorSize, dir: [0, 0.05, 1], region: [0.74, 0.52, 0.48, 0.72] },
  contact: { focus: [0, 0.55, -0.6], size: [9.8, 5.4], dir: [0.4, 0.36, 1], region: [0.73, 0.52, 0.52, 0.8] },
  zoom: { focus: monitorFocus, size: zoomSize, dir: [0, 0, 1], region: [0.5, 0.5, 0.9, 0.84] },
};

const COMPACT = {
  hero: { focus: [-0.35, 0.8, 0], size: [5.2, 2.8], dir: [-0.2, 0.36, 1], region: [0.5, 0.27, 0.96, 0.34] },
  about: { focus: [0, 0.5, -0.3], size: [6.6, 4], dir: [0.6, 0.5, 1], region: [0.5, 0.27, 0.96, 0.36], pull: 1.1 },
  projects: { focus: monitorFocus, size: monitorSize, dir: [0, 0.06, 1], region: [0.5, 0.26, 0.97, 0.3] },
  contact: { focus: [0, 0.7, -0.5], size: [6.8, 4.6], dir: [0.3, 0.4, 1], region: [0.5, 0.28, 0.98, 0.4] },
  zoom: { focus: monitorFocus, size: zoomSize, dir: [0, 0, 1], region: [0.5, 0.48, 0.98, 0.7] },
};

export function getShots(width, height, fov) {
  const aspect = width / height;
  const tan = Math.tan(THREE.MathUtils.degToRad(fov) / 2);
  const preset = isCompactViewport(width, height) ? COMPACT : WIDE;
  return Object.fromEntries(Object.entries(preset).map(([name, shot]) => [name, frame(shot, aspect, tan)]));
}
