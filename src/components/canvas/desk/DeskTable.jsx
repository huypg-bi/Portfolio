'use client';

import { useMemo } from 'react';
import Voxels, { box } from '../Voxels';
import Swappable from '../Swappable';
import { woodTexture } from '../pixelTextures';
import { FLOOR_Y } from '../layout';

const TOP = { width: 6.7, height: 0.2, depth: 2.75, z: -0.02 };
const LEG_HEIGHT = -TOP.height - FLOOR_Y;
const LEG_Y = FLOOR_Y + LEG_HEIGHT / 2;

const frame = [
  // Nẹp cạnh mặt bàn
  box(0, -0.13, TOP.z + TOP.depth / 2 + 0.03, TOP.width + 0.12, 0.2, 0.07, '#6f4124'),
  box(-TOP.width / 2 - 0.03, -0.13, TOP.z, 0.07, 0.2, TOP.depth, '#6f4124'),
  box(TOP.width / 2 + 0.03, -0.13, TOP.z, 0.07, 0.2, TOP.depth, '#6f4124'),
  // Chân bàn
  ...[-3.05, 3.05].flatMap((x) =>
    [-1.15, 1.1].flatMap((z) => [
      box(x, LEG_Y, z, 0.22, LEG_HEIGHT, 0.22, '#334155'),
      box(x, FLOOR_Y + 0.05, z, 0.32, 0.1, 0.32, '#1e293b'),
    ]),
  ),
  box(0, -0.75, -1.15, 6, 0.16, 0.12, '#334155'),
  // Hộc tủ bên trái
  box(-2.35, -0.72, 0.05, 1.15, 1.02, 2.2, '#8a5230'),
  ...[-0.46, -0.96].flatMap((y) => [
    box(-2.35, y, 1.17, 1.02, 0.42, 0.05, '#a86b3c'),
    box(-2.35, y + 0.05, 1.22, 0.36, 0.07, 0.06, '#fbbf24'),
  ]),
];

export default function DeskTable() {
  const wood = useMemo(() => woodTexture({ width: 128, height: 48, planks: 6 }), []);

  return (
    <Swappable name="desk">
      <group>
        <mesh position={[0, -TOP.height / 2, TOP.z]} castShadow receiveShadow>
          <boxGeometry args={[TOP.width, TOP.height, TOP.depth]} />
          <meshStandardMaterial map={wood} roughness={0.75} flatShading />
        </mesh>
        <Voxels items={frame} castShadow receiveShadow />
      </group>
    </Swappable>
  );
}
