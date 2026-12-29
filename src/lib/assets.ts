import { assets } from 'virtual:portfolio-assets';

export function resolvePublicAsset(src: string): string | null {
  return assets.screenshots[src] ?? null;
}
