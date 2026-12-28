import { ArrowUpRight, BadgeCheck, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { profile } from '../../data/profile';
import { sections } from '../../data/sections';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { ResumeActions } from '../ui/ResumeActions';

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const facts = [
  { Icon: MapPin, text: profile.location.display },
  { Icon: BadgeCheck, text: profile.workAuthorization.status },
  { Icon: ShieldCheck, text: profile.workAuthorization.sponsorship },
];

const channels = [
  { label: 'Email', value: profile.contact.email, href: `mailto:${profile.contact.email}`, icon: <Mail className="size-5" aria-hidden="true" />, external: false },
  { label: 'LinkedIn', value: displayUrl(profile.contact.linkedin), href: profile.contact.linkedin, icon: <LinkedInIcon className="size-5" />, external: true },
  { label: 'GitHub', value: displayUrl(profile.contact.github), href: profile.contact.github, icon: <GitHubIcon className="size-5" />, external: true },
];

export function Contact() {
  const section = sections.contact;
  return (
    <section id={section.id} aria-labelledby="contact-heading" className="container-page py-16 sm:py-24">
      <div className="card grid gap-10 overflow-hidden p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_20rem_at_0%_0%,var(--glow),transparent_70%)]"
        />
        <div className="relative">
          <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">{section.eyebrow}</p>
          <h2 id="contact-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {section.title}
          </h2>
          <p className="mt-4 leading-7 text-muted">{section.description}</p>
          <ul className="mt-8 space-y-3 text-sm text-muted">
            {facts.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3 empty:hidden">
            <ResumeActions />
          </div>
        </div>

        <ul className="relative flex min-w-0 flex-col justify-center gap-3">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 rounded-xl border border-line bg-bg/60 p-4 transition-colors hover:border-line-strong hover:bg-surface-raised"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-line bg-surface-raised text-fg">
                  {channel.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-subtle">{channel.label}</span>
                  <span className="block text-sm font-medium break-words sm:text-base">{channel.value}</span>
                  {channel.external && <span className="sr-only">(opens in a new tab)</span>}
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
