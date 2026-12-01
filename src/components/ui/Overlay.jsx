'use client';

import { X } from 'lucide-react';
import { useScene } from '@/context/SceneContext';

/**
 * Lớp nội dung HTML nằm trên canvas. Mặc định không bắt chuột để cảnh 3D vẫn click được;
 * từng panel/nút tự bật lại bằng `pointer-events: auto`.
 */
export default function Overlay({ children }) {
  const { zoomed, setZoomed } = useScene();

  return (
    <>
      <main
        className={`pointer-events-none relative z-10 transition-[opacity,visibility] duration-500 ${
          zoomed ? 'invisible opacity-0' : ''
        }`}
      >
        {children}
      </main>
      {zoomed && (
        <button
          type="button"
          onClick={() => setZoomed(false)}
          className="pixel-btn fixed bottom-6 left-1/2 z-20 -translate-x-1/2 bg-slate-950/85 whitespace-nowrap"
        >
          <X size={16} /> Thoát zoom (Esc)
        </button>
      )}
    </>
  );
}
