import { processSteps } from '../data/siteData';
import { getMessages } from '../i18n/getMessages';

export default function ProcessSection({ language }) {
  const t = getMessages(language).process;

  return (
    <section className="mt-20">
      <div className="mb-6">
        <p className="eyebrow text-xs uppercase tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="title-font mt-2 text-4xl text-[var(--text-primary)] md:text-5xl">{t.title}</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {processSteps.map((step, index) => (
          <article
            key={step.id}
            className="panel-surface tilt-3d animate-float-in rounded-3xl p-6"
            style={{ animationDelay: `${120 + index * 110}ms` }}
          >
            <p className="title-font z-lift text-4xl text-[var(--accent)]">{step.id}</p>
            <h3 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">{t.steps[index].title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{t.steps[index].text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
