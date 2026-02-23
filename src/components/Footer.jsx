import { trackWhatsAppClick } from '../utils/analytics';
import { getMessages } from '../i18n/getMessages';

export default function Footer({ language }) {
  const t = getMessages(language).footer;

  return (
    <footer className="w-full px-4 pb-8 pt-3 sm:px-6 sm:pt-4 lg:px-10 xl:px-14">
      <div className="panel-surface rounded-3xl p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-3">
          <section>
            <p className="eyebrow text-xs uppercase tracking-[0.2em]">{t.brand}</p>
            <p className="mt-3 text-sm text-[var(--text-muted)]">{t.brandDesc}</p>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">{t.schedule}</h3>
            <p className="mt-3 text-sm text-[var(--text-muted)]">{t.monSat}</p>
            <p className="text-sm text-[var(--text-muted)]">{t.sunday}</p>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">{t.social}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="https://wa.me/221776899405"
                onClick={() => trackWhatsAppClick('footer')}
                className="chip rounded-full px-3 py-1.5 text-xs"
              >
                WhatsApp
              </a>
              <a href="https://instagram.com" className="chip rounded-full px-3 py-1.5 text-xs">
                Instagram
              </a>
              <a href="https://facebook.com" className="chip rounded-full px-3 py-1.5 text-xs">
                Facebook
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Scat+Urbam+Dakar"
                target="_blank"
                rel="noreferrer"
                className="chip rounded-full px-3 py-1.5 text-xs"
              >
                {t.googleBusiness}
              </a>
            </div>
            <p className="mt-3 text-sm text-[var(--text-muted)]">{t.zone}</p>
          </section>
        </div>

        <div className="mt-6 border-t border-[var(--panel-border)] pt-4 text-xs text-[var(--text-muted)]">
          <div className="flex flex-wrap gap-3">
            <a href="#mentions-legales" className="hover:text-[var(--text-primary)]">
              {t.legal}
            </a>
            <a href="#politique-confidentialite" className="hover:text-[var(--text-primary)]">
              {t.privacy}
            </a>
            <a href="#cgv" className="hover:text-[var(--text-primary)]">
              {t.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
