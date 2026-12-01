import Image from 'next/image';
import { profile } from '@/data/profile';
import { skillGroups } from '@/data/skills';

export default function About() {
  return (
    <section
      id="about"
      className="flex min-h-svh flex-col justify-end p-4 pt-[50svh] wide:items-end wide:justify-center wide:px-10 wide:pb-4 wide:pt-16 xl:px-16"
    >
      <div className="pixel-panel w-full max-w-2xl p-5 wide:w-[48%] wide:p-7">
        <p className="section-label">{'// about_me'}</p>
        <h2 className="mt-2 text-2xl font-bold text-white wide:text-3xl">Giới thiệu &amp; Tech Stack</h2>
        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          {profile.portrait && (
            <Image
              src={profile.portrait}
              alt={`Chân dung ${profile.name}`}
              width={620}
              height={827}
              sizes="(min-width: 640px) 128px, 192px"
              className="h-auto w-48 shrink-0 border-2 border-cyan-400/60 shadow-[4px_4px_0_rgb(2_6_23/0.6)] sm:w-32"
            />
          )}
          <div className="space-y-3">
            {profile.about.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-slate-300">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-3 xl:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.id} className="border-2 border-slate-700/70 bg-slate-950/60 p-3">
              <h3 className="font-mono text-xs font-bold" style={{ color: group.color }}>
                <span className="text-slate-500">$ ls </span>
                {group.label}/
              </h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-2 border-b-4 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-100"
                    style={{ borderColor: `${group.color}66` }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
