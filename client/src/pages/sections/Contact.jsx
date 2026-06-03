import React, { useMemo, useState } from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', msg: '' });

  const canSubmit = useMemo(() => {
    return form.name.trim() && form.email.trim() && form.subject.trim() && form.message.trim();
  }, [form]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    try {
      setStatus({ type: 'loading', msg: 'Sending message...' });
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || 'Request failed');
      }

      setStatus({ type: 'success', msg: 'Message sent successfully. Thank you!' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', msg: err.message || 'Failed to send message.' });
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Let&apos;s Build Something Meaningful</h2>
        <p className="mt-3 text-slate-300/80">
          Open to internships, collaborations, hackathons, software development opportunities, AI projects, and
          innovation-driven initiatives.
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <PremiumCard>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">Contact</div>
              <div className="mt-4 space-y-3 text-sm text-slate-300/85">
                <div>
                  <span className="text-slate-100 font-medium">Email:</span>{' '}
                  <a className="text-emerald-300 hover:text-emerald-200 transition" href="mailto:nithepren@gmail.com">
                    nithepren@gmail.com
                  </a>
                </div>
                <div>
                  <span className="text-slate-100 font-medium">Phone:</span> +91 9655009144
                </div>
                <div>
                  <span className="text-slate-100 font-medium">LinkedIn:</span> Prennithe SG
                </div>
                <div>
                  <span className="text-slate-100 font-medium">GitHub:</span> Prennithe
                </div>
              </div>
            </PremiumCard>
          </div>

          <div className="lg:col-span-2">
            <PremiumCard>
              <form onSubmit={onSubmit} className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Name"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400 focus:border-emerald-400/40"
                  />
                  <input
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="Email"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400 focus:border-emerald-400/40"
                  />
                </div>

                <input
                  value={form.subject}
                  onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="Subject"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400 focus:border-emerald-400/40"
                />

                <textarea
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Message"
                  rows={5}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400 focus:border-emerald-400/40"
                />

                <button
                  type="submit"
                  disabled={!canSubmit || status.type === 'loading'}
                  className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/15 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send Message
                </button>

                {status.type !== 'idle' ? (
                  <div
                    className={
                      'text-sm ' +
                      (status.type === 'success'
                        ? 'text-emerald-200'
                        : status.type === 'error'
                          ? 'text-red-300'
                          : 'text-slate-300/80')
                    }
                    role="status"
                  >
                    {status.msg}
                  </div>
                ) : null}
              </form>
            </PremiumCard>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

