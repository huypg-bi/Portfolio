'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '@/context/SceneContext';
import { stage } from './sceneStore';

const { lerp, damp } = THREE.MathUtils;

const DAY = {
  background: new THREE.Color('#6d8cb4'),
  ambient: new THREE.Color('#ffffff'),
  sun: new THREE.Color('#fff1d6'),
  sky: new THREE.Color('#dbeafe'),
};
const NIGHT = {
  background: new THREE.Color('#050817'),
  ambient: new THREE.Color('#7c8cff'),
  sun: new THREE.Color('#6d83ff'),
  sky: new THREE.Color('#312e81'),
};

export default function Lighting() {
  const { isNight } = useScene();
  const background = useRef(null);
  const fog = useRef(null);
  const ambient = useRef(null);
  const hemi = useRef(null);
  const sun = useRef(null);
  const screenGlow = useRef(null);

  useFrame((_, delta) => {
    stage.night = damp(stage.night, isNight ? 1 : 0, 2.6, delta);
    const n = stage.night;

    background.current.copy(DAY.background).lerp(NIGHT.background, n);
    fog.current.color.copy(background.current);

    ambient.current.color.copy(DAY.ambient).lerp(NIGHT.ambient, n);
    ambient.current.intensity = lerp(0.85, 0.22, n);
    hemi.current.color.copy(DAY.sky).lerp(NIGHT.sky, n);
    hemi.current.intensity = lerp(0.8, 0.25, n);
    sun.current.color.copy(DAY.sun).lerp(NIGHT.sun, n);
    sun.current.intensity = lerp(2.1, 0.35, n);
    screenGlow.current.intensity = lerp(0.3, 2.2, n);
  });

  return (
    <>
      <color ref={background} attach="background" args={['#6d8cb4']} />
      <fog ref={fog} attach="fog" args={['#6d8cb4', 60, 120]} />
      <ambientLight ref={ambient} />
      <hemisphereLight ref={hemi} groundColor="#3b2f4a" />
      {/* Chỉ đèn này đổ bóng; vùng bóng được thu gọn quanh cụm bàn. */}
      <directionalLight
        ref={sun}
        position={[3.5, 7, 4.5]}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
      <pointLight ref={screenGlow} position={[0, 1.2, 0.3]} color="#4fd8ff" distance={3.5} decay={1.8} />
    </>
  );
}
