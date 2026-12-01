'use client';

import { Component, Suspense, useMemo } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { MODELS } from './modelConfig';

function GlbModel({ url, ...props }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = true;
      for (const material of [node.material].flat()) {
        material.flatShading = true;
        if (material.map) {
          // Giữ texture pixel sắc cạnh.
          material.map.magFilter = THREE.NearestFilter;
          material.map.minFilter = THREE.NearestFilter;
          material.map.generateMipmaps = false;
          material.map.needsUpdate = true;
        }
        material.needsUpdate = true;
      }
    });
    return clone;
  }, [scene]);
  return <primitive object={model} {...props} />;
}

class ModelBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn(`Không tải được model ${this.props.url}, dùng lại bản voxel.`, error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Bọc một cụm voxel. Khi khai báo model trong modelConfig.js,
 * file .glb thay thế toàn bộ `children`; nếu tải lỗi thì quay về bản voxel.
 */
export default function Swappable({ name, children }) {
  const config = MODELS[name];
  if (!config?.url) return children;
  const { url, ...transform } = config;
  return (
    <ModelBoundary url={url} fallback={children}>
      <Suspense fallback={children}>
        <GlbModel url={url} {...transform} />
      </Suspense>
    </ModelBoundary>
  );
}
