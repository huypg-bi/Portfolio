'use client';

import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '@/context/SceneContext';
import CameraRig from './CameraRig';
import Lighting from './Lighting';
import VoxelDesk from './VoxelDesk';
import VoxelRoom from './VoxelRoom';
import VoxelAccents from './VoxelAccents';
import { Dust } from './PixelParticles';

/** Canvas duy nhất của trang, làm nền toàn màn hình. */
export default function Experience() {
  const { setSceneReady } = useScene();
  const small = window.innerWidth < 768;

  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 2]}
      camera={{ fov: 35, near: 0.1, far: 200, position: [-2, 4, 10] }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NeutralToneMapping }}
      // Canvas phủ toàn màn hình nên dùng clientX/Y, đúng cả khi sự kiện đi qua lớp <Html>.
      eventPrefix="client"
      onCreated={() => setSceneReady(true)}
    >
      <CameraRig />
      <Lighting />
      <VoxelRoom />
      <VoxelDesk />
      <VoxelAccents />
      <Dust count={small ? 35 : 80} />
    </Canvas>
  );
}
