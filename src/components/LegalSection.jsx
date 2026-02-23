import { getMessages } from '../i18n/getMessages';

export default function LegalSection({ language }) {
  const t = getMessages(language).legal;

  return (
    <section id="legal" className="mt-20">
      <div className="mb-6">
        <p className="eyebrow text-xs uppercase tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="title-font mt-2 text-4xl text-[var(--text-primary)] md:text-5xl">{t.title}</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <article id="mentions-legales" className="panel-card rounded-3xl p-6">
          <h3 className="title-font text-2xl text-[var(--text-primary)]">{t.cards[0].title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{t.cards[0].text}</p>
        </article>

        <article id="politique-confidentialite" className="panel-card rounded-3xl p-6">
          <h3 className="title-font text-2xl text-[var(--text-primary)]">{t.cards[1].title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{t.cards[1].text}</p>
        </article>

        <article id="cgv" className="panel-card rounded-3xl p-6">
          <h3 className="title-font text-2xl text-[var(--text-primary)]">{t.cards[2].title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{t.cards[2].text}</p>
        </article>
      </div>
    </section>
  );
}
