import type { NewsItem } from './types';

// Groepeert de onderwerpen en doelgroepen van knas.nl tot zeven nieuwscategorieën.
export interface NewsGroup {
  slug: string;
  label: string;
}

export const newsGroups: NewsGroup[] = [
  { slug: 'topsport', label: 'Topsport en internationaal' },
  { slug: 'wedstrijden', label: 'Wedstrijden en NK' },
  { slug: 'jeugd', label: 'Jeugd' },
  { slug: 'opleidingen', label: 'Opleidingen en scheidsrechters' },
  { slug: 'bond', label: 'Bond en verenigingen' },
  { slug: 'hulde', label: 'Hulde en in memoriam' },
  { slug: 'media', label: 'Media' },
];

const categoryToGroup: Record<string, string> = {
  'uitslagen internationaal': 'topsport',
  titeltoernooien: 'topsport',
  'olympische spelen': 'topsport',
  topsport: 'topsport',
  atleten: 'topsport',
  'nationale training': 'topsport',
  wedstrijden: 'wedstrijden',
  opleiding: 'opleidingen',
  opleidingen: 'opleidingen',
  ranglijsten: 'wedstrijden',
  nahouw: 'wedstrijden',
  wedstrijdorganisatie: 'wedstrijden',
  regelementen: 'wedstrijden',
  reglementen: 'wedstrijden',
  jeugd: 'jeugd',
  jeugdschermen: 'jeugd',
  'opleidingen en cursussen': 'opleidingen',
  leraar: 'opleidingen',
  scheidsrechter: 'opleidingen',
  hulde: 'hulde',
  'in memoriam': 'hulde',
  'hulde en in memoriam': 'hulde',
  media: 'media',
  pers: 'media',
};

// Alles wat niet in de tabel staat (ALV, Vereniging, Vacature, Veilige Sport, Veteranen …) valt onder Bond en verenigingen.
export function newsGroupOf(category: string): string {
  const key = category.trim().toLowerCase();
  if (categoryToGroup[key]) return categoryToGroup[key];
  if (/^(ek|wk)\b/.test(key)) return 'topsport';
  if (/^(nk|njk)\b/.test(key)) return 'wedstrijden';
  return 'bond';
}

/** Vervangt de generieke broncategorie voor berichten waarvoor KNAS geen onderwerp aanlevert. */
export function newsCategoryForItem(item: Pick<NewsItem, 'category' | 'title' | 'tags'>): string {
  const category = item.category?.trim();
  const categoryKey = category?.toLowerCase();
  if (categoryKey === 'hulde' || categoryKey === 'in memoriam' || categoryKey === 'hulde en in memoriam') {
    return 'Hulde en in memoriam';
  }
  if (category && categoryKey !== 'nieuws') return category;

  const title = [item.title, ...(item.tags ?? [])].join(' ').toLowerCase();
  if (/\b(?:nk|njk|nke|nkv)\b|nederlandse (?:jeugd )?kampioenschappen/.test(title)) return 'Wedstrijden';
  if (/world fencing day|\bmedia\b|\bpers\b/.test(title)) return 'Media';
  if (/in memoriam|lid van verdienste|onderscheid(?:en|ing)?|overleden/.test(title)) return 'Hulde en in memoriam';
  if (/opleiding|trainer.?coach|scheidsrechter|licentie|schermleraren/.test(title)) return 'Opleidingen en cursussen';
  if (/\b(?:wk|ek|fie|efc|iwas)\b|wereldkampioenschap|europese kampioenschappen/.test(title)) return 'Topsport';
  if (/\bjeugd\b|jeugdkampioenschap/.test(title)) return 'Jeugd';
  if (/\bveteranen\b/.test(title)) return 'Veteranen';
  return 'Bond';
}

// Bredere filters voor de footer, plus oude adressen die nog moeten werken.
export const newsCombinedFilters: Record<string, string[]> = {
  'alle-uitslagen': ['topsport', 'wedstrijden'],
  uitslagen: ['topsport'],
  'ek-wk': ['topsport'],
  nk: ['wedstrijden'],
};

/** Groepen die bij een onderwerp uit het adres horen; leeg = alles. */
export function groupsForFilter(slug?: string | null): string[] {
  if (!slug) return [];
  if (newsCombinedFilters[slug]) return newsCombinedFilters[slug];
  return newsGroups.some((group) => group.slug === slug) ? [slug] : [];
}
