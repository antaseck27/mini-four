import { useState } from 'react';
import { gallery } from '../data/siteData';
import { getMessages } from '../i18n/getMessages';
import SmartImage from './SmartImage';

export default function GallerySection({ language }) {
  const [activeCard, setActiveCard] = useState(null);
  const t = getMessages(language).gallery;

  const toggleCard = (index) => {
    setActiveCard((current) => (current === index ? null : index));
  };

  return (
    <section className="mt-20">
      <div className="mb-6">
        <p className="eyebrow text-xs uppercase tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="title-font mt-2 text-4xl text-[var(--text-primary)] md:text-5xl">{t.title}</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {gallery.map((item, i) => (
          <button
            type="button"
            key={item.title}
            onClick={() => toggleCard(i)}
            className="hero-image panel-card tilt-3d group animate-float-in overflow-hidden rounded-3xl text-left focus:outline-none"
            style={{ animationDelay: `${120 + i * 70}ms` }}
            aria-label={`${t.ariaPrefix} ${t.titles[i]}`}
          >
            <SmartImage
              src={item.image}
              alt={t.titles[i]}
              loading="lazy"
              decoding="async"
              className="h-64 w-full object-cover"
            />
            <div
              className={`absolute inset-x-3 bottom-3 z-10 rounded-xl border border-white/20 bg-black/45 p-3 text-white backdrop-blur transition-all duration-300 ${
                activeCard === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0'
              }`}
            >
              <p className="text-sm font-semibold">{t.titles[i]}</p>
              <p className="mt-1 text-xs text-white/85">{t.caption}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
