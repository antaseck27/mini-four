import { getMessages } from '../i18n/getMessages';

export default function StatsSection({ language }) {
  const t = getMessages(language).stats;

  return (
    <section className="mt-16 grid gap-4 sm:grid-cols-3">
      {t.values.map((value, i) => (
        <article
          key={t.labels[i]}
          className="panel-surface tilt-3d animate-float-in rounded-3xl p-6"
          style={{ animationDelay: `${220 + i * 90}ms` }}
        >
          <p className="title-font text-4xl text-[var(--accent-strong)]">{value}</p>
          <p className="mt-2 text-sm uppercase tracking-[0.16em] text-[var(--text-muted)]">{t.labels[i]}</p>
        </article>
      ))}
    </section>
  );
}
