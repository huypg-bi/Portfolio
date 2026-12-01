'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import Voxels, { bitmapVoxels, box } from './Voxels';
import { getShots } from './cameraShots';
import { isCompactViewport } from './layout';
import { stage } from './sceneStore';

// Vật liệu phát sáng và không bị sương mù làm mờ.
const glow = (color, intensity = 0.5) => ({ emissive: color, emissiveIntensity: intensity, fog: false });
const solid = { fog: false };

/* ---------- Ký hiệu code dựng bằng voxel ---------- */
const OPEN_BRACE = ['..XX', '.X..', '.X..', 'X...', '.X..', '.X..', '..XX'];
const CLOSE_BRACE = OPEN_BRACE.map((row) => [...row].reverse().join(''));
const LESS = ['..X', '.X.', 'X..', '.X.', '..X'];
const SLASH = ['..X', '..X', '.X.', 'X..', 'X..'];
const GREATER = LESS.map((row) => [...row].reverse().join(''));

const braces = [
  ...bitmapVoxels(OPEN_BRACE, { size: 0.11, depth: 0.11, colors: { X: '#22d3ee' }, offset: [-0.38, 0, 0] }),
  ...bitmapVoxels(CLOSE_BRACE, { size: 0.11, depth: 0.11, colors: { X: '#22d3ee' }, offset: [0.38, 0, 0] }),
];

const tag = [
  ...bitmapVoxels(LESS, { size: 0.11, depth: 0.11, colors: { X: '#f472b6' }, offset: [-0.44, 0, 0] }),
  ...bitmapVoxels(SLASH, { size: 0.11, depth: 0.11, colors: { X: '#f472b6' }, offset: [0, 0, 0] }),
  ...bitmapVoxels(GREATER, { size: 0.11, depth: 0.11, colors: { X: '#f472b6' }, offset: [0.44, 0, 0] }),
];

/** Ký hiệu lắc nhẹ trái-phải để luôn đọc được. */
function Glyph({ items, color, phase = 0 }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.7 + phase) * 0.38;
  });
  return (
    <group ref={ref}>
      <Voxels items={items} material={glow(color, 0.55)} />
    </group>
  );
}

/* ---------- Chip vi xử lý 8-bit ---------- */
const chipBody = [
  box(0, 0, 0, 0.78, 0.78, 0.14, '#1e293b'),
  box(0, 0, 0.08, 0.56, 0.56, 0.03, '#334155'),
  box(-0.27, 0.27, 0.1, 0.07, 0.07, 0.03, '#e2e8f0'),
  ...[-0.27, -0.09, 0.09, 0.27].flatMap((t) => [
    box(t, 0.47, 0, 0.08, 0.18, 0.06, '#fbbf24'),
    box(t, -0.47, 0, 0.08, 0.18, 0.06, '#fbbf24'),
    box(0.47, t, 0, 0.18, 0.08, 0.06, '#fbbf24'),
    box(-0.47, t, 0, 0.18, 0.08, 0.06, '#fbbf24'),
  ]),
];
const chipCore = bitmapVoxels(['XX.XX', 'X.X.X', '.XXX.', 'X.X.X', 'XX.XX'], {
  size: 0.075,
  depth: 0.05,
  colors: { X: '#4ade80' },
  offset: [0, 0, 0.11],
});

function Chip() {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    ref.current.rotation.set(Math.sin(t * 0.5) * 0.3, Math.sin(t * 0.6) * 0.8, 0.2);
  });
  return (
    <group ref={ref}>
      <Voxels items={chipBody} material={solid} />
      <Voxels items={chipCore} material={glow('#4ade80', 0.9)} />
    </group>
  );
}

/* ---------- Khối rubik có tầng trên tự xoay ---------- */
const CELL = 0.24;
const FACES = [
  { axis: 0, side: 1, color: '#ef4444' },
  { axis: 0, side: -1, color: '#f97316' },
  { axis: 1, side: 1, color: '#f8fafc' },
  { axis: 1, side: -1, color: '#facc15' },
  { axis: 2, side: 1, color: '#22c55e' },
  { axis: 2, side: -1, color: '#3b82f6' },
];

function rubikLayers(layers) {
  return layers.flatMap((y) =>
    [-1, 0, 1].flatMap((x) =>
      [-1, 0, 1].flatMap((z) => {
        const cell = [x, y, z];
        const cube = [box(x * CELL, y * CELL, z * CELL, CELL * 0.96, CELL * 0.96, CELL * 0.96, '#0f172a')];
        FACES.forEach(({ axis, side, color }) => {
          if (cell[axis] !== side) return;
          const p = cell.map((v) => v * CELL);
          p[axis] += side * CELL * 0.49;
          const s = [CELL * 0.76, CELL * 0.76, CELL * 0.76];
          s[axis] = 0.03;
          cube.push(box(...p, ...s, color));
        });
        return cube;
      }),
    ),
  );
}

const rubikBottom = rubikLayers([-1, 0]);
const rubikTop = rubikLayers([1]);

function Rubik() {
  const ref = useRef(null);
  const top = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    ref.current.rotation.set(0.45, t * 0.45, 0.25);
    const turn = t / 1.8;
    const eased = THREE.MathUtils.smoothstep(turn % 1, 0.45, 0.9);
    top.current.rotation.y = (Math.floor(turn) + eased) * (Math.PI / 2);
  });
  return (
    <group ref={ref}>
      <Voxels items={rubikBottom} material={glow('#111827', 0.2)} />
      <group ref={top}>
        <Voxels items={rubikTop} material={glow('#111827', 0.2)} />
      </group>
    </group>
  );
}

function GlowCube({ color, size = 0.22 }) {
  const ref = useRef(null);
  useFrame((_, delta) => {
    ref.current.rotation.x += delta * 0.5;
    ref.current.rotation.y += delta * 0.7;
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} flatShading fog={false} />
    </mesh>
  );
}

/* Vị trí theo tọa độ màn hình (-1..1) ở góc nhìn About. */
const WIDE_LAYOUT = {
  braces: [-0.66, 0.5],
  tag: [-0.62, -0.62],
  chip: [-0.17, 0.4],
  rubik: [-0.84, -0.14],
  cubes: [
    [-0.9, 0.66],
    [-0.34, 0.7],
    [-0.14, -0.64],
    [-0.92, -0.74],
    [-0.28, -0.36],
  ],
};
const COMPACT_LAYOUT = {
  braces: [-0.45, 0.6],
  tag: [0.42, 0.28],
  chip: [0.55, 0.64],
  rubik: [-0.58, 0.24],
  cubes: [
    [-0.86, 0.45],
    [0.08, 0.72],
    [0.86, 0.46],
    [0.02, 0.2],
    [-0.15, 0.46],
  ],
};
const CUBE_COLORS = ['#22d3ee', '#a855f7', '#fbbf24', '#4ade80', '#f472b6'];
const DEPTH = 5.5;

export default function VoxelAccents() {
  const size = useThree((s) => s.size);
  const fov = useThree((s) => s.camera.fov);
  const root = useRef(null);
  const items = useRef([]);

  // Neo các vật thể trước camera của chặng About nên bố cục đúng với mọi tỉ lệ màn hình.
  const { positions, facing, scale } = useMemo(() => {
    const compact = isCompactViewport(size.width, size.height);
    const layout = compact ? COMPACT_LAYOUT : WIDE_LAYOUT;
    const { about } = getShots(size.width, size.height, fov);
    const matrix = new THREE.Matrix4().lookAt(about.position, about.target, new THREE.Vector3(0, 1, 0));
    const quaternion = new THREE.Quaternion().setFromRotationMatrix(matrix);
    const halfH = DEPTH * Math.tan(THREE.MathUtils.degToRad(fov) / 2);
    const halfW = halfH * (size.width / size.height);
    const place = ([x, y]) =>
      new THREE.Vector3(x * halfW, y * halfH, -DEPTH).applyQuaternion(quaternion).add(about.position);

    return {
      positions: [layout.braces, layout.tag, layout.chip, layout.rubik, ...layout.cubes].map(place),
      facing: quaternion,
      scale: compact ? 0.36 : Math.min(0.66, halfW / 4.4),
    };
  }, [size.width, size.height, fov]);

  useFrame(() => {
    const presence = stage.about * (1 - stage.projects) * (1 - stage.zoom);
    root.current.visible = presence > 0.01;
    if (!root.current.visible) return;
    items.current.forEach((item, i) => {
      if (!item) return;
      // Xuất hiện lần lượt.
      const appear = THREE.MathUtils.smoothstep(presence, i * 0.045, 0.55 + i * 0.045);
      item.scale.setScalar(Math.max(0.001, appear * scale));
    });
  });

  const models = [
    <Glyph key="braces" items={braces} color="#22d3ee" />,
    <Glyph key="tag" items={tag} color="#f472b6" phase={2} />,
    <Chip key="chip" />,
    <Rubik key="rubik" />,
    ...CUBE_COLORS.map((color, i) => <GlowCube key={`cube-${i}`} color={color} size={i % 2 ? 0.17 : 0.24} />),
  ];

  return (
    <group ref={root} visible={false}>
      {models.map((model, i) => (
        <group
          key={model.key}
          ref={(node) => {
            items.current[i] = node;
          }}
          position={positions[i]}
          quaternion={facing}
        >
          <Float speed={1.6 + (i % 3) * 0.4} rotationIntensity={0.35} floatIntensity={0.7}>
            {model}
          </Float>
        </group>
      ))}
    </group>
  );
}
