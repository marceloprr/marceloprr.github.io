import { Download, FileText } from 'lucide-react';
import { assets } from 'virtual:portfolio-assets';
import { ButtonLink } from './ButtonLink';

/** Renders nothing when the resume PDF is not present in `public/`. */
export function ResumeActions() {
  if (!assets.resume) return null;
  const fileName = assets.resume.split('/').pop();

  return (
    <>
      <ButtonLink href={assets.resume} external>
        <FileText className="size-4" aria-hidden="true" />
        View Resume
      </ButtonLink>
      <ButtonLink href={assets.resume} download={fileName}>
        <Download className="size-4" aria-hidden="true" />
        Download Resume
      </ButtonLink>
    </>
  );
}
