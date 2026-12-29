import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Edit3,
  Github,
  Linkedin,
  Mail,
  Send,
  Share2,
  X,
} from 'lucide-react';
import { GITHUB_PROFILE_URL, INITIAL_CONTACT_CONFIG } from '../data/portfolioData';
import type { ContactConfig, ContactSubmission } from '../types/portfolio';
import {
  sanitizeContactConfig,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/portfolio';

const CONFIG_STORAGE_KEY = 'ce_portfolio_contact_config_v1';
const SUBMISSIONS_STORAGE_KEY = 'ce_portfolio_messages_v1';

function loadConfig(): ContactConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return INITIAL_CONTACT_CONFIG;
    return sanitizeContactConfig(JSON.parse(raw));
  } catch {
    return INITIAL_CONTACT_CONFIG;
  }
}

function loadSubmissions(): ContactSubmission[] {
  try {
    const raw = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactSection() {
  const [config, setConfig] = useState<ContactConfig>(() => loadConfig());
  const [editingLinks, setEditingLinks] = useState(false);
  const [linkDraft, setLinkDraft] = useState(config);

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() =>
    loadSubmissions(),
  );

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(submissions));
    } catch {
      // Ignore
    }
  }, [submissions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedNote(null);
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const entry: ContactSubmission = {
      id: `msg-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      createdAt: new Date().toISOString(),
    };

    setSubmissions((prev) => [entry, ...prev].slice(0, 5));
    setErrors({});
    setForm({ name: '', email: '', subject: '', message: '' });
    setSubmittedNote(
      config.emailIsConfigured
        ? `Thanks, ${entry.name}! Your message draft is saved locally—you can also open your email app below to send it directly.`
        : `Thanks, ${entry.name}! Your message has been validated and saved locally in this browser. Configure your contact email anytime to enable mailto sending.`,
    );
  };

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeContactConfig({
      ...linkDraft,
      emailIsConfigured:
        linkDraft.emailPlaceholder.trim() !== '' &&
        linkDraft.emailPlaceholder.trim() !== 'you@example.com',
    });
    setConfig(cleaned);
    setEditingLinks(false);
  };

  const socialItems = [
    {
      label: 'GitHub',
      value: 'github.com/Chinmay-Epili',
      href: GITHUB_PROFILE_URL,
      icon: Github,
      real: true,
    },
    {
      label: 'Email',
      value: config.emailIsConfigured
        ? config.emailPlaceholder
        : 'Email placeholder (click Configure Links)',
      href: config.emailIsConfigured ? `mailto:${config.emailPlaceholder}` : '',
      icon: Mail,
      real: config.emailIsConfigured,
    },
    {
      label: 'LinkedIn',
      value: config.linkedinUrl || 'LinkedIn URL placeholder',
      href: config.linkedinUrl,
      icon: Linkedin,
      real: Boolean(config.linkedinUrl),
    },
    {
      label: 'Other Socials',
      value:
        config.twitterUrl || config.youtubeUrl || config.instagramUrl
          ? [config.twitterUrl, config.youtubeUrl, config.instagramUrl]
              .filter(Boolean)
              .join(' · ')
          : 'X / YouTube / Instagram placeholders',
      href: config.twitterUrl || config.youtubeUrl || config.instagramUrl,
      icon: Share2,
      real: Boolean(config.twitterUrl || config.youtubeUrl || config.instagramUrl),
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-10 pb-24 sm:py-12 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left info & links */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
              09. Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Let&apos;s Build Something Thoughtful.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Interested in collaborating on a project, joining a hackathon team, or
              talking technology, AI, and creative digital products? Send a message or
              connect via GitHub.
            </p>

            <div className="mt-8 space-y-3">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="glass-panel flex items-center justify-between gap-3 rounded-xl px-4 py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Icon
                        className={`h-4.5 w-4.5 shrink-0 ${
                          item.real ? 'text-cyan-300' : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-400">{item.label}</p>
                        <p className="truncate text-sm text-slate-100">{item.value}</p>
                      </div>
                    </div>

                    {item.href && item.real ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                        aria-label={`Open ${item.label}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-cyan-300 hover:bg-cyan-400/10"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="shrink-0 text-[11px] text-slate-500">Configurable</span>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setLinkDraft(config);
                setEditingLinks((v) => !v);
              }}
              className="mt-5 inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
              {editingLinks ? 'Hide Link Settings' : 'Configure Contact Links'}
            </button>

            {editingLinks && (
              <form
                onSubmit={handleSaveLinks}
                className="mt-4 space-y-3 rounded-2xl border border-slate-700/80 bg-[#0d1220] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-white">
                    Configure Contact Placeholders
                  </span>
                  <button
                    type="button"
                    aria-label="Close link settings"
                    onClick={() => setEditingLinks(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <input
                  type="email"
                  aria-label="Your email address"
                  placeholder="your-email@domain.com"
                  value={linkDraft.emailPlaceholder === 'you@example.com' ? '' : linkDraft.emailPlaceholder}
                  onChange={(e) =>
                    setLinkDraft((d) => ({ ...d, emailPlaceholder: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#070910] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <input
                  type="url"
                  aria-label="LinkedIn profile URL"
                  placeholder="LinkedIn URL (https://...)"
                  value={linkDraft.linkedinUrl}
                  onChange={(e) =>
                    setLinkDraft((d) => ({ ...d, linkedinUrl: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#070910] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <input
                  type="url"
                  aria-label="X or Twitter profile URL"
                  placeholder="X / Twitter URL (https://...)"
                  value={linkDraft.twitterUrl}
                  onChange={(e) =>
                    setLinkDraft((d) => ({ ...d, twitterUrl: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#070910] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <input
                  type="url"
                  aria-label="YouTube channel URL"
                  placeholder="YouTube URL (https://...)"
                  value={linkDraft.youtubeUrl}
                  onChange={(e) =>
                    setLinkDraft((d) => ({ ...d, youtubeUrl: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#070910] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[36px] w-full rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-[#06101b] hover:brightness-105"
                >
                  Save Contact Links
                </button>
              </form>
            )}
          </div>

          {/* Right validated form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel neon-border-frame rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-400">
              All fields are validated before saving locally. No backend server required.
            </p>

            {submittedNote && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-xl border border-cyan-400/35 bg-cyan-400/10 p-4 text-sm text-cyan-100"
              >
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cyan-300" aria-hidden="true" />
                <div>
                  <p>{submittedNote}</p>
                  {config.emailIsConfigured && submissions[0] && (
                    <a
                      href={`mailto:${config.emailPlaceholder}?subject=${encodeURIComponent(
                        submissions[0].subject,
                      )}&body=${encodeURIComponent(
                        `${submissions[0].message}\n\n— ${submissions[0].name} (${submissions[0].email})`,
                      )}`}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cyan-200 underline underline-offset-4"
                    >
                      Open in Email App
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className={`mt-1.5 w-full rounded-xl border bg-[#070910] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-slate-700 focus:border-cyan-400'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1 text-xs text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={`mt-1.5 w-full rounded-xl border bg-[#070910] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-slate-700 focus:border-cyan-400'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Project collaboration, hackathon, or hello"
                  className={`mt-1.5 w-full rounded-xl border bg-[#070910] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-slate-700 focus:border-cyan-400'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1 text-xs text-rose-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your idea, project, or question..."
                  className={`mt-1.5 w-full resize-none rounded-xl border bg-[#070910] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                    errors.message
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-slate-700 focus:border-cyan-400'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1 text-xs text-rose-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-sm font-semibold text-[#06101b] shadow-[0_10px_28px_rgba(34,211,238,0.22)] transition-transform hover:brightness-105"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
