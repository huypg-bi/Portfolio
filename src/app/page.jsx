import { StrictMode } from 'react';
import { SceneProvider } from '@/context/SceneContext';
import CanvasWrapper from '@/components/canvas/CanvasWrapper';
import Header from '@/components/ui/Header';
import Overlay from '@/components/ui/Overlay';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

export default function Page() {
  return (
    <SceneProvider>
      {/* Một canvas cố định làm nền (z-0), nội dung HTML cuộn phía trên (z-10). */}
      <CanvasWrapper />
      <StrictMode>
        <Header />
        <Overlay>
          <Hero />
          <About />
          <Projects />
          <Contact />
        </Overlay>
      </StrictMode>
    </SceneProvider>
  );
}
