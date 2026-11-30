import type { ReactNode } from 'react';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Reveal } from '@/lib/animations/reveal';
import { cn } from '@/lib/utils';

export interface MenuItem {
  id: string;
  name: ReactNode;
  price?: ReactNode;
  text?: ReactNode;
}

export interface MenuGroup {
  id: string;
  label: ReactNode;
  /** Optional sentence shown under the group label. */
  intro?: ReactNode;
  /** Optional link or note shown after the items. */
  after?: ReactNode;
  items: MenuItem[];
}

export interface MenuListProps {
  title?: ReactNode;
  groups: MenuGroup[];
  note?: ReactNode;
  className?: string;
}

const inheritHeading = '[&_h3]:!m-0 [&_h3]:!text-[length:inherit] [&_h3]:![font-family:inherit] [&_h3]:![font-weight:inherit] [&_h3]:![letter-spacing:inherit] [&_h3]:![line-height:inherit]';
const line = '[border-bottom:1px_solid_color-mix(in_srgb,currentColor_20%,transparent)]';

function Column( { items }: { items: MenuItem[] } ) {
  return (
    <Accordion type="multiple" className="lg:col-span-6">
      { items.map( ( item, i ) => (
        <Reveal key={ item.id } order={ i } variant="rise">
        <AccordionItem value={ item.id } className={ cn( 'border-0', line, inheritHeading ) }>
          <AccordionTrigger className="type-heading gap-5 py-5 text-left text-h3 font-normal hover:no-underline [&>svg]:hidden [&[data-state=open]>.menu-plus]:rotate-45">
            <span className="flex-1">{ item.name }</span>
            { item.price && <span className="text-h4">{ item.price }</span> }
            <span className="menu-plus text-h4 transition-transform duration-200 motion-reduce:transition-none" aria-hidden="true">+</span>
          </AccordionTrigger>
          { item.text && <AccordionContent className="pb-5 text-[length:inherit]">{ item.text }</AccordionContent> }
        </AccordionItem>
        </Reveal>
      ) ) }
    </Accordion>
  );
}

export function MenuList( { title, groups, note, className = '' }: MenuListProps ) {
  return (
    <section data-header="solid" className={ cn( 'bg-background px-[var(--grid-margin)] pb-[120px] text-foreground', title ? 'pt-[calc(var(--site-header-height)_+_3.75rem)]' : 'pt-10 lg:pt-[3.75rem]', className ) }>
      { title && <h1 className="type-heading m-0 mb-20 text-h1">{ title }</h1> }
      <div className="flex flex-col gap-20">
        { groups.map( group => {
          const half = Math.ceil( group.items.length / 2 );
          return (
            <div key={ group.id } id={ group.id } className="scroll-mt-[calc(var(--site-header-height)_+_1rem)]">
              <hr className="m-0 mb-10 h-px border-0 bg-current opacity-20" />
              <h2 className={ cn( 'text-meta m-0', group.intro ? 'mb-3' : 'mb-6' ) }>{ group.label }</h2>
              { group.intro && <p className="m-0 mb-6 max-w-[60ch] text-large text-muted-foreground">{ group.intro }</p> }
              <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-[var(--grid-gutter)]">
                <Column items={ group.items.slice( 0, half ) } />
                <Column items={ group.items.slice( half ) } />
              </div>
              { group.after && <div className="mt-6">{ group.after }</div> }
            </div>
          );
        } ) }
      </div>
      { note && <p className="m-0 mt-10">{ note }</p> }
    </section>
  );
}
