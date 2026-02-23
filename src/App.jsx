import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import MenuPackSection from './components/MenuPackSection';
import CatalogSection from './components/CatalogSection';
import GallerySection from './components/GallerySection';
import ProcessSection from './components/ProcessSection';
import WhyUsSection from './components/WhyUsSection';
import AboutSection from './components/AboutSection';
import PricingPacksSection from './components/PricingPacksSection';
import ContactSection from './components/ContactSection';
import LegalSection from './components/LegalSection';
import Footer from './components/Footer';

const STORAGE_KEY = 'mini-four-theme';
const LANGUAGE_STORAGE_KEY = 'mini-four-language';

function getInitialTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState(() => localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'fr');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'fr' ? 'en' : 'fr'));
  };

  return (
    <div className="app-shell min-h-screen text-[var(--text-primary)]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} language={language} onToggleLanguage={toggleLanguage} />

      <main className="w-full px-4 pb-10 pt-28 sm:px-6 sm:pb-12 sm:pt-32 md:pb-14 lg:px-10 xl:px-14">
        <Hero language={language} />
        <StatsSection language={language} />
        <AboutSection language={language} />
        <MenuPackSection language={language} />
        <CatalogSection language={language} />
        <ProcessSection language={language} />
        <GallerySection language={language} />
        <WhyUsSection language={language} />
        <PricingPacksSection language={language} />
        <ContactSection language={language} />
        <LegalSection language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}
