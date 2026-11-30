import type { ReactNode } from 'react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { TextLink } from '@/components/base/text-link';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Reveal } from '@/lib/animations/reveal';
import { cn } from '@/lib/utils';

export interface TeamPerson {
  id: string;
  name: string;
  pronouns?: string;
  role: string;
  tags: string[];
  bio: ReactNode;
  photo: ReactNode;
  href?: string;
}

export interface TeamGridProps {
  title: ReactNode;
  heading?: 'h1' | 'h2';
  intro?: ReactNode;
  action?: ReactNode;
  filters?: { id: string; label: string }[];
  people: TeamPerson[];
  bookHref?: string;
  bios?: 'dialog' | 'inline';
  className?: string;
}

const photoFrame = 'relative block aspect-[4/5] w-full overflow-hidden rounded-[18px] [&>img]:absolute [&>img]:inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:transition-transform [&>img]:duration-500 group-hover:[&>img]:scale-[1.03] motion-reduce:group-hover:[&>img]:scale-100';

function Name( { person }: { person: TeamPerson } ) {
  return <>{ person.name }{ person.pronouns && <span className="text-small [font-family:var(--font-body)]"> ({ person.pronouns })</span> }</>;
}

function FilterChip( { id, label, chosen, onChoose }: { id: string; label: string; chosen: boolean; onChoose: ( id: string ) => void } ) {
  const onClick = useCallback( () => {
    onChoose( id );
  }, [ id, onChoose ] );

  return (
    <button
      type="button"
      aria-pressed={ chosen }
      onClick={ onClick }
      className={ cn( 'cursor-pointer rounded-full border border-current px-4 py-2 text-small transition-colors', chosen ? 'bg-foreground text-background' : 'bg-transparent text-inherit hover:bg-foreground/10' ) }
    >
      { label }
    </button>
  );
}

function PersonCard( { person, order, onOpen, inline, bookHref }: { person: TeamPerson; order: number; onOpen: ( id: string ) => void; inline: boolean; bookHref?: string } ) {
  const onClick = useCallback( () => {
    onOpen( person.id );
  }, [ onOpen, person.id ] );

  if ( inline ) {
    return (
      <Reveal as="li" order={ order % 4 } variant="rise">
        <div className="relative flex flex-col gap-3">
          <span id={ person.id } className="absolute -top-[calc(var(--site-header-height)_+_1.5rem)]" aria-hidden="true" />
          <span className={ photoFrame }>{ person.photo }</span>
          <span className="text-meta">{ person.role }</span>
          <h3 className="m-0 text-h4"><Name person={ person } /></h3>
          <div className="flex flex-col gap-3 [&_p]:m-0">{ person.bio }</div>
          { bookHref && <TextLink href={ bookHref } className="self-start">Book a call with { person.name.split( ' ' )[0] } →</TextLink> }
        </div>
      </Reveal>
    );
  }

  if ( person.href ) {
    return (
      <Reveal as="li" order={ order % 4 } variant="rise">
        <Link to={ person.href } className="group flex w-full flex-col gap-3 text-left text-inherit no-underline">
          <span className={ photoFrame }>{ person.photo }</span>
          <span className="text-meta">{ person.role }</span>
          <span className="type-heading text-h4"><Name person={ person } /></span>
          <span className="text-small underline underline-offset-4">Read more</span>
        </Link>
      </Reveal>
    );
  }

  return (
    <Reveal as="li" order={ order % 4 } variant="rise">
      <button type="button" onClick={ onClick } aria-haspopup="dialog" className="group flex w-full cursor-pointer flex-col gap-3 border-0 bg-transparent p-0 text-left text-inherit">
        <span className={ photoFrame }>{ person.photo }</span>
        <span className="text-meta">{ person.role }</span>
        <span className="type-heading text-h4"><Name person={ person } /></span>
        <span className="text-small underline underline-offset-4">Read bio</span>
      </button>
    </Reveal>
  );
}

export function TeamGrid( { title, heading = 'h2', intro, action, filters, people, bookHref, bios = 'dialog', className = '' }: TeamGridProps ) {
  const Heading = heading;
  const [ filter, setFilter ] = useState( filters?.[0]?.id ?? 'all' );
  const [ open, setOpen ] = useState<string | null>( null );
  const openerRef = useRef<HTMLElement | null>( null );
  const allId = filters?.[0]?.id ?? 'all';
  const shown = useMemo( () => filter === allId ? people : people.filter( p => p.tags.includes( filter ) ), [ allId, filter, people ] );
  const person = people.find( p => p.id === open );

  const onOpen = useCallback( ( id: string ) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen( id );
  }, [] );

  const onOpenChange = useCallback( ( next: boolean ) => {
    if ( !next ) {
      setOpen( null );
    }
  }, [] );

  const onCloseAutoFocus = useCallback( ( event: Event ) => {
    event.preventDefault();
    openerRef.current?.focus();
  }, [] );

  return (
    <section data-header="solid" className={ cn( 'bg-background px-[var(--grid-margin)] py-20 text-foreground lg:py-28', heading === 'h1' && 'pt-[calc(var(--site-header-height)_+_3rem)]', className ) }>
      <div className="mb-10 flex flex-col gap-5 lg:mb-14">
        <Reveal as={ Heading } variant="rise" className={ cn( 'm-0', heading === 'h1' ? 'text-h1 max-sm:text-h2' : 'text-h2' ) }>{ title }</Reveal>
        { intro && <Reveal as="p" order={ 1 } variant="rise" className="m-0 max-w-[46ch] text-large">{ intro }</Reveal> }
        { action && <Reveal order={ 2 } variant="rise">{ action }</Reveal> }
      </div>
      { filters && (
        <div role="group" aria-label="Filter by specialty" className="mb-10 flex flex-wrap gap-2">
          { filters.map( f => <FilterChip key={ f.id } id={ f.id } label={ f.label } chosen={ f.id === filter } onChoose={ setFilter } /> ) }
        </div>
      ) }
      <p className="sr-only" aria-live="polite">{ shown.length } { shown.length === 1 ? 'person' : 'people' }</p>
      <ul className="m-0 grid list-none grid-cols-2 gap-x-[var(--grid-gutter)] gap-y-12 p-0 lg:grid-cols-4">
        { shown.map( ( p, i ) => <PersonCard key={ p.id } person={ p } order={ i } onOpen={ onOpen } inline={ bios === 'inline' } bookHref={ bookHref } /> ) }
      </ul>
      <Dialog open={ person !== undefined } onOpenChange={ onOpenChange }>
        { person && (
          <DialogContent onCloseAutoFocus={ onCloseAutoFocus } aria-describedby={ undefined } className="themed-type max-h-[90svh] max-w-3xl overflow-y-auto rounded-[18px] bg-background sm:rounded-[18px] text-foreground sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] [&>img]:absolute [&>img]:inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover">{ person.photo }</div>
            <div className="flex flex-col gap-4">
              <p className="m-0 text-meta">{ person.role }</p>
              <DialogTitle className="m-0 text-h3 font-normal leading-[var(--heading-font-line-height)] tracking-normal">{ person.name }{ person.pronouns && <span className="text-small [font-family:var(--font-body)]"> ({ person.pronouns })</span> }</DialogTitle>
              <div className="flex flex-col gap-3 [&_p]:m-0">{ person.bio }</div>
              { bookHref && <div className="mt-2"><TextLink href={ bookHref }>Book a call with { person.name.split( ' ' )[0] } →</TextLink></div> }
            </div>
          </DialogContent>
        ) }
      </Dialog>
    </section>
  );
}
