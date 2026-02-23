import { useState } from 'react';
import { trackWhatsAppClick } from '../utils/analytics';
import { getMessages } from '../i18n/getMessages';
import SmartImage from './SmartImage';

export default function ContactSection({ language }) {
  const [showSlogan, setShowSlogan] = useState(false);
  const t = getMessages(language).contact;

  return (
    <section
      id="contact"
      className="panel-surface mt-20 -mx-4 rounded-none p-8 sm:-mx-6 lg:-mx-10 xl:-mx-14 md:rounded-[2rem] md:p-12"
    >
      <div className="grid items-stretch gap-6 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="eyebrow text-xs uppercase tracking-[0.2em]">{t.eyebrow}</p>
          <h2 className="title-font mt-2 max-w-3xl text-4xl text-[var(--text-primary)] md:text-6xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--text-muted)]">{t.desc}</p>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">{t.contactLine}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://wa.me/221776899405"
              onClick={() => trackWhatsAppClick('contact_section')}
              className="btn-primary cta-pop rounded-full px-7 py-3 text-sm font-semibold"
            >
              {t.ctaWhatsApp}
            </a>
            <a href="tel:+221776899405" className="btn-ghost rounded-full px-7 py-3 text-sm font-semibold">
              {t.ctaCall}
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowSlogan((current) => !current)}
          className="group hero-image relative overflow-hidden rounded-3xl border border-[var(--panel-border)] text-left focus:outline-none"
          aria-label={t.showSlogan}
        >
          <SmartImage
            src="/images/image32"
            alt={t.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full min-h-[300px] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div
            className={`absolute inset-x-4 bottom-4 z-10 rounded-2xl border border-white/25 bg-black/45 p-4 text-white backdrop-blur transition-all duration-300 ${
              showSlogan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0'
            }`}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/80">{t.sloganTag}</p>
            <p className="title-font mt-1 text-2xl">{t.slogan}</p>
          </div>
        </button>
      </div>
    </section>
  );
}
