'use client';

import { LampDesk, Moon, Sun } from 'lucide-react';
import { useScene } from '@/context/SceneContext';
import { profile } from '@/data/profile';
import { scrollToSection } from './scrollToSection';

const LINKS = [
  ['hero', 'Home'],
  ['about', 'About'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
];

function Toggle({ pressed, label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      aria-label={label}
      title={label}
      className={`pixel-panel grid h-10 w-10 cursor-pointer place-items-center transition-colors hover:border-cyan-300 ${
        pressed ? 'text-amber-300' : 'text-slate-400'
      }`}
    >
      {children}
    </button>
  );
}

export default function Header() {
  const { section, isNight, toggleNight, lampOn, toggleLamp, zoomed } = useScene();

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-3 p-3 transition-[opacity,visibility] duration-500 wide:px-6 ${
        zoomed ? 'invisible opacity-0' : ''
      }`}
    >
      <a
        href="#hero"
        onClick={(e) => scrollToSection(e, 'hero')}
        className="pixel-panel flex h-10 items-center px-3 font-pixel text-2xl text-cyan-300"
      >
        &lt;{profile.handle} /&gt;
      </a>

      <nav aria-label="Điều hướng chính" className="pixel-panel hidden h-10 items-stretch md:flex">
        {LINKS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => scrollToSection(e, id)}
            aria-current={section === id ? 'true' : undefined}
            className={`flex items-center px-4 font-mono text-xs transition-colors ${
              section === id ? 'bg-cyan-400 font-bold text-slate-950' : 'text-slate-300 hover:text-cyan-300'
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="flex gap-2">
        <Toggle pressed={lampOn} label={lampOn ? 'Tắt đèn bàn' : 'Bật đèn bàn'} onClick={toggleLamp}>
          <LampDesk size={18} />
        </Toggle>
        <Toggle pressed={isNight} label={isNight ? 'Chuyển sang ban ngày' : 'Chuyển sang ban đêm'} onClick={toggleNight}>
          {isNight ? <Moon size={18} /> : <Sun size={18} />}
        </Toggle>
      </div>
    </header>
  );
}
