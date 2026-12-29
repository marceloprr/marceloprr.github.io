import { ArrowUpRight } from 'lucide-react';
import type { ProjectLink } from '../../types/project';
import { YouTubeIcon } from '../ui/BrandIcons';
import { ButtonLink } from '../ui/ButtonLink';

export function ProjectLinkButton({ link }: { link: ProjectLink }) {
  const isYouTube = link.kind === 'youtube';

  return (
    <ButtonLink href={link.href} external>
      {isYouTube && <YouTubeIcon />}
      <span>
        {link.label}
        {isYouTube && <span className="sr-only"> on YouTube</span>}
      </span>
      {!isYouTube && <ArrowUpRight className="size-4" aria-hidden="true" />}
    </ButtonLink>
  );
}
