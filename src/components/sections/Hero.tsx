import { ArrowRight, BadgeCheck, MapPin } from 'lucide-react';
import { assets } from 'virtual:portfolio-assets';
import { profile } from '../../data/profile';
import { sections } from '../../data/sections';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { ButtonLink } from '../ui/ButtonLink';
import { ResumeActions } from '../ui/ResumeActions';

function Portrait() {
  return (
    <div className="card overflow-hidden p-2">
      <div
        className={`relative aspect-square overflow-hidden rounded-xl bg-surface-raised ${assets.photo ? '' : 'lg:aspect-[4/5]'}`}
      >
        {assets.photo ? (
          <img
            src={assets.photo}
            alt={`Portrait of ${profile.name}`}
            width={profile.assets.photoSize.width}
            height={profile.assets.photoSize.height}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="grid size-full place-items-center bg-[radial-gradient(circle_at_30%_20%,var(--accent-soft),transparent_60%),linear-gradient(160deg,var(--surface-raised),var(--bg))]"
          >
            <span aria-hidden="true" className="text-gradient text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-8xl">
              {profile.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id={sections.home.id} aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
      <div className="container-page grid items-center gap-8 pt-24 pb-16 sm:pt-36 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-xs font-medium text-muted sm:text-sm">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-success" />
            {profile.availability}
          </p>

          <h1 id="hero-heading" className="mt-6">
            <span className="text-gradient block text-4xl font-semibold tracking-tighter text-balance sm:text-6xl lg:text-7xl">
              {profile.name}
            </span>
            <span className="mt-3 block text-xl font-medium tracking-tight text-fg sm:text-2xl">{profile.title}</span>
          </h1>

          <ul aria-label="Focus areas" className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-accent sm:text-base">
            {profile.focusAreas.map((area, index) => (
              <li key={area} className="flex items-center gap-2.5">
                {area}
                {index < profile.focusAreas.length - 1 && (
                  <span aria-hidden="true" className="text-subtle">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-muted sm:text-lg sm:leading-8">
            {profile.introduction}
          </p>

          <ul className="mt-6 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-subtle" aria-hidden="true" />
              {profile.location.display}
            </li>
            <li className="flex items-start gap-2">
              <BadgeCheck className="mt-0.5 size-4 shrink-0 text-subtle" aria-hidden="true" />
              {profile.workAuthorization.summary}
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={`#${sections.projects.id}`} variant="primary" className="w-full sm:w-auto">
              View Projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ResumeActions />
            <ButtonLink href={profile.contact.linkedin} external>
              <LinkedInIcon />
              LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.contact.github} external>
              <GitHubIcon />
              GitHub
            </ButtonLink>
          </div>
        </div>

        <div className="order-first w-24 sm:w-32 lg:order-none lg:w-full">
          <Portrait />
        </div>
      </div>
    </section>
  );
}
