// Website photos (public/images) are by Emmie; news photos and brand assets are not.
export const PHOTO_CREDIT = 'Foto: Emmie';

export function photoCreditFor(src?: string): string | null {
  if (!src) return null;
  const path = src.replace(/^\.?\//, '');
  if (!path.startsWith('images/') || path.startsWith('images/news/') || path.startsWith('images/brand/')) return null;
  return PHOTO_CREDIT;
}
