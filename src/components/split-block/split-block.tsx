import './split-block.css';

import type { ReactNode } from 'react';

import { Reveal } from '@/lib/animations/reveal';
import { cn } from '@/lib/utils';

export interface SplitBlockProps {
  ground: string;
  media?: ReactNode;
  side?: 'left' | 'right';
  text?: ReactNode;
  ink?: string;
  shape?: ReactNode;
  variant?: 'ruled' | 'full';
  action?: ReactNode;
  edge?: 'straight' | 'diagonal';
  className?: string;
}

function FullSplitBlock( { ground, media, side = 'left', text, ink, action, edge = 'straight', className = '' }: SplitBlockProps ) {
  return (
    <section data-header="solid" className={ cn( 'grid grid-cols-1', media ? 'md:min-h-svh md:grid-cols-2' : 'py-10 md:py-16', className ) } style={ { backgroundColor: ground, color: ink } }>
      <div className={ cn( 'flex flex-col items-center justify-between gap-16 px-[var(--grid-margin)] pb-12 pt-[calc(var(--site-header-height)_+_3rem)] text-center', side === 'right' && 'md:order-2' ) }>
        <span aria-hidden="true" />
        { text && <Reveal as="h2" variant="rise" className="m-0 text-h1 max-sm:text-h2">{ text }</Reveal> }
        { action ? <Reveal order={ 2 } variant="rise">{ action }</Reveal> : <span aria-hidden="true" /> }
      </div>
      { media && <div className={ cn( 'split-block-photo', edge === 'straight' && 'p-[15px]' ) } data-edge={ edge } data-side={ side }>
        <div className="relative aspect-[4/5] h-full overflow-hidden md:aspect-auto [&>img]:absolute [&>img]:inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover">{ media }</div>
      </div> }
    </section>
  );
}

export function SplitBlock( props: SplitBlockProps ) {
  const { ground, media, side = 'left', text, ink, shape, variant = 'ruled', className = '' } = props;
  if ( variant === 'full' ) {
    return <FullSplitBlock { ...props } />;
  }
  return (
    <section data-header="solid" className={ cn( 'bg-background px-[var(--grid-margin)] py-10 text-foreground', className ) }>
      <hr className="m-0 mb-10 h-px border-0 bg-current opacity-20" />
      <Reveal className="grid grid-cols-1 lg:aspect-[1356/757] lg:grid-cols-2">
        <div className={ cn( 'flex aspect-[4/5] flex-col items-center justify-center gap-8 p-10 lg:aspect-auto', side === 'right' && 'lg:order-2' ) } style={ { backgroundColor: ground, color: ink } }>
          { shape && <Reveal order={ 2 } variant="rise" className="size-20">{ shape }</Reveal> }
          { text && <Reveal as="p" order={ 3 } variant="rise" className="type-heading m-0 max-w-[34rem] text-center text-h2">{ text }</Reveal> }
        </div>
        <div className="relative aspect-[4/5] overflow-hidden lg:aspect-auto [&>img]:absolute [&>img]:inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover">{ media }</div>
      </Reveal>
    </section>
  );
}
