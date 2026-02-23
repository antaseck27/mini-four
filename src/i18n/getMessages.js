import en from '../locales/en.json';
import fr from '../locales/fr.json';

const locales = { fr, en };

export function getMessages(language) {
  return locales[language] || locales.fr;
}
