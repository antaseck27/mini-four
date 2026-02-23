import { trackWhatsAppClick } from '../utils/analytics';
import { getMessages } from '../i18n/getMessages';

function formatFcfa(value, language) {
  const locale = language === 'fr' ? 'fr-FR' : 'en-US';
  return `${new Intl.NumberFormat(locale).format(value)} FCFA`;
}

export default function PricingPacksSection({ language }) {
  const t = getMessages(language).pricing;
  const packs = t.packs;

  return (
    <section className="mt-20">
      <div className="mb-6">
        <p className="eyebrow text-xs uppercase tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="title-font mt-2 text-4xl text-[var(--text-primary)] md:text-5xl">{t.title}</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {packs.map((pack) => (
          <article key={pack.name} className="panel-card tilt-3d rounded-3xl p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">{pack.name}</p>
            <p className="title-font mt-2 text-4xl text-[var(--accent)]">{formatFcfa(pack.price, language)}</p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{pack.subtitle}</p>

            <ul className="mt-4 space-y-2">
              {pack.items.map((item) => (
                <li key={item} className="text-sm text-[var(--text-muted)]">
                  • {item}
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/221776899405"
              onClick={() => trackWhatsAppClick(`pricing_${pack.name.replace(/\s+/g, '_').toLowerCase()}`)}
              className="btn-primary cta-pop mt-6 inline-flex rounded-full px-5 py-2 text-sm font-semibold"
            >
              {t.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
