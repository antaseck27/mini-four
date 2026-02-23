import { useEffect, useState } from 'react';
import { menuItems } from '../data/siteData';
import { getMessages } from '../i18n/getMessages';
import SmartImage from './SmartImage';

function stars(count) {
  return Array.from({ length: count }, (_, i) => <span key={i}>★</span>);
}

function formatFcfa(value, language) {
  const locale = language === 'fr' ? 'fr-FR' : 'en-US';
  return `${new Intl.NumberFormat(locale).format(value)} FCFA`;
}

export default function MenuPackSection({ language }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalItems = menuItems.length;
  const t = getMessages(language).menuPack;

  useEffect(() => {
    if (totalItems <= 1) return undefined;
    const intervalId = setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalItems);
    }, 3600);

    return () => clearInterval(intervalId);
  }, [totalItems]);

  const nextItem = () => setActiveIndex((current) => (current + 1) % totalItems);
  const prevItem = () => setActiveIndex((current) => (current - 1 + totalItems) % totalItems);

  const getOffset = (index) => {
    const raw = index - activeIndex;
    if (raw > totalItems / 2) return raw - totalItems;
    if (raw < -totalItems / 2) return raw + totalItems;
    return raw;
  };

  return (
    <section id="catalogue" className="mt-20 -mx-4 sm:-mx-6 lg:-mx-10 xl:-mx-14">
      <div className="panel-surface rounded-none p-6 md:rounded-[2rem] md:p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-xs uppercase tracking-[0.22em]">{t.eyebrow}</p>
            <h2 className="title-font mt-2 text-4xl md:text-5xl">{t.title}</h2>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{t.coverflow}</p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={prevItem} className="chip rounded-full px-3 py-1.5 text-xs font-semibold">
              {t.prev}
            </button>
            <button type="button" onClick={nextItem} className="btn-primary rounded-full px-3 py-1.5 text-xs font-semibold">
              {t.next}
            </button>
          </div>
        </div>

        <div className="coverflow-scene">
          {menuItems.map((item, index) => {
            const offset = getOffset(index);
            const isVisible = Math.abs(offset) <= 2;
            const isCenter = offset === 0;
            return (
              <article
                key={item.name}
                className="coverflow-card panel-card group overflow-hidden rounded-3xl"
                style={{
                  '--offset': offset,
                  '--abs-offset': Math.abs(offset),
                  zIndex: 30 - Math.abs(offset),
                  opacity: isVisible ? 1 : 0,
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
                onClick={() => setActiveIndex(index)}
                aria-hidden={!isVisible}
              >
                <div className="hero-image h-44">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-5">
                  <h3 className="title-font text-2xl text-[var(--text-primary)]">{item.name}</h3>
                  <p className="mt-2 text-xs text-[var(--text-muted)]">{t.recipe}</p>
                  <div className="mt-3 text-xs text-[var(--accent)]">{stars(item.rating)}</div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-base font-semibold text-[var(--text-primary)] md:text-lg">
                      {formatFcfa(item.priceFcfa, language)}
                    </span>
                    <button type="button" className="btn-primary rounded-full px-4 py-1.5 text-xs font-semibold">
                      {t.add}
                    </button>
                  </div>
                </div>
                {isCenter ? <div className="coverflow-glow" /> : null}
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex justify-center gap-2">
          {menuItems.map((item, index) => (
            <button
              key={`dot-${item.name}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${t.product} ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${index === activeIndex ? 'w-9 bg-[var(--accent)]' : 'w-2.5 bg-[var(--text-muted)]/60'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
