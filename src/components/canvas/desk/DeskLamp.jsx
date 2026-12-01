'use client';

import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { useScene } from '@/context/SceneContext';
import Voxels, { box } from '../Voxels';
import Swappable from '../Swappable';
import { stage } from '../sceneStore';

const X = -2.6;
const Z = -0.6;
const METAL = '#e11d48';
const METAL_DARK = '#9f1239';

/** Một đoạn tay đèn dựng từ các khối nhỏ xếp bậc giữa hai điểm. */
function segment([x1, y1], [x2, y2], steps = 10) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return box(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, Z, 0.11, 0.13, 0.11, i % 2 ? METAL : METAL_DARK);
  });
}

const HEAD = [X + 0.6, 1.98];

const parts = [
  box(X, 0.05, Z, 0.62, 0.1, 0.5, METAL_DARK),
  box(X, 0.13, Z, 0.42, 0.06, 0.34, METAL),
  ...segment([X, 0.2], [X - 0.28, 1.12]),
  box(X - 0.28, 1.15, Z, 0.19, 0.19, 0.19, '#475569'),
  ...segment([X - 0.2, 1.24], [HEAD[0] - 0.18, HEAD[1] + 0.08]),
  // Chao đèn xếp tầng
  box(HEAD[0], HEAD[1] + 0.13, Z, 0.3, 0.12, 0.3, METAL_DARK),
  box(HEAD[0] + 0.03, HEAD[1] + 0.02, Z, 0.48, 0.12, 0.46, METAL),
  box(HEAD[0] + 0.06, HEAD[1] - 0.09, Z, 0.64, 0.11, 0.6, METAL),
];

const OFF = new THREE.Color('#57534e');
const ON = new THREE.Color('#ffd27a');

export default function DeskLamp() {
  const { lampOn, toggleLamp } = useScene();
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);
  const target = useMemo(() => new THREE.Object3D(), []);
  const spot = useRef(null);
  const point = useRef(null);
  const bulb = useRef(null);
  const power = useRef(1);

  useFrame((_, delta) => {
    power.current = THREE.MathUtils.damp(power.current, lampOn ? 1 : 0, 12, delta);
    const p = power.current;
    spot.current.intensity = p * THREE.MathUtils.lerp(8, 34, stage.night);
    point.current.intensity = p * THREE.MathUtils.lerp(0.6, 4.5, stage.night);
    bulb.current.color.copy(OFF).lerp(ON, p);
  });

  return (
    <group>
      <group
        onClick={(e) => {
          e.stopPropagation();
          toggleLamp();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <Swappable name="lamp">
          <Voxels items={parts} castShadow receiveShadow />
        </Swappable>
        {/* Vùng bấm rộng hơn để dễ chạm trên điện thoại */}
        <mesh position={[X + 0.2, 1.1, Z]} visible={false}>
          <boxGeometry args={[1.3, 2.2, 0.7]} />
        </mesh>
      </group>
      <mesh position={[HEAD[0] + 0.06, HEAD[1] - 0.17, Z]}>
        <boxGeometry args={[0.44, 0.06, 0.4]} />
        <meshBasicMaterial ref={bulb} color={ON} toneMapped={false} />
      </mesh>
      <primitive object={target} position={[HEAD[0] + 0.9, 0, Z + 0.85]} />
      <spotLight ref={spot} position={[HEAD[0] + 0.1, HEAD[1] - 0.22, Z]} target={target} color="#ffb454" angle={0.95} penumbra={0.55} distance={9} decay={1.6} />
      <pointLight ref={point} position={[HEAD[0] + 0.15, HEAD[1] - 0.45, Z + 0.15]} color="#ffa23a" distance={5} decay={1.8} />
    </group>
  );
}
