import "./site.css";

import type { CSSProperties, ReactNode } from "react";
import { useLayoutEffect } from "react";

import type { SiteFooterProps } from "@/components/site-footer/site-footer";
import { SiteFooter } from "@/components/site-footer/site-footer";
import type { SiteHeaderProps } from "@/components/site-header/site-header";
import { SiteHeader } from "@/components/site-header/site-header";
import { Reveal } from "@/lib/animations/reveal";
import { cn } from "@/lib/utils";
import { applySitePack } from "@/style-packs";
import type { SitePack } from "@/style-packs/types";

import type { SitePhoto } from "./media";

export type PageLayout = "margin";

export function SiteTemplate( { name, pack, header, footer, layout = "margin", children }: {
  name: string;
  pack: SitePack;
  layout?: PageLayout;
  header: SiteHeaderProps;
  footer?: SiteFooterProps;
  children: ReactNode;
} ) {
  useLayoutEffect( () => {
    const root = document.documentElement;
    const before = root.getAttribute( "style" );
    applySitePack( pack );
    return () => {
      if ( before === null ) {
        root.removeAttribute( "style" );
      } else {
        root.setAttribute( "style", before );
      }
    };
  }, [ pack ] );

  return (
    <div className={ cn( "themed-type site-template min-h-screen bg-background text-foreground", `site-template-${ name }`, `layout-${ layout }` ) }>
      <SiteHeader overlay { ...header } />
      <main>{ children }</main>
      { footer && <SiteFooter { ...footer } /> }
    </div>
  );
}

export function Img( { photo, style }: { photo: SitePhoto; style?: CSSProperties } ) {
  return <img src={ photo.src } alt={ photo.alt } style={ style } />;
}

export function CoverPhoto( { photo, title, line, action, heading = "h1" }: { photo: SitePhoto; title: ReactNode; line?: ReactNode; action?: ReactNode; heading?: "h1" | "h2" } ) {
  return (
    <div data-header="over-media" className="relative flex h-[80svh] flex-col justify-end overflow-hidden text-[#f5f1e8] md:h-svh">
      <div className="absolute inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover">
        <Img photo={ photo } />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 via-45% to-transparent" aria-hidden="true" />
      <div className="relative flex flex-col items-start gap-6 px-[var(--grid-margin)] pb-14 lg:pb-28">
        <Reveal as={ heading } variant="rise" className="m-0 max-w-[14ch] text-h1 max-sm:text-h2">{ title }</Reveal>
        { line && <Reveal as="p" order={ 1 } variant="rise" className="m-0 max-w-[36ch] text-large">{ line }</Reveal> }
        { action && <Reveal order={ 2 } variant="rise">{ action }</Reveal> }
      </div>
    </div>
  );
}
