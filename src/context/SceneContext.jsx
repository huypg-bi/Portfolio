'use client';

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { projects } from '@/data/projects';

const SceneContext = createContext(null);

export function SceneProvider({ children }) {
  // Dự án đang được hover (null khi không hover) và dự án đang chiếu trên màn hình 3D.
  const [hoveredProject, setHoveredProject] = useState(null);
  const [previewProject, setPreviewProject] = useState(projects[0].id);
  const [section, setSection] = useState('hero');
  const [userNight, setUserNight] = useState(false);
  // Khác null khi đang ở phần Contact (mặc định bật chế độ đêm).
  const [contactNight, setContactNight] = useState(null);
  const [lampOn, setLampOn] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const sectionRef = useRef('hero');

  const hoverProject = useCallback((id) => {
    setHoveredProject(id);
    if (id) setPreviewProject(id);
  }, []);

  const enterSection = useCallback((id) => {
    if (sectionRef.current === id) return;
    sectionRef.current = id;
    setSection(id);
    setContactNight(id === 'contact' ? true : null);
    if (id === 'contact') setLampOn(true);
  }, []);

  const isNight = contactNight ?? userNight;

  const toggleNight = useCallback(() => {
    if (contactNight === null) setUserNight((v) => !v);
    else setContactNight((v) => !v);
  }, [contactNight]);

  const toggleLamp = useCallback(() => setLampOn((v) => !v), []);

  const value = useMemo(
    () => ({
      hoveredProject,
      previewProject,
      hoverProject,
      section,
      enterSection,
      isNight,
      toggleNight,
      lampOn,
      toggleLamp,
      zoomed,
      setZoomed,
      sceneReady,
      setSceneReady,
    }),
    [hoveredProject, previewProject, hoverProject, section, enterSection, isNight, toggleNight, lampOn, toggleLamp, zoomed, sceneReady],
  );

  return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>;
}

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) throw new Error('useScene phải được dùng bên trong <SceneProvider>.');
  return ctx;
}
