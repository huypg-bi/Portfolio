'use client';

import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';

const SCRIPT = [
  { cmd: 'whoami' },
  { out: profile.name, tone: 'text-white' },
  { cmd: 'cat role.txt' },
  { out: profile.role, tone: 'text-cyan-300' },
  { out: profile.tagline, tone: 'text-slate-400' },
  { cmd: 'ls ~/projects' },
  { out: projects.map((p) => p.id).join('  '), tone: 'text-amber-300' },
  { cmd: 'npm run build' },
  { out: '✓ Compiled successfully', tone: 'text-emerald-400' },
  { cmd: 'git push origin main' },
  { out: '✓ Sẵn sàng cho thử thách mới', tone: 'text-emerald-400' },
];

function Prompt() {
  return (
    <span className="text-emerald-400">
      huy@voxel<span className="text-slate-500">:</span>
      <span className="text-sky-400">~</span>
      <span className="text-slate-500">$ </span>
    </span>
  );
}

/** Hiệu ứng gõ lệnh tự động ở phần Hero. */
function TypingTerminal({ onKeystroke }) {
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [cursor, setCursor] = useState({ line: reduced ? SCRIPT.length : 0, chars: 0 });
  const keystroke = useRef(onKeystroke);

  useEffect(() => {
    keystroke.current = onKeystroke;
  });

  useEffect(() => {
    if (reduced) return undefined;
    const current = SCRIPT[cursor.line];
    let delay = 4500;
    let next = { line: 0, chars: 0 };
    let typing = false;

    if (current?.cmd && cursor.chars < current.cmd.length) {
      delay = 55 + Math.random() * 70;
      next = { line: cursor.line, chars: cursor.chars + 1 };
      typing = true;
    } else if (current) {
      delay = current.cmd ? 380 : 240;
      next = { line: cursor.line + 1, chars: 0 };
    }

    const timer = setTimeout(() => {
      setCursor(next);
      if (typing) keystroke.current?.();
    }, delay);
    return () => clearTimeout(timer);
  }, [cursor, reduced]);

  const current = SCRIPT[cursor.line];

  return (
    <div className="flex h-full flex-col justify-end overflow-hidden px-7 pb-5 text-[27px] leading-[1.45]">
      {SCRIPT.slice(0, cursor.line).map((line, i) =>
        line.cmd ? (
          <p key={i} className="whitespace-nowrap">
            <Prompt />
            {line.cmd}
          </p>
        ) : (
          <p key={i} className={`truncate ${line.tone}`}>
            {line.out}
          </p>
        ),
      )}
      {(!current || current.cmd) && (
        <p className="whitespace-nowrap">
          <Prompt />
          {current?.cmd.slice(0, cursor.chars)}
          <span className="crt-caret">█</span>
        </p>
      )}
    </div>
  );
}

function SkillsView() {
  return (
    <div className="h-full px-7 py-5 text-[24px] leading-snug">
      <p>
        <Prompt />
        neofetch --skills
      </p>
      <div className="mt-4 flex gap-7">
        <pre aria-hidden className="shrink-0 text-[20px] leading-[1.1] text-cyan-400">
          {['  ▄▄▄▄▄▄', ' █ ▄  ▄ █', ' █ ▀  ▀ █', ' █  ▄▄  █', '  ▀▀▀▀▀▀', ' ▄██████▄', ' ████████'].join('\n')}
        </pre>
        <dl className="min-w-0 space-y-3">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <dt className="font-bold" style={{ color: group.color }}>
                {group.label}
              </dt>
              <dd className="text-[20px] text-slate-300">{group.items.slice(0, 6).join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** Preview dự án; đổi theo dự án đang được hover ở lớp HTML. */
function ProjectView({ project, zoomed }) {
  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden border-b-4" style={{ borderColor: project.color }}>
        {/* Tải sẵn mọi ảnh để chuyển dự án không bị nháy. */}
        {projects.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={p.id}
            src={p.preview}
            alt={p.id === project.id ? `Preview dự án ${p.name}` : ''}
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
              p.id === project.id ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div key={project.id} className="crt-glitch absolute inset-0" />
      </div>
      <div className="px-6 py-2">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="truncate text-[29px] font-bold text-white">{project.name}</h3>
          <span className="shrink-0 text-[19px]" style={{ color: project.color }}>
            {project.kind}
          </span>
        </div>
        <p className="truncate text-[19px] text-cyan-200">{project.tags.join(' · ')}</p>
        <div className="mt-1 flex gap-4 text-[19px]">
          {zoomed ? (
            [
              ['GitHub', project.github],
              ['Live Demo', project.demo],
            ]
              .filter(([, url]) => url)
              .map(([label, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="border-2 border-cyan-400 px-3 text-cyan-200 hover:bg-cyan-400 hover:text-slate-950"
                >
                  {label} ↗
                </a>
              ))
          ) : (
            <span className="truncate text-slate-400">{(project.demo || project.github).replace('https://', '').replace(/\/$/, '')}</span>
          )}
        </div>
      </div>
    </div>
  );
}

function ContactView() {
  const channels = [
    ['github', profile.github.replace('https://', '')],
    ['linkedin', profile.linkedin.replace(/^https:\/\/(www\.)?/, '')],
    ['email', profile.email],
  ].filter(([, value]) => value);

  return (
    <div className="h-full px-7 py-6 text-[27px] leading-[1.6]">
      <p>
        <Prompt />
        ./contact.sh
      </p>
      <p className="text-slate-400"># Chế độ ban đêm đã bật 🌙</p>
      {channels.map(([key, value]) => (
        <p key={key} className="truncate">
          <span className="whitespace-pre text-fuchsia-400">{key.padEnd(9, ' ')}</span>→ <span className="text-cyan-300">{value}</span>
        </p>
      ))}
      <p className="mt-6 text-emerald-400">Điền form bên ngoài để gửi lời nhắn.</p>
      <p>
        <Prompt />
        <span className="crt-caret">█</span>
      </p>
    </div>
  );
}

const TITLES = { hero: 'terminal', about: 'neofetch', projects: 'project-viewer', contact: 'contact.sh' };

export default function TerminalScreen({ mode, project, zoomed, onKeystroke }) {
  return (
    <div className="crt relative flex h-full w-full flex-col overflow-hidden bg-[#04121c] text-left font-mono text-slate-200">
      <div className="flex h-12 shrink-0 items-center justify-between border-b-2 border-cyan-500/40 bg-[#0a2233] px-4 text-[19px]">
        <span className="flex gap-2">
          <i className="h-4 w-4 bg-rose-400" />
          <i className="h-4 w-4 bg-amber-300" />
          <i className="h-4 w-4 bg-emerald-400" />
        </span>
        <span className="text-cyan-200">VoxelOS — {TITLES[mode]}</span>
        <span className="text-slate-500">{zoomed ? 'ESC ✕' : '⛶'}</span>
      </div>
      <div className="min-h-0 flex-1">
        {mode === 'hero' && <TypingTerminal onKeystroke={onKeystroke} />}
        {mode === 'about' && <SkillsView />}
        {mode === 'projects' && <ProjectView project={project} zoomed={zoomed} />}
        {mode === 'contact' && <ContactView />}
      </div>
      <div aria-hidden className="crt-overlay" />
    </div>
  );
}
