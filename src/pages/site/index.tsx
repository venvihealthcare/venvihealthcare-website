import { useEffect, useLayoutEffect } from "react";
import { useLocation, useParams } from "react-router-dom";

import { TextLink } from "@/components/base/text-link";

import { siteContent as site } from "./wide-room";
import { SiteTemplate } from "./parts";

const SITE_NAME = "Venvi Healthcare";
const HOME_TITLE = "Venvi Healthcare — Pharmaceutical Supply & Medical Tourism";
const HOME_DESCRIPTION = "Venvi Healthcare supplies critical care, biosimilar, oncology, medical device and hospital products, and coordinates international medical tourism with JCI- and NABH-accredited hospitals in India.";

function setMeta( title: string, description: string ) {
  document.title = title;
  document.querySelector( 'meta[name="description"]' )?.setAttribute( "content", description );
  document.querySelector( 'meta[property="og:title"]' )?.setAttribute( "content", title );
  document.querySelector( 'meta[property="og:description"]' )?.setAttribute( "content", description );
  document.querySelector( 'link[rel="canonical"]' )?.setAttribute( "href", `${ window.location.origin }${ window.location.pathname }` );
}

function Missing() {
  return (
    <section data-header="solid" className="flex min-h-[70svh] flex-col items-center justify-center gap-6 bg-background px-[var(--grid-margin)] pt-[var(--site-header-height)] text-center">
      <p className="text-meta m-0 text-primary">404</p>
      <h1 className="m-0 text-h2">Page not found</h1>
      <p className="m-0 text-large text-muted-foreground">The page you are looking for doesn’t exist or has moved.</p>
      <TextLink href="/">Back to the home page →</TextLink>
    </section>
  );
}

export function SitePage( { notFound = false }: { notFound?: boolean } ) {
  const { page } = useParams();
  const { hash } = useLocation();
  const subpage = page === undefined ? undefined : site.pages[page];
  const missing = notFound || ( page !== undefined && !subpage );

  useEffect( () => {
    if ( missing ) {
      setMeta( `Page not found | ${ SITE_NAME }`, HOME_DESCRIPTION );
    } else if ( subpage ) {
      setMeta( `${ subpage.title } | ${ SITE_NAME }`, subpage.description ?? HOME_DESCRIPTION );
    } else {
      setMeta( HOME_TITLE, HOME_DESCRIPTION );
    }
  }, [ missing, subpage ] );

  useLayoutEffect( () => {
    const target = hash ? document.getElementById( decodeURIComponent( hash.slice( 1 ) ) ) : null;
    const offset = ( document.querySelector( "header" )?.getBoundingClientRect().height ?? 0 ) + 16;
    window.scrollTo( 0, target ? target.getBoundingClientRect().top + window.scrollY - offset : 0 );
  }, [ hash, page ] );

  return (
    <SiteTemplate name="wide-room" pack={ site.pack } layout={ site.layout } header={ site.header } footer={ site.footer }>
      { missing ? <Missing /> : subpage ? subpage.content : <>{ site.hero }{ site.after }</> }
    </SiteTemplate>
  );
}
