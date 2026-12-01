'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Voxels, { box } from './Voxels';
import { posterTexture, skyTexture, wallTexture, woodTexture } from './pixelTextures';
import { FLOOR_Y, WALL_Z } from './layout';
import { stage } from './sceneStore';

const ROOM = { width: 11.8, depth: 6.6, height: 5.8 };
const FLOOR_Z = WALL_Z + ROOM.depth / 2;

const WIN = { x: -3.15, y: 1.95, w: 1.9, h: 1.55 };
const FRAME = '#e2e8f0';
const POSTER = { x: 1.35, y: 2.95 };

const decor = [
  // Khung cửa sổ
  box(WIN.x, WIN.y + WIN.h / 2 + 0.06, WALL_Z + 0.08, WIN.w + 0.24, 0.12, 0.16, FRAME),
  box(WIN.x, WIN.y - WIN.h / 2 - 0.08, WALL_Z + 0.12, WIN.w + 0.36, 0.16, 0.24, FRAME),
  box(WIN.x - WIN.w / 2 - 0.06, WIN.y, WALL_Z + 0.08, 0.12, WIN.h, 0.16, FRAME),
  box(WIN.x + WIN.w / 2 + 0.06, WIN.y, WALL_Z + 0.08, 0.12, WIN.h, 0.16, FRAME),
  box(WIN.x, WIN.y, WALL_Z + 0.07, 0.07, WIN.h, 0.08, FRAME),
  box(WIN.x, WIN.y, WALL_Z + 0.07, WIN.w, 0.07, 0.08, FRAME),
  // Khung poster
  box(POSTER.x, POSTER.y, WALL_Z + 0.03, 0.96, 1.16, 0.06, '#0f172a'),
  // Kệ treo tường
  box(3.35, 1.75, WALL_Z + 0.27, 2.1, 0.12, 0.54, '#8a5230'),
  box(2.55, 1.58, WALL_Z + 0.14, 0.1, 0.24, 0.28, '#334155'),
  box(4.15, 1.58, WALL_Z + 0.14, 0.1, 0.24, 0.28, '#334155'),
  ...[
    ['#ef4444', 2.55, 0.5],
    ['#22d3ee', 2.72, 0.62],
    ['#fbbf24', 2.89, 0.44],
    ['#a855f7', 3.06, 0.56],
  ].map(([c, x, h]) => box(x, 1.81 + h / 2, WALL_Z + 0.27, 0.14, h, 0.38, c)),
  // Máy chơi game cầm tay trên kệ
  box(3.55, 2.08, WALL_Z + 0.27, 0.38, 0.54, 0.16, '#94a3b8'),
  box(3.55, 2.18, WALL_Z + 0.36, 0.28, 0.22, 0.03, '#84cc16'),
  box(3.48, 1.95, WALL_Z + 0.36, 0.1, 0.035, 0.03, '#1e293b'),
  box(3.48, 1.95, WALL_Z + 0.36, 0.035, 0.1, 0.03, '#1e293b'),
  box(3.65, 1.95, WALL_Z + 0.36, 0.055, 0.055, 0.03, '#e11d48'),
  // Cây nhỏ trên kệ
  box(4.12, 1.93, WALL_Z + 0.27, 0.26, 0.24, 0.26, '#f1f5f9'),
  box(4.12, 2.15, WALL_Z + 0.27, 0.4, 0.2, 0.3, '#16a34a'),
  box(4.05, 2.31, WALL_Z + 0.27, 0.18, 0.18, 0.18, '#22c55e'),
  // Thảm
  box(0.1, FLOOR_Y + 0.025, 1.1, 4.8, 0.05, 2.9, '#312e81'),
  box(0.1, FLOOR_Y + 0.035, 1.1, 4.3, 0.05, 2.4, '#4338ca'),
  box(0.1, FLOOR_Y + 0.045, 1.1, 3.8, 0.05, 1.9, '#312e81'),
  // Vỏ máy tính dưới bàn
  box(2.35, FLOOR_Y + 0.72, -0.35, 0.72, 1.36, 1.35, '#1e293b'),
  box(2.35, FLOOR_Y + 0.72, 0.335, 0.6, 1.22, 0.03, '#0f172a'),
  box(2.35, FLOOR_Y + 1.28, 0.36, 0.1, 0.06, 0.02, '#f8fafc'),
  // Đế tường
  box(0, FLOOR_Y + 0.12, WALL_Z + 0.04, ROOM.width, 0.24, 0.08, '#1e293b'),
];

/** Dải LED: mờ vào ban ngày, rực màu cyberpunk khi về đêm. */
const LEDS = [
  { p: [0, FLOOR_Y + 0.28, WALL_Z + 0.09], s: [ROOM.width, 0.06, 0.05], c: '#22d3ee' },
  { p: [0, FLOOR_Y + ROOM.height - 0.12, WALL_Z + 0.05], s: [ROOM.width, 0.08, 0.08], c: '#a855f7' },
  { p: [-ROOM.width / 2 + 0.08, FLOOR_Y + ROOM.height / 2, WALL_Z + 0.05], s: [0.07, ROOM.height, 0.07], c: '#22d3ee' },
  { p: [ROOM.width / 2 - 0.08, FLOOR_Y + ROOM.height / 2, WALL_Z + 0.05], s: [0.07, ROOM.height, 0.07], c: '#a855f7' },
  { p: [0, -0.24, -1.36], s: [6.4, 0.07, 0.07], c: '#a855f7' },
  { p: [3.35, 1.67, WALL_Z + 0.52], s: [2.0, 0.04, 0.04], c: '#22d3ee' },
  // LED mặt trước vỏ máy tính
  { p: [2.13, FLOOR_Y + 0.7, 0.36], s: [0.05, 1.0, 0.02], c: '#22d3ee' },
  { p: [2.57, FLOOR_Y + 0.7, 0.36], s: [0.05, 1.0, 0.02], c: '#a855f7' },
];

const LED_LIGHTS = [
  { p: [-4.4, -1.1, -1.6], c: '#22d3ee', power: 9 },
  { p: [4.6, 2.9, -1.5], c: '#a855f7', power: 9 },
  { p: [0, -0.65, -1.0], c: '#a855f7', power: 5 },
];

const dim = new THREE.Color();

function NeonLeds() {
  const materials = useRef([]);
  const lights = useRef([]);

  useFrame(({ clock }) => {
    const pulse = 0.92 + Math.sin(clock.elapsedTime * 2) * 0.08;
    LEDS.forEach((led, i) => {
      const material = materials.current[i];
      if (!material) return;
      dim.set(led.c).multiplyScalar(0.28);
      material.color.set(led.c).lerp(dim, 1 - stage.night);
    });
    LED_LIGHTS.forEach((light, i) => {
      if (lights.current[i]) lights.current[i].intensity = light.power * stage.night * pulse;
    });
  });

  return (
    <group>
      {LEDS.map((led, i) => (
        <mesh key={led.p.join()} position={led.p} raycast={() => null}>
          <boxGeometry args={led.s} />
          <meshBasicMaterial
            ref={(m) => {
              materials.current[i] = m;
            }}
            toneMapped={false}
          />
        </mesh>
      ))}
      {LED_LIGHTS.map((light, i) => (
        <pointLight
          key={light.p.join()}
          ref={(l) => {
            lights.current[i] = l;
          }}
          position={light.p}
          color={light.c}
          intensity={0}
          distance={7}
          decay={1.7}
        />
      ))}
    </group>
  );
}

function WindowSky() {
  const [day, night] = useMemo(() => [skyTexture(false), skyTexture(true)], []);
  const nightMaterial = useRef(null);

  useFrame(() => {
    nightMaterial.current.opacity = stage.night;
  });

  return (
    <group position={[WIN.x, WIN.y, WALL_Z]}>
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[WIN.w, WIN.h]} />
        <meshBasicMaterial map={day} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.018]}>
        <planeGeometry args={[WIN.w, WIN.h]} />
        <meshBasicMaterial ref={nightMaterial} map={night} transparent opacity={0} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function VoxelRoom() {
  const textures = useMemo(
    () => ({
      floor: woodTexture({
        width: 128,
        height: 96,
        planks: 12,
        colors: ['#5d4a5e', '#665267', '#554356', '#614d62'],
      }),
      wall: wallTexture(),
      poster: posterTexture(),
    }),
    [],
  );

  return (
    <group>
      <mesh position={[0, FLOOR_Y - 0.15, FLOOR_Z]} receiveShadow>
        <boxGeometry args={[ROOM.width, 0.3, ROOM.depth]} />
        <meshStandardMaterial map={textures.floor} roughness={0.9} />
      </mesh>
      <mesh position={[0, FLOOR_Y + ROOM.height / 2 - 0.15, WALL_Z - 0.15]}>
        <boxGeometry args={[ROOM.width, ROOM.height + 0.3, 0.3]} />
        <meshStandardMaterial map={textures.wall} roughness={0.95} />
      </mesh>
      <mesh position={[POSTER.x, POSTER.y, WALL_Z + 0.065]}>
        <planeGeometry args={[0.82, 1.02]} />
        <meshStandardMaterial map={textures.poster} roughness={0.9} />
      </mesh>
      <Voxels items={decor} />
      <WindowSky />
      <NeonLeds />
    </group>
  );
}
