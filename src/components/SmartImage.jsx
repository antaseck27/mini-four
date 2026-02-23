import { useEffect, useMemo, useState } from 'react';

const FALLBACK_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.avif'];

function hasExtension(path) {
  return /\.[a-zA-Z0-9]{2,5}($|\?)/.test(path);
}

function buildCandidates(src) {
  if (!src || hasExtension(src) || src.startsWith('data:') || src.startsWith('blob:')) {
    return [src];
  }
  return FALLBACK_EXTENSIONS.map((ext) => `${src}${ext}`);
}

export default function SmartImage({ src, alt, ...props }) {
  const candidates = useMemo(() => buildCandidates(src), [src]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [src]);

  const activeSrc = candidates[currentIndex] || src;

  const handleError = () => {
    setCurrentIndex((index) => (index + 1 < candidates.length ? index + 1 : index));
  };

  return <img src={activeSrc} alt={alt} onError={handleError} {...props} />;
}
