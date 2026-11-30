import './breathing-hero.css';

import type { ReactNode } from 'react';

import { Reveal } from '@/lib/animations/reveal';
import { cn } from '@/lib/utils';

export interface BreathingHeroProps {
  title: ReactNode;
  lede?: ReactNode;
  action?: ReactNode;
  media: ReactNode;
  size?: 'home' | 'page';
  className?: string;
}

export function BreathingHero( { title, lede, action, media, size = 'home', className = '' }: BreathingHeroProps ) {
  return (
    <section data-header="solid" data-size={ size } className={ cn( 'breathing-hero relative grid grid-cols-1 overflow-hidden bg-background text-foreground lg:grid-cols-2', className ) }>
      <span className="breathing-hero-circle" aria-hidden="true" />
      <div className="relative z-[1] flex flex-col items-start justify-center gap-7 px-[var(--grid-margin)] pb-14 pt-[calc(var(--site-header-height)_+_2.5rem)] lg:pb-24 lg:pr-12">
        <Reveal as="h1" variant="rise" className={ cn( 'm-0 max-sm:text-h2', size === 'home' ? 'max-w-[9ch] text-h1' : 'max-w-[11ch] text-h1' ) }>{ title }</Reveal>
        { lede && <Reveal as="p" order={ 1 } variant="rise" className="m-0 max-w-[30ch] text-large">{ lede }</Reveal> }
        { action && <Reveal order={ 2 } variant="rise">{ action }</Reveal> }
      </div>
      <Reveal order={ 1 } className="breathing-hero-media relative z-[1] [&>img]:absolute [&>img]:inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover">{ media }</Reveal>
    </section>
  );
}
