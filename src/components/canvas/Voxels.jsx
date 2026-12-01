'use client';

import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';

const dummy = new THREE.Object3D();
const color = new THREE.Color();

/** Tạo một khối voxel: tâm (x,y,z), kích thước (w,h,d), màu, góc xoay tùy chọn. */
export const box = (x, y, z, w, h, d, c, r) => ({ p: [x, y, z], s: [w, h, d], c, r });

/** Chuyển bitmap dạng chuỗi thành danh sách voxel, căn giữa tại `offset`. */
export function bitmapVoxels(rows, { size = 0.1, depth = size, colors = { X: '#ffffff' }, offset = [0, 0, 0] } = {}) {
  const items = [];
  const cols = Math.max(...rows.map((r) => r.length));
  rows.forEach((row, ry) => {
    [...row].forEach((ch, cx) => {
      if (!colors[ch]) return;
      items.push(
        box(
          offset[0] + (cx - (cols - 1) / 2) * size,
          offset[1] + ((rows.length - 1) / 2 - ry) * size,
          offset[2],
          size,
          size,
          depth,
          colors[ch],
        ),
      );
    });
  });
  return items;
}

/**
 * Vẽ hàng loạt khối hộp bằng một InstancedMesh (1 draw call).
 * Mảng `items` nên được tạo ở cấp module hoặc bọc trong useMemo.
 */
export default function Voxels({ items, castShadow = false, receiveShadow = false, material, ...props }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    items.forEach((v, i) => {
      dummy.position.set(...v.p);
      dummy.scale.set(...v.s);
      dummy.rotation.set(...(v.r ?? [0, 0, 0]));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.set(v.c));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);

  return (
    <instancedMesh
      key={items.length}
      ref={ref}
      args={[undefined, undefined, items.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      {...props}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial flatShading roughness={0.82} metalness={0.05} {...material} />
    </instancedMesh>
  );
}
