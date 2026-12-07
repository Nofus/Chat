export function getImageUrl(url: string | null | undefined): string {
  if (!url) return '';
  if (url.startsWith('http')) return url;

  const base = import.meta.env.VITE_BASE_URL || '/api'; 
  return `${base}${url}`;
}