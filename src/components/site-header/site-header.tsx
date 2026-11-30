import '@/styles/site-grid.css';
import './menu-sheet.css';

import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';
import { TextLink } from '../base/text-link';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const noCleanup = (): void => undefined;

export interface SiteHeaderLink {
  label: string;
  href: string;
  /** Optional dropdown items (desktop: hover/focus panel; mobile menu: indented list). */
  children?: SiteHeaderLink[];
}

const blurSelf = ( event: MouseEvent<HTMLElement> ) => {
  event.currentTarget.blur();
};

function NavItem( { link }: { link: SiteHeaderLink } ) {
  if ( !link.children?.length ) {
    return <TextLink href={ link.href } underline="hover" className="whitespace-nowrap">{ link.label }</TextLink>;
  }
  return (
    <div className="group relative">
      <TextLink href={ link.href } underline="hover" aria-haspopup="true" className="whitespace-nowrap" onClick={ blurSelf }>
        { link.label }<span aria-hidden="true" className="ml-1 inline-block text-small transition-transform group-hover:rotate-180 group-focus-within:rotate-180">▾</span>
      </TextLink>
      <div className="invisible absolute left-0 top-full z-[120] pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="m-0 flex min-w-[250px] list-none flex-col gap-3 rounded-[var(--radius)] bg-background p-5 text-foreground shadow-[0_12px_40px_rgba(0,0,0,0.14)]">
          { link.children.map( child => (
            <li key={ child.href }><TextLink href={ child.href } underline="hover" className="whitespace-nowrap" onClick={ blurSelf }>{ child.label }</TextLink></li>
          ) ) }
        </ul>
      </div>
    </div>
  );
}

export interface SiteHeaderProps {
  name: string;
  logo?: ReactNode;
  logoOnDark?: ReactNode;
  home?: string;
  start?: SiteHeaderLink[];
  end?: SiteHeaderLink[];
  overlay?: boolean;
  menu?: 'bar' | 'sheet';
  sheetGround?: string;
  sheetFoot?: ReactNode;
  sheetEnter?: 'fade' | 'wipe';
  className?: string;
}

function MenuSheet( { name, links, ground, foot, enter }: { name: string; links: SiteHeaderLink[]; ground: string; foot?: ReactNode; enter: 'fade' | 'wipe' } ) {
  const [ open, setOpen ] = useState( false );

  const onPick = useCallback( () => {
    setOpen( false );
  }, [] );

  return (
    <Dialog open={ open } onOpenChange={ setOpen }>
      <DialogTrigger asChild>
        <Button variant="ghost" className="h-auto p-0 text-inherit hover:bg-transparent hover:text-inherit">Menu</Button>
      </DialogTrigger>
      <DialogContent
        data-enter={ enter }
        className="menu-sheet themed-type left-0 top-0 z-[110] flex h-svh w-screen max-w-none translate-x-0 translate-y-0 flex-col justify-between gap-10 overflow-y-auto rounded-none border-0 px-[var(--grid-margin)] pb-6 pt-5 text-foreground shadow-none data-[state=closed]:slide-out-to-left-0 data-[state=closed]:slide-out-to-top-0 data-[state=open]:slide-in-from-left-0 data-[state=open]:slide-in-from-top-0 data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100 sm:rounded-none [&>button:last-child]:right-[var(--grid-margin)] [&>button:last-child]:top-5"
        style={ { backgroundColor: ground } }
      >
        <DialogTitle className="type-brand m-0 text-small [font-family:var(--font-body)]">{ name }</DialogTitle>
        <DialogDescription className="sr-only">Every page on the site</DialogDescription>
        <nav aria-label="Menu" className="flex flex-col items-center">
          { links.map( ( link, i ) => (
            <TextLink key={ link.href } href={ link.href } underline="hover" onClick={ onPick } style={ { '--menu-i': i } as CSSProperties } className="menu-sheet-link type-heading text-h2 leading-[1.1]">{ link.label }</TextLink>
          ) ) }
        </nav>
        <div className="menu-sheet-foot text-small">{ foot }</div>
      </DialogContent>
    </Dialog>
  );
}

function MobileMenu( { name, home, links }: { name: string; home: string; links: SiteHeaderLink[] } ) {
  const [ open, setOpen ] = useState( false );
  const close = useCallback( () => setOpen( false ), [] );
  return (
    <Dialog open={ open } onOpenChange={ setOpen }>
      <DialogTrigger asChild>
        <Button variant="ghost" className="h-auto p-0 text-inherit hover:bg-transparent hover:text-inherit xl:hidden">Menu</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto bg-background text-foreground">
        <DialogTitle className="type-brand text-small [font-family:var(--font-heading)] [font-weight:var(--font-heading-weight)]">{ name }</DialogTitle>
        <DialogDescription className="sr-only">Site navigation</DialogDescription>
        <nav className="grid gap-4 pt-2" aria-label="Menu">
          <TextLink href={ home } underline="hover" onClick={ close } className="justify-self-start text-h3 [font-family:var(--font-heading)]">Home</TextLink>
          { links.map( link => (
            <div key={ link.href } className="grid gap-2">
              <TextLink href={ link.href } underline="hover" onClick={ close } className="justify-self-start text-h3 [font-family:var(--font-heading)]">{ link.label }</TextLink>
              { link.children && (
                <div className="grid gap-2 pl-4">
                  { link.children.map( child => (
                    <TextLink key={ child.href } href={ child.href } underline="hover" onClick={ close } className="justify-self-start">{ child.label }</TextLink>
                  ) ) }
                </div>
              ) }
            </div>
          ) ) }
        </nav>
      </DialogContent>
    </Dialog>
  );
}

type Under = { kind: 'page' } | { kind: 'media' } | { kind: 'solid'; ground: string; ink: string };

function isLightInk( colour: string ): boolean {
  const [ r = 0, g = 0, b = 0 ] = ( colour.match( /\d+(\.\d+)?/g ) ?? [] ).map( Number );
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

function isTransparent( colour: string ): boolean {
  return colour === 'transparent' || /rgba\(.*,\s*0\)$/.test( colour );
}

export function SiteHeader( { name, logo, logoOnDark, home = '/', start = [], end = [], overlay = false, menu = 'bar', sheetGround = 'var(--color-accent)', sheetFoot, sheetEnter = 'fade', className = '' }: SiteHeaderProps ) {
  const ref = useRef<HTMLElement>( null );
  const [ under, setUnder ] = useState<Under>( { kind: 'page' } );

  useEffect( () => {
    const header = ref.current;
    if ( !header ) {
      return noCleanup;
    }
    let observer: IntersectionObserver | null = null;
    const inBand = new Set<HTMLElement>();

    const pick = () => {
      const el = [ ...inBand ].pop();
      if ( !el ) {
        setUnder( { kind: 'page' } );
        return;
      }
      if ( el.dataset.header === 'over-media' ) {
        setUnder( { kind: 'media' } );
        return;
      }
      const style = getComputedStyle( el );
      setUnder( isTransparent( style.backgroundColor ) ?
        { kind: 'page' } :
        { kind: 'solid', ground: style.backgroundColor, ink: style.color } );
    };

    const watch = () => {
      observer?.disconnect();
      inBand.clear();
      const height = header.offsetHeight;
      observer = new IntersectionObserver( entries => {
        entries.forEach( entry => {
          if ( entry.isIntersecting ) {
            inBand.add( entry.target as HTMLElement );
          } else {
            inBand.delete( entry.target as HTMLElement );
          }
        } );
        pick();
      }, { rootMargin: `-${ height }px 0px -${ Math.max( 0, window.innerHeight - height - 1 ) }px 0px` } );
      document.querySelectorAll( '[data-header]' ).forEach( el => observer?.observe( el ) );
    };

    watch();
    window.addEventListener( 'resize', watch );
    return () => {
      window.removeEventListener( 'resize', watch );
      observer?.disconnect();
    };
  }, [] );

  const onDark = under.kind === 'media' || ( under.kind === 'solid' && isLightInk( under.ink ) );
  const solid: CSSProperties | undefined = under.kind === 'solid' ? { backgroundColor: under.ground, color: under.ink } : undefined;
  const headerClass = cn(
    overlay ? 'fixed inset-x-0 top-0' : 'sticky top-0',
    'z-[100] flex h-[var(--site-header-height)] items-center justify-between',
    'px-[var(--grid-margin)] [font-family:var(--font-body)] transition-colors duration-100',
    under.kind === 'page' && 'bg-background text-foreground',
    under.kind === 'media' && 'bg-gradient-to-b from-black/35 to-transparent text-white',
    className
  );

  if ( menu === 'sheet' ) {
    return (
      <header ref={ ref } style={ solid } data-over-media={ under.kind === 'media' ? 'true' : undefined } className={ headerClass }>
        <TextLink href={ home } underline="hover" className="type-brand whitespace-nowrap text-small">{ name }</TextLink>
        <MenuSheet name={ name } links={ [ ...start, ...end ] } ground={ sheetGround } foot={ sheetFoot } enter={ sheetEnter } />
      </header>
    );
  }

  return (
    <header
      ref={ ref }
      style={ solid }
      data-over-media={ under.kind === 'media' ? 'true' : undefined }
      className={ cn(
        overlay ? 'fixed inset-x-0 top-0' : 'sticky top-0',
        'z-[100] flex h-[var(--site-header-height)] items-center justify-between',
        'px-[var(--grid-margin)] [font-family:var(--font-body)] transition-colors duration-100',
        under.kind === 'page' && 'bg-background text-foreground',
        under.kind === 'media' && 'bg-gradient-to-b from-black/35 to-transparent text-white',
        className
      ) }
    >
      <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
        { start.map( link => <NavItem key={ link.href } link={ link } /> ) }
      </nav>
      <TextLink
        href={ home }
        underline="hover"
        className={ cn(
          'type-brand whitespace-nowrap text-small [font-family:var(--font-heading)] [font-weight:var(--font-heading-weight)]',
          'xl:absolute xl:left-1/2 xl:-translate-x-1/2'
        ) }
        aria-label={ logo ? name : undefined }
      >
        { ( onDark && logoOnDark ) || logo || name }
      </TextLink>
      <div className="flex items-center gap-5">
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Secondary">
          { end.map( link => <NavItem key={ link.href } link={ link } /> ) }
        </nav>
        { start.length > 0 && <MobileMenu name={ name } home={ home } links={ [ ...start, ...end ] } /> }
      </div>
    </header>
  );
}
