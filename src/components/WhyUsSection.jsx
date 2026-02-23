import { getMessages } from '../i18n/getMessages';
import SmartImage from './SmartImage';

export default function WhyUsSection({ language }) {
  const t = getMessages(language).whyUs;

  return (
    <section className="mt-20 grid gap-6 md:grid-cols-[1.25fr_1fr]">
      <article className="panel-surface rounded-[2rem] p-8 md:p-10">
        <p className="eyebrow text-xs uppercase tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="title-font mt-2 text-4xl text-[var(--text-primary)]">{t.title}</h2>

        <ul className="mt-7 grid gap-3 md:grid-cols-2">
          {t.features.map((feature) => (
            <li key={feature} className="panel-card rounded-2xl px-4 py-4 text-sm text-[var(--text-secondary)]">
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {t.services.map((service) => (
            <div key={service} className="text-sm text-[var(--text-muted)]">
              • {service}
            </div>
          ))}
        </div>
      </article>

      <article className="hero-image panel-surface relative overflow-hidden rounded-[2rem] p-8 md:p-10">
        <SmartImage
          src="/images/image31"
          alt="Table dessert de luxe"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/75" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-soft)]">{t.testimony}</p>
          <p className="title-font mt-4 text-3xl text-white">{t.quote}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/90">{t.body}</p>
          <p className="mt-4 text-sm font-semibold text-white">{t.author}</p>
        </div>
      </article>
    </section>
  );
}
