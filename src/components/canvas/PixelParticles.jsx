'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { seeded } from './pixelTextures';

const dummy = new THREE.Object3D();

/** Làn khói pixel bốc lên từ cốc cà phê. */
export function Steam({ position, count = 16 }) {
  const ref = useRef(null);
  const seeds = useMemo(() => {
    const rand = seeded(7);
    return Array.from({ length: count }, (_, i) => ({
      offset: i / count,
      phase: rand() * Math.PI * 2,
      x: (rand() - 0.5) * 0.2,
      z: (rand() - 0.5) * 0.2,
      speed: 0.22 + rand() * 0.08,
    }));
  }, [count]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    seeds.forEach((s, i) => {
      const life = (t * s.speed + s.offset) % 1;
      // Lớn dần lúc mới bốc lên rồi tan dần.
      const size = 0.065 * Math.sin(Math.PI * Math.min(1, life * 0.85 + 0.08));
      dummy.position.set(s.x + Math.sin(t * 1.4 + s.phase + life * 5) * 0.09 * life, life * 0.85, s.z);
      dummy.scale.setScalar(Math.max(0.001, size));
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={position}>
      <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false} raycast={() => null}>
        <boxGeometry />
        <meshBasicMaterial color="#e2e8f0" transparent opacity={0.6} depthWrite={false} />
      </instancedMesh>
    </group>
  );
}

/** Bụi pixel trôi nhẹ trong phòng. */
export function Dust({ count = 70 }) {
  const ref = useRef(null);
  const seeds = useMemo(() => {
    const rand = seeded(23);
    return Array.from({ length: count }, () => ({
      x: (rand() - 0.5) * 10,
      y: rand() * 4.8 - 1.4,
      z: rand() * 4.5 - 1.8,
      phase: rand() * Math.PI * 2,
      speed: 0.15 + rand() * 0.25,
      size: 0.015 + rand() * 0.025,
    }));
  }, [count]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    seeds.forEach((s, i) => {
      dummy.position.set(
        s.x + Math.sin(t * s.speed + s.phase) * 0.35,
        s.y + Math.sin(t * s.speed * 0.7 + s.phase * 2) * 0.25,
        s.z + Math.cos(t * s.speed + s.phase) * 0.2,
      );
      dummy.scale.setScalar(s.size);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh key={count} ref={ref} args={[undefined, undefined, count]} frustumCulled={false} raycast={() => null}>
      <boxGeometry />
      <meshBasicMaterial color="#a5f3fc" transparent opacity={0.55} depthWrite={false} />
    </instancedMesh>
  );
}
