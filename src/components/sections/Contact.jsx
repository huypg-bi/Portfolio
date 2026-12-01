'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { profile } from '@/data/profile';
import { GithubIcon, LinkedinIcon, MailIcon } from '@/components/ui/PixelIcons';

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const SOCIALS = [
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
  { label: 'Email', href: profile.email && `mailto:${profile.email}`, Icon: MailIcon },
];

const STATUS = {
  sending: ['text-slate-300', 'Đang gửi...'],
  sent: ['text-emerald-300', '✓ Đã gửi. Cảm ơn bạn, mình sẽ phản hồi sớm!'],
  mailto: ['text-cyan-300', 'Đã mở ứng dụng email với nội dung soạn sẵn — bạn chỉ cần bấm gửi.'],
  error: ['text-rose-300', 'Gửi không thành công. Bạn thử lại hoặc liên hệ qua các nút bên dưới nhé.'],
  unconfigured: ['text-amber-300', 'Form chưa được kết nối nên tin nhắn chưa được gửi. Bạn liên hệ qua GitHub giúp mình nhé.'],
};

function Field({ label, as: Tag = 'input', ...props }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[11px] text-cyan-200">{label}</span>
      <Tag className="pixel-input" required {...props} />
    </label>
  );
}

export default function Contact() {
  const [status, setStatus] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    if (ENDPOINT) {
      setStatus('sending');
      try {
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        form.reset();
        setStatus('sent');
      } catch (error) {
        console.error('Gửi form liên hệ thất bại:', error);
        setStatus('error');
      }
      return;
    }

    if (!profile.email) {
      setStatus('unconfigured');
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] Lời nhắn từ ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('mailto');
  };

  return (
    <section
      id="contact"
      className="flex min-h-svh flex-col justify-end p-4 pt-[46svh] wide:justify-center wide:px-10 wide:pb-6 wide:pt-20 xl:px-16"
    >
      <div className="pixel-panel w-full max-w-xl p-5 wide:max-w-[min(32rem,44vw)] wide:p-6">
        <p className="section-label">$ ./contact.sh</p>
        <h2 className="mt-1 text-2xl font-bold text-white">Liên hệ</h2>
        <p className="mt-1 text-sm text-slate-300">Có dự án, cơ hội thực tập / việc làm, hay chỉ muốn chào một câu? Nhắn mình nhé.</p>

        <form onSubmit={submit} className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Họ tên" name="name" autoComplete="name" maxLength={80} />
            <Field label="Email của bạn" name="email" type="email" autoComplete="email" maxLength={120} />
          </div>
          <Field label="Nội dung" name="message" as="textarea" rows={3} maxLength={1500} />
          <button type="submit" disabled={status === 'sending'} className="pixel-btn pixel-btn-solid w-full">
            <Send size={16} /> Gửi tin nhắn
          </button>
          <p role="status" className={`text-xs ${status ? STATUS[status][0] : 'sr-only'}`}>
            {status ? STATUS[status][1] : ''}
          </p>
        </form>

        <ul className="mt-4 grid grid-cols-3 gap-3 border-t-2 border-dashed border-slate-700 pt-4">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="pixel-btn w-full px-2!"
                >
                  <Icon size={16} /> {label}
                </a>
              ) : (
                <span
                  title="Chưa cập nhật"
                  className="flex w-full items-center justify-center gap-2 border-2 border-dashed border-slate-600 py-2 font-mono text-[13px] text-slate-500"
                >
                  <Icon size={16} /> {label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <footer className="pointer-events-auto mt-4 self-start bg-slate-950/70 px-2 py-1 font-mono text-[11px] text-slate-400">
        © {new Date().getFullYear()} {profile.name} · Next.js + Three.js + GSAP
      </footer>
    </section>
  );
}
