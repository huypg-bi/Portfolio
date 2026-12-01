'use client';

import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, useCursor } from '@react-three/drei';
import { useScene } from '@/context/SceneContext';
import { projects } from '@/data/projects';
import Voxels, { box } from '../Voxels';
import Swappable from '../Swappable';
import TerminalScreen from '../screen/TerminalScreen';
import { SCREEN } from '../layout';
import { deskDim, stage } from '../sceneStore';

const [sx, sy, sz] = SCREEN.center;
const SHELL = '#d9d2c3';
const SHELL_DARK = '#b0a897';
const VENT = '#6b6458';

const body = [
  // Viền màn hình dày
  box(sx, sy + 0.89, sz - 0.05, 2.9, 0.18, 0.22, SHELL),
  box(sx, sy - 0.91, sz - 0.05, 2.9, 0.22, 0.22, SHELL),
  box(sx - 1.365, sy, sz - 0.05, 0.17, 1.6, 0.22, SHELL),
  box(sx + 1.365, sy, sz - 0.05, 0.17, 1.6, 0.22, SHELL),
  // Lưng CRT xếp bậc
  box(sx, sy, sz - 0.22, 2.74, 1.82, 0.2, SHELL_DARK),
  box(sx, sy - 0.04, sz - 0.42, 2.2, 1.42, 0.22, SHELL),
  box(sx, sy - 0.08, sz - 0.62, 1.6, 1.0, 0.2, SHELL_DARK),
  // Khe tản nhiệt
  ...[-0.5, -0.25, 0, 0.25, 0.5].map((x) => box(sx + x, sy + 0.68, sz - 0.42, 0.12, 0.04, 0.16, VENT)),
  // Chân đế
  box(sx, 0.21, sz - 0.3, 0.55, 0.32, 0.34, SHELL_DARK),
  box(sx, 0.05, sz - 0.25, 1.4, 0.1, 0.7, SHELL),
  box(sx, 0.11, sz - 0.25, 1.0, 0.04, 0.55, SHELL_DARK),
  // Nút bấm và nhãn
  box(sx + 0.75, sy - 0.91, sz + 0.075, 0.09, 0.07, 0.04, VENT),
  box(sx + 0.9, sy - 0.91, sz + 0.075, 0.09, 0.07, 0.04, VENT),
  box(sx - 1.0, sy - 0.91, sz + 0.065, 0.42, 0.06, 0.02, '#475569'),
];

export default function Monitor() {
  const { section, previewProject, zoomed, setZoomed } = useScene();
  const [hovered, setHovered] = useState(false);
  const screenRef = useRef(null);
  useCursor(hovered && !zoomed);
  // Chờ canvas nối hệ thống sự kiện để <Html> không bị gỡ ra gắn lại sang phần tử khác.
  const connected = useThree((s) => s.events.connected);

  const project = projects.find((p) => p.id === previewProject) ?? projects[0];

  // Làm mờ giao diện trên màn hình khi bàn lùi ra xa (chặng About).
  useFrame(() => {
    const el = screenRef.current;
    if (!el) return;
    const dim = deskDim();
    el.style.opacity = String(1 - dim * 0.75);
    el.style.pointerEvents = dim > 0.5 ? 'none' : 'auto';
  });

  return (
    <group>
      <group
        onClick={(e) => {
          e.stopPropagation();
          setZoomed(true);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <Swappable name="monitor">
          <Voxels items={body} castShadow receiveShadow />
        </Swappable>
        {/* Mặt kính tối phía sau lớp HTML */}
        <mesh position={[sx, sy, sz - 0.01]}>
          <boxGeometry args={[SCREEN.width + 0.02, SCREEN.height + 0.02, 0.02]} />
          <meshBasicMaterial color="#04101a" />
        </mesh>
      </group>

      {/* Đèn nguồn */}
      <mesh position={[sx + 1.2, sy - 0.91, sz + 0.075]}>
        <boxGeometry args={[0.07, 0.07, 0.03]} />
        <meshBasicMaterial color="#4ade80" toneMapped={false} />
      </mesh>

      {connected && (
        <Html
          transform
          position={[sx, sy, sz + 0.012]}
          distanceFactor={(SCREEN.width * 400) / SCREEN.pxWidth}
          zIndexRange={[20, 0]}
          pointerEvents="none"
        >
          <div
            ref={screenRef}
            style={{ width: SCREEN.pxWidth, height: SCREEN.pxHeight }}
            className="cursor-pointer select-none"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              setZoomed(true);
            }}
          >
            {/* Html render bằng React root riêng nên dữ liệu context được truyền qua props. */}
            <TerminalScreen
              mode={section}
              project={project}
              zoomed={zoomed}
              onKeystroke={() => {
                stage.keystrokes += 1;
              }}
            />
          </div>
        </Html>
      )}
    </group>
  );
}
