import { useState } from 'react';
import type { ProjectImage, ProjectVideo } from '../../types/project';
import { resolvePublicAsset } from '../../lib/assets';

function youtubeEmbedUrl(src: string): string | null {
  try {
    const url = new URL(src);
    if (url.hostname.includes('youtu.be')) return `https://www.youtube.com/embed/${url.pathname.replace('/', '')}`;
    const id = url.searchParams.get('v');
    if (id) return `https://www.youtube.com/embed/${id}`;
    if (url.pathname.startsWith('/embed/')) return src;
  } catch {
    return null;
  }
  return null;
}

export function ProjectGallery({ screenshots, videos }: { screenshots?: ProjectImage[]; videos?: ProjectVideo[] }) {
  const images = (screenshots ?? [])
    .map((image) => ({ ...image, resolved: resolvePublicAsset(image.src) }))
    .filter((image): image is ProjectImage & { resolved: string } => Boolean(image.resolved));
  const playableVideos = (videos ?? []).filter((video) => video.src);
  const [active, setActive] = useState(0);

  if (images.length === 0 && playableVideos.length === 0) return null;

  const current = images[active];

  return (
    <div className="space-y-8">
      {current && (
        <figure className="card overflow-hidden">
          <img
            src={current.resolved}
            alt={current.alt}
            width={1080}
            height={1920}
            loading="lazy"
            decoding="async"
            className="mx-auto max-h-[40rem] w-full bg-surface-raised object-contain"
          />
          {current.caption && <figcaption className="border-t border-line px-5 py-3 text-sm text-muted">{current.caption}</figcaption>}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto border-t border-line p-3" role="list" aria-label="Project screenshots">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-current={index === active ? 'true' : undefined}
                  aria-label={`Show screenshot ${index + 1}: ${image.alt}`}
                  className={`h-16 w-20 shrink-0 overflow-hidden rounded-md border bg-surface-raised ${
                    index === active ? 'border-accent' : 'border-line'
                  }`}
                >
                  <img src={image.resolved} alt="" width={160} height={90} loading="lazy" className="size-full object-contain" />
                </button>
              ))}
            </div>
          )}
          {current.translations && current.translations.length > 0 && (
            <div className="border-t border-line p-5">
              <h3 className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
                English translation
              </h3>
              <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm leading-6 sm:grid-cols-2">
                {current.translations.map((item) => (
                  <div key={item.original}>
                    <dt lang={item.lang ?? 'pt-BR'} className="font-medium text-fg">
                      {item.original}
                    </dt>
                    <dd className="text-muted">{item.english}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </figure>
      )}

      {playableVideos.map((video) => {
        const embed = video.kind === 'file' ? null : youtubeEmbedUrl(video.src);
        return (
          <figure key={video.src} className="card overflow-hidden">
            {embed ? (
              <iframe
                src={embed}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="aspect-video w-full"
              />
            ) : (
              <video controls preload="none" className="w-full" aria-label={video.title}>
                <source src={video.src} />
              </video>
            )}
            <figcaption className="border-t border-line px-5 py-3 text-sm text-muted">{video.title}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
