import { useEffect, useMemo, useRef, useState } from 'react';
import { heroSlides } from '../data/siteData';
import { getMessages } from '../i18n/getMessages';
import SmartImage from './SmartImage';

export default function Hero({ language }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const isPointerDownRef = useRef(false);
  const dragStartXRef = useRef(0);

  const totalSlides = heroSlides.length;
  const activeSlide = useMemo(() => heroSlides[activeIndex], [activeIndex]);
  const t = getMessages(language).hero;
  const slideTitle = t.slideTitles[activeIndex] || activeSlide.title;
  const desc = `${slideTitle} • ${t.descSuffix}`;

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalSlides);
    }, 4200);

    return () => clearInterval(intervalId);
  }, [totalSlides]);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 18;
    const rotateX = (0.5 - py) * 16;
    setTilt({ x: rotateX, y: rotateY });

    if (!isPointerDownRef.current) return;
    const deltaX = event.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) < 70) return;

    if (deltaX < 0) {
      setActiveIndex((current) => (current + 1) % totalSlides);
    } else {
      setActiveIndex((current) => (current - 1 + totalSlides) % totalSlides);
    }
    dragStartXRef.current = event.clientX;
  };

  const handlePointerDown = (event) => {
    isPointerDownRef.current = true;
    dragStartXRef.current = event.clientX;
  };

  const resetTilt = () => {
    isPointerDownRef.current = false;
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section className="animate-float-in -mx-4 sm:-mx-6 lg:-mx-10 xl:-mx-14">
      <article
        className="hero-image hero-full panel-card super-tilt relative overflow-hidden rounded-none md:rounded-[2rem]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={resetTilt}
        onPointerCancel={resetTilt}
        onMouseLeave={resetTilt}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-2px)`,
        }}
      >
        {heroSlides.map((slide, index) => (
          <div
            key={slide.src}
            className={`hero-slide absolute inset-0 transition-all duration-[900ms] ${
              index === activeIndex ? 'opacity-100 scale-100 rotate-0 z-10' : 'opacity-0 scale-100 rotate-0 z-0'
            }`}
          >
            {slide.type === 'video' ? (
              <video className="h-full w-full object-cover" src={slide.src} autoPlay muted loop playsInline preload="metadata" />
            ) : (
              <SmartImage
                src={slide.src}
                alt={t.slideTitles[index] || slide.title}
                loading={index === activeIndex ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-cover"
              />
            )}
          </div>
        ))}

        <div className="hero-overlay absolute inset-0 z-20 flex items-end">
          <div className="w-full p-6 md:p-10">
            <div className="max-w-3xl p-1 md:p-2">
              <p className="eyebrow mb-3 inline-flex rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em]">
                {t.eyebrow}
              </p>

              <h1 className="title-font text-3xl leading-[1.06] text-[var(--text-primary)] sm:text-4xl md:text-6xl">
                {t.title}
              </h1>

              <p className="mt-3 max-w-2xl text-sm font-medium uppercase tracking-[0.18em] text-[var(--accent-soft)]">
                {t.subtitle}
              </p>

              <p className="mt-4 max-w-2xl text-sm text-[#d9dde6] md:text-base">
                {desc}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#catalogue" className="btn-primary cta-pop rounded-full px-6 py-3 text-sm font-semibold">
                  {t.viewMenu}
                </a>
                <a href="#contact" className="btn-primary cta-pop rounded-full px-6 py-3 text-sm font-semibold">
                  {t.reserveNow}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-6 top-6 z-20 rounded-full bg-black/45 px-3 py-1 text-xs text-white backdrop-blur">
          {slideTitle}
        </div>

        <div className="absolute bottom-6 right-6 z-20 flex gap-2">
          {heroSlides.map((slide, index) => (
            <button
              type="button"
              key={slide.title}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all ${index === activeIndex ? 'w-10 bg-[var(--accent)]' : 'w-2.5 bg-white/70'}`}
              aria-label={`${t.slideLabel} ${index + 1}`}
            />
          ))}
        </div>
      </article>
    </section>
  );
}
