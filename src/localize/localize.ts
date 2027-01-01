import en from './languages/en.json';

const languages: Record<string, any> = { en };

export function localize(key: string, lang = 'en'): string {
  const parts = key.split('.');
  let current = languages[lang] || languages.en;
  for (const part of parts) {
    if (current && Object.prototype.hasOwnProperty.call(current, part)) {
      current = current[part];
    } else {
      return key;
    }
  }
  return typeof current === 'string' ? current : key;
}
