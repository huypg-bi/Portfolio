'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Voxels, { box } from '../Voxels';
import Swappable from '../Swappable';
import { keycapTexture } from '../pixelTextures';
import { stage } from '../sceneStore';

const ORIGIN = { x: -0.15, y: 0, z: 0.66 };
const UNIT = 0.145;
const KEY = 0.12;

function buildKeys() {
  const keys = [];
  const add = (col, row, span, color) => {
    keys.push({
      x: ORIGIN.x + (col + span / 2 - 6.5) * UNIT,
      y: ORIGIN.y + 0.135,
      z: ORIGIN.z + (row - 2) * UNIT,
      w: KEY + (span - 1) * UNIT,
      color,
    });
  };
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 13; col++) {
      const edge = col === 0 || col === 12;
      const accent = row === 0 && col === 0 ? '#fb7185' : row === 2 && col === 12 ? '#22d3ee' : null;
      add(col, row, 1, accent ?? (edge ? '#8b93b8' : '#f1f5f9'));
    }
  }
  // Hàng phím cách
  [0, 1, 2].forEach((col) => add(col, 4, 1, '#8b93b8'));
  add(3, 4, 6, '#a855f7');
  [9, 10, 11, 12].forEach((col) => add(col, 4, 1, '#8b93b8'));
  return keys;
}

const KEYS = buildKeys();

const base = [
  box(ORIGIN.x, 0.05, ORIGIN.z, 13 * UNIT + 0.1, 0.1, 5 * UNIT + 0.1, '#334155'),
  box(ORIGIN.x, 0.025, ORIGIN.z + 0.01, 13 * UNIT + 0.16, 0.05, 5 * UNIT + 0.14, '#1e293b'),
];

const dummy = new THREE.Object3D();
const color = new THREE.Color();

/** Đặt một phím; depth 0..1 là độ lún khi được gõ. */
function placeKey(mesh, i, depth) {
  const k = KEYS[i];
  dummy.position.set(k.x, k.y - depth * 0.045, k.z);
  dummy.scale.set(k.w, 0.09, KEY);
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);
}

function Keycaps() {
  const ref = useRef(null);
  const texture = useMemo(() => keycapTexture(), []);
  const press = useRef(new Float32Array(KEYS.length));
  const lastStroke = useRef(0);

  useLayoutEffect(() => {
    const mesh = ref.current;
    KEYS.forEach((k, i) => {
      placeKey(mesh, i, 0);
      mesh.setColorAt(i, color.set(k.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  useFrame((_, delta) => {
    const mesh = ref.current;
    const state = press.current;
    if (stage.keystrokes !== lastStroke.current) {
      lastStroke.current = stage.keystrokes;
      state[Math.floor(Math.random() * KEYS.length)] = 1;
    }
    let dirty = false;
    for (let i = 0; i < state.length; i++) {
      if (state[i] <= 0) continue;
      state[i] = Math.max(0, state[i] - delta * 6);
      placeKey(mesh, i, state[i]);
      dirty = true;
    }
    if (dirty) mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, KEYS.length]} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial map={texture} flatShading roughness={0.7} />
    </instancedMesh>
  );
}

export default function Keyboard() {
  return (
    <Swappable name="keyboard">
      <group>
        <Voxels items={base} castShadow receiveShadow />
        <Keycaps />
      </group>
    </Swappable>
  );
}
