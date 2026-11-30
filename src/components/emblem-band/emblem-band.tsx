import './emblem-band.css';

import type { ReactNode } from 'react';

import { TextLink } from '@/components/base/text-link';
import { Reveal } from '@/lib/animations/reveal';
import { cn } from '@/lib/utils';

export interface EmblemBandProps {
  title: ReactNode;
  lede?: ReactNode;
  links?: { label: string; href: string }[];
  ground: string;
  ink: string;
  className?: string;
}

function Doorway() {
  return (
    <svg viewBox="0 0 400 480" className="emblem-band-doorway h-full w-full" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M60 460V200a140 140 0 0 1 280 0v260" />
      <path d="M100 460V210a100 100 0 0 1 200 0v250" />
      <circle className="emblem-band-sun" cx="200" cy="230" r="58" />
      <path d="M300 460l70-34V206l-70-6" />
      <path d="M20 460h360" />
      <path d="M140 400h120M160 430h80" />
    </svg>
  );
}

export function EmblemBand( { title, lede, links = [], ground, ink, className = '' }: EmblemBandProps ) {
  return (
    <section data-header="solid" className={ cn( 'grid grid-cols-1 items-center gap-12 px-[var(--grid-margin)] py-20 lg:min-h-svh lg:grid-cols-2 lg:gap-[var(--grid-gutter)] lg:py-24', className ) } style={ { backgroundColor: ground, color: ink } }>
      <div className="flex flex-col items-start gap-7">
        <Reveal as="h2" variant="rise" className="m-0 max-w-[16ch] text-h2">{ title }</Reveal>
        { lede && <Reveal as="p" order={ 1 } variant="rise" className="m-0 max-w-[36ch] text-large">{ lede }</Reveal> }
        { links.length > 0 && (
          <Reveal order={ 2 } variant="rise" className="flex flex-wrap gap-3">
            { links.map( link => (
              <TextLink key={ link.href + link.label } href={ link.href } className="rounded-full border border-current px-5 py-2.5 transition-colors hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)]">{ link.label } →</TextLink>
            ) ) }
          </Reveal>
        ) }
      </div>
      <Reveal order={ 1 } className="mx-auto aspect-[400/480] w-full max-w-[30rem]">
        <Doorway />
      </Reveal>
    </section>
  );
}
