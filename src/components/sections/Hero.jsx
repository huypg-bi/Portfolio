'use client';

import Image from 'next/image';
import { ArrowRight, Mail, MousePointerClick } from 'lucide-react';
import { profile } from '@/data/profile';
import { scrollToSection } from '@/components/ui/scrollToSection';

export default function Hero() {
  return (
    <section id="hero" className="flex min-h-svh flex-col justify-end p-4 wide:justify-center wide:px-10 wide:py-20 xl:px-16">
      <div className="pixel-panel w-full max-w-xl p-5 wide:max-w-[min(30rem,40vw)] wide:p-7">
        <p className="section-label">&gt; hello_world</p>
        <div className="mt-3 flex items-center gap-4">
          {profile.avatar && (
            <Image
              src={profile.avatar}
              alt={`Ảnh của ${profile.name}`}
              width={112}
              height={112}
              priority
              className="h-20 w-20 shrink-0 border-2 border-cyan-400 object-cover shadow-[4px_4px_0_rgb(8_145_178/0.55)] xl:h-28 xl:w-28"
            />
          )}
          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl xl:text-4xl">{profile.name}</h1>
            <p className="mt-1 font-mono text-base font-bold text-cyan-300 xl:text-lg">{profile.role}</p>
            <p className="font-mono text-xs text-slate-400">{profile.tagline}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{profile.intro}</p>

        <div className="mt-5 flex flex-wrap gap-4">
          <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="pixel-btn pixel-btn-solid">
            Xem Dự Án <ArrowRight size={16} />
          </a>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="pixel-btn">
            <Mail size={16} /> Liên Hệ
          </a>
        </div>

        <p className="mt-5 flex items-start gap-2 border-t-2 border-dashed border-slate-700 pt-3 font-mono text-[11px] leading-relaxed text-amber-200/90">
          <MousePointerClick size={16} className="shrink-0" />
          <span className="hidden wide:inline">
            Di chuột để nghiêng góc nhìn · Click màn hình để zoom · Click đèn bàn để bật/tắt
          </span>
          <span className="wide:hidden">Chạm màn hình để zoom · Chạm đèn bàn để bật/tắt</span>
        </p>
      </div>
    </section>
  );
}
