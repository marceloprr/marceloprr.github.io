import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Project } from '../../types/project';
import { AppLink } from '../ui/AppLink';
import { ButtonLink } from '../ui/ButtonLink';
import { GitHubIcon } from '../ui/BrandIcons';
import { ProjectArchitecture } from './ProjectArchitecture';
import { ProjectGallery } from './ProjectGallery';
import { ProjectHero } from './ProjectHero';
import { ProjectLinkButton } from './ProjectLinkButton';
import { BulletList, NoteList, Paragraphs, ProjectSection } from './ProjectSection';
import { ProjectTechnologyStack } from './ProjectTechnologyStack';

function hasItems<T>(items: T[] | undefined): items is T[] {
  return Boolean(items && items.length > 0);
}

export function ProjectDetail({ project }: { project: Project }) {
  const showSource = project.repositoryVisibility === 'public' && Boolean(project.repositoryUrl);
  const extraLinks = project.links ?? [];
  const hasLinks = showSource || Boolean(project.liveDemoUrl) || Boolean(project.websiteUrl) || extraLinks.length > 0;
  const hasMedia = hasItems(project.screenshots) || hasItems(project.videos) || Boolean(project.liveDemoUrl);

  return (
    <article>
      <AppLink href="/projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to projects
      </AppLink>

      <div className="mt-8">
        <ProjectHero project={project} />
      </div>

      <ProjectSection id="overview" title="Product Overview">
        <Paragraphs items={project.overview} />
      </ProjectSection>

      {hasItems(project.context) && (
        <ProjectSection id="context" title="Language and Context">
          <NoteList items={project.context} />
        </ProjectSection>
      )}

      <ProjectSection id="problem" title="Problem">
        <Paragraphs items={project.problem} />
      </ProjectSection>

      <ProjectSection id="solution" title="Solution">
        <Paragraphs items={project.solution} />
      </ProjectSection>

      {hasItems(project.features) && (
        <ProjectSection id="features" title="Key Features">
          <BulletList items={project.features} />
        </ProjectSection>
      )}

      {hasItems(project.technologyStack) && (
        <ProjectSection id="stack" title="Technology Stack">
          <ProjectTechnologyStack groups={project.technologyStack} />
        </ProjectSection>
      )}

      {project.architecture && (
        <ProjectSection id="architecture" title="System Architecture">
          <ProjectArchitecture architecture={project.architecture} />
        </ProjectSection>
      )}

      {hasItems(project.challenges) && (
        <ProjectSection id="challenges" title="Engineering Challenges">
          <NoteList items={project.challenges} />
        </ProjectSection>
      )}

      {hasItems(project.decisions) && (
        <ProjectSection id="decisions" title="Engineering Decisions">
          <NoteList items={project.decisions} />
        </ProjectSection>
      )}

      {hasMedia && (
        <ProjectSection id="media" title="Screenshots and Demonstrations">
          <ProjectGallery screenshots={project.screenshots} videos={project.videos} />
          {project.liveDemoUrl && (
            <p className="mt-6">
              <ButtonLink href={project.liveDemoUrl} external>
                Open live application
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </p>
          )}
        </ProjectSection>
      )}

      {hasItems(project.testing) && (
        <ProjectSection id="testing" title="Testing and Quality">
          <BulletList items={project.testing} />
        </ProjectSection>
      )}

      {hasItems(project.results) && (
        <ProjectSection id="results" title="Results">
          <BulletList items={project.results} />
        </ProjectSection>
      )}

      {hasItems(project.futureImprovements) && (
        <ProjectSection id="future" title="Future Improvements">
          <BulletList items={project.futureImprovements} />
        </ProjectSection>
      )}

      {hasLinks && (
        <ProjectSection id="links" title="Project Links">
          <div className="flex flex-wrap gap-3">
            {showSource && project.repositoryUrl && (
              <ButtonLink href={project.repositoryUrl} external variant="primary">
                <GitHubIcon />
                View Source Code
              </ButtonLink>
            )}
            {project.liveDemoUrl && (
              <ButtonLink href={project.liveDemoUrl} external>
                Live Demo
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            )}
            {project.websiteUrl && (
              <ButtonLink href={project.websiteUrl} external>
                Project Website
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            )}
            {extraLinks.map((link) => (
              <ProjectLinkButton key={link.href} link={link} />
            ))}
          </div>
        </ProjectSection>
      )}
    </article>
  );
}
