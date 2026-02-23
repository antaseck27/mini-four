import { products } from '../data/siteData';
import { getMessages } from '../i18n/getMessages';
import SmartImage from './SmartImage';

export default function CatalogSection({ language }) {
  const t = getMessages(language).catalog;

  return (
    <section className="mt-20">
      <div className="mb-6">
        <p className="eyebrow text-xs uppercase tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="title-font mt-2 text-4xl text-[var(--text-primary)] md:text-5xl">{t.title}</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product, index) => (
          <article key={product.name} className="panel-card tilt-3d group overflow-hidden rounded-[1.8rem]">
            <div className="hero-image relative h-72 overflow-hidden">
              <SmartImage
                src={product.image}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="title-font text-2xl text-[var(--text-primary)]">{product.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{t.productTexts[index]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
