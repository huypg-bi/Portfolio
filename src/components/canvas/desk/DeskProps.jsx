'use client';

import { useMemo } from 'react';
import Voxels, { bitmapVoxels, box } from '../Voxels';
import Swappable from '../Swappable';
import { Steam } from '../PixelParticles';
import { codeTexture, mousepadTexture } from '../pixelTextures';

/* ---------- Chuột + lót chuột ---------- */
const MX = 1.38;
const MZ = 0.68;

const mouse = [
  box(MX, 0.065, MZ + 0.03, 0.25, 0.09, 0.3, '#e2e8f0'),
  box(MX, 0.045, MZ - 0.14, 0.25, 0.05, 0.08, '#cbd5e1'),
  box(MX - 0.066, 0.12, MZ - 0.05, 0.11, 0.03, 0.14, '#f8fafc'),
  box(MX + 0.066, 0.12, MZ - 0.05, 0.11, 0.03, 0.14, '#f8fafc'),
  box(MX, 0.14, MZ - 0.05, 0.035, 0.04, 0.08, '#22d3ee'),
  box(MX, 0.12, MZ + 0.11, 0.12, 0.02, 0.08, '#a855f7'),
  // Dây chuột xếp khối
  box(MX, 0.03, MZ - 0.26, 0.035, 0.035, 0.18, '#334155'),
  box(MX - 0.08, 0.03, MZ - 0.34, 0.18, 0.035, 0.035, '#334155'),
  box(MX - 0.17, 0.03, MZ - 0.58, 0.035, 0.035, 0.5, '#334155'),
];

function MouseSet() {
  const pad = useMemo(() => mousepadTexture(), []);
  return (
    <group>
      <mesh position={[MX, 0.008, MZ]} receiveShadow>
        <boxGeometry args={[0.8, 0.016, 0.78]} />
        <meshStandardMaterial map={pad} roughness={0.95} />
      </mesh>
      <Swappable name="mouse">
        <Voxels items={mouse} castShadow receiveShadow />
      </Swappable>
    </group>
  );
}

/* ---------- Cốc cà phê ---------- */
const CX = -1.78;
const CZ = 0.62;
const CUP = '#f1f5f9';

const mug = [
  box(CX, 0.02, CZ, 0.62, 0.03, 0.62, '#475569'), // đế lót
  box(CX, 0.07, CZ, 0.32, 0.07, 0.32, CUP),
  box(CX, 0.27, CZ + 0.17, 0.32, 0.36, 0.07, CUP),
  box(CX, 0.27, CZ - 0.17, 0.32, 0.36, 0.07, CUP),
  box(CX - 0.17, 0.27, CZ, 0.07, 0.36, 0.32, CUP),
  box(CX + 0.17, 0.27, CZ, 0.07, 0.36, 0.32, CUP),
  box(CX, 0.39, CZ, 0.29, 0.03, 0.29, '#5b341b'), // cà phê
  // Quai cốc
  box(CX - 0.26, 0.36, CZ, 0.12, 0.07, 0.09, CUP),
  box(CX - 0.31, 0.27, CZ, 0.07, 0.17, 0.09, CUP),
  box(CX - 0.26, 0.18, CZ, 0.12, 0.07, 0.09, CUP),
  // Hình trái tim pixel
  ...bitmapVoxels(['X.X', 'XXX', '.X.'], {
    size: 0.055,
    depth: 0.025,
    colors: { X: '#f43f5e' },
    offset: [CX, 0.27, CZ + 0.215],
  }),
];

function CoffeeMug() {
  return (
    <group>
      <Swappable name="mug">
        <Voxels items={mug} castShadow receiveShadow />
      </Swappable>
      <Steam position={[CX, 0.46, CZ]} />
    </group>
  );
}

/* ---------- Chậu xương rồng ---------- */
const KX = 1.95;
const KZ = -0.55;
const LEAF = '#22c55e';
const LEAF_DARK = '#15803d';

const cactus = [
  box(KX, 0.11, KZ, 0.34, 0.22, 0.34, '#c2410c'),
  box(KX, 0.26, KZ, 0.44, 0.09, 0.44, '#ea580c'),
  box(KX, 0.31, KZ, 0.32, 0.03, 0.32, '#451a03'),
  box(KX, 0.62, KZ, 0.18, 0.6, 0.18, LEAF),
  box(KX, 0.96, KZ, 0.12, 0.09, 0.12, LEAF),
  // Nhánh trái
  box(KX - 0.16, 0.55, KZ, 0.16, 0.1, 0.12, LEAF_DARK),
  box(KX - 0.22, 0.69, KZ, 0.11, 0.22, 0.12, LEAF_DARK),
  // Nhánh phải
  box(KX + 0.16, 0.67, KZ, 0.16, 0.1, 0.12, LEAF_DARK),
  box(KX + 0.22, 0.79, KZ, 0.11, 0.18, 0.12, LEAF_DARK),
  // Hoa
  box(KX, 1.04, KZ, 0.09, 0.07, 0.09, '#f472b6'),
  // Gai
  ...[0.42, 0.58, 0.74, 0.88].flatMap((y, i) => [
    box(KX + (i % 2 ? 0.04 : -0.04), y, KZ + 0.095, 0.025, 0.025, 0.025, '#fef9c3'),
  ]),
];

function Cactus() {
  return (
    <Swappable name="cactus">
      <Voxels items={cactus} castShadow receiveShadow />
    </Swappable>
  );
}

/* ---------- Sách và tablet hiển thị code ---------- */
const books = [
  box(2.72, 0.06, 0.55, 0.74, 0.12, 0.54, '#2563eb'),
  box(2.74, 0.065, 0.555, 0.74, 0.07, 0.55, '#e2e8f0'),
  box(2.68, 0.17, 0.53, 0.68, 0.1, 0.5, '#9333ea', [0, 0.14, 0]),
  box(2.71, 0.26, 0.54, 0.56, 0.08, 0.42, '#f59e0b', [0, -0.1, 0]),
];

function BooksAndTablet() {
  const code = useMemo(() => codeTexture(), []);
  return (
    <group>
      <Voxels items={books} castShadow receiveShadow />
      <group position={[2.72, 0, -0.35]} rotation={[0, -0.42, 0]}>
        <mesh position={[0, 0.54, 0]} castShadow>
          <boxGeometry args={[0.76, 0.98, 0.1]} />
          <meshStandardMaterial color="#1e293b" flatShading />
        </mesh>
        <mesh position={[0, 0.54, 0.056]}>
          <planeGeometry args={[0.66, 0.88]} />
          <meshBasicMaterial map={code} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.03, -0.05]} castShadow>
          <boxGeometry args={[0.5, 0.06, 0.34]} />
          <meshStandardMaterial color="#334155" flatShading />
        </mesh>
      </group>
    </group>
  );
}

export default function DeskProps() {
  return (
    <group>
      <MouseSet />
      <CoffeeMug />
      <Cactus />
      <BooksAndTablet />
    </group>
  );
}
