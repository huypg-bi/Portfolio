'use client';

import { Component } from 'react';
import dynamic from 'next/dynamic';
import { useScene } from '@/context/SceneContext';

// ssr: false — three.js và WebGL chỉ chạy trên trình duyệt.
const Experience = dynamic(() => import('./Experience'), { ssr: false });

class CanvasBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('Không khởi tạo được cảnh 3D:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <p className="absolute bottom-4 left-4 right-4 border-2 border-amber-400/50 bg-slate-950/90 p-3 font-mono text-xs text-amber-200">
        Trình duyệt không chạy được WebGL nên cảnh 3D đã được tắt. Nội dung trang vẫn xem được bình thường.
      </p>
    );
  }
}

export default function CanvasWrapper() {
  const { sceneReady } = useScene();

  return (
    <div className="fixed inset-0 z-0 bg-slate-950">
      <CanvasBoundary>
        <Experience />
        <div
          aria-hidden={sceneReady}
          className={`pointer-events-none absolute inset-0 grid place-items-center bg-slate-950 transition-opacity duration-700 ${
            sceneReady ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="flex flex-col items-center gap-4 font-pixel text-2xl text-cyan-300">
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="loader-block h-4 w-4 bg-cyan-400" style={{ animationDelay: `${i * 0.12}s` }} />
              ))}
            </div>
            <p>Đang dựng thế giới voxel...</p>
          </div>
        </div>
      </CanvasBoundary>
    </div>
  );
}
