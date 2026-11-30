import type { ChangeEvent, FormEvent } from 'react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

/*
 * Netlify Forms.
 * Netlify registers the form from the static copy in public/__forms.html at deploy time.
 * Field names here must match that file. Submissions are POSTed to that static file
 * (not to a React route) so the SPA rewrite never gets in the way.
 */
const FORM_NAME = 'enquiry';
const FORM_ENDPOINT = '/__forms.html';

export const ROLES = [ 'Hospital', 'Distributor', 'Medical Tourism Partner', 'Patient Inquiry' ] as const;
export const INTERESTS = [ 'Medical Tourism', 'Critical Care', 'Biosimilars', 'Oncology', 'Medical Devices', 'Hospital Supplies' ] as const;

type FieldName = 'name' | 'organization' | 'role' | 'email' | 'phone' | 'interest' | 'message';
type Values = Record<FieldName, string>;
type Field = {
  name: FieldName;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  autoComplete: string;
  required: boolean;
  options?: readonly string[];
};

const FIELDS: Field[] = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', required: true },
  { name: 'organization', label: 'Organization name', type: 'text', autoComplete: 'organization', required: false },
  { name: 'role', label: 'Your role', type: 'select', autoComplete: 'off', required: true, options: ROLES },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone / WhatsApp number', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'interest', label: 'Area of interest', type: 'select', autoComplete: 'off', required: true, options: INTERESTS },
  { name: 'message', label: 'Message / product requirement details', type: 'textarea', autoComplete: 'off', required: true }
];

const EMPTY: Values = { name: '', organization: '', role: '', email: '', phone: '', interest: '', message: '' };

const MISSING: Record<FieldName, string> = {
  name: 'Please enter your full name.',
  organization: 'Please enter your organization.',
  role: 'Please choose your role.',
  email: 'Please enter your email address.',
  phone: 'Please enter a phone or WhatsApp number.',
  interest: 'Please choose an area of interest.',
  message: 'Please tell us your requirement.'
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d\s-]{6,25}$/;

function errorsOf( values: Values ): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  for ( const field of FIELDS ) {
    if ( field.required && !values[field.name].trim() ) {
      errors[field.name] = MISSING[field.name];
    }
  }
  if ( !errors.email && ( !EMAIL.test( values.email.trim() ) || values.email.trim().length > 320 ) ) {
    errors.email = 'Please enter a valid email address.';
  }
  if ( !errors.phone && !PHONE.test( values.phone.trim() ) ) {
    errors.phone = 'Please enter a valid phone number, including country code.';
  }
  if ( !errors.message && values.message.trim().length > 8000 ) {
    errors.message = 'Please keep your message under 8,000 characters.';
  }
  return errors;
}

function encode( data: Record<string, string> ): string {
  return Object.entries( data ).map( ( [ k, v ] ) => `${ encodeURIComponent( k ) }=${ encodeURIComponent( v ) }` ).join( '&' );
}

/** Lets other pages pre-select an area of interest, e.g. /contact?interest=Medical%20Tourism */
function interestFromUrl(): string {
  if ( typeof window === 'undefined' ) {
    return '';
  }
  const wanted = new URLSearchParams( window.location.search ).get( 'interest' ) ?? '';
  return INTERESTS.find( i => i.toLowerCase() === wanted.toLowerCase() ) ?? '';
}

const lineClass = 'block w-full rounded-none border-0 border-b bg-transparent p-0 pb-1 text-inherit outline-none [border-bottom-color:color-mix(in_srgb,currentColor_30%,transparent)] focus:[border-bottom-color:currentColor]';
const floatLabel = cn(
  'pointer-events-none absolute left-0 top-0 text-small opacity-50 transition-all duration-200 motion-reduce:transition-none',
  'peer-placeholder-shown:top-6 peer-placeholder-shown:text-[length:inherit] peer-focus:top-0 peer-focus:text-small'
);
const fixedLabel = 'pointer-events-none absolute left-0 top-0 text-small opacity-50';

export interface ContactDetailsFormProps {
  subject?: string;
  className?: string;
}

export function ContactDetailsForm( { subject = 'Website enquiry', className = '' }: ContactDetailsFormProps ) {
  const id = useId();
  const [ values, setValues ] = useState<Values>( EMPTY );
  const [ bot, setBot ] = useState( '' );
  const [ errors, setErrors ] = useState<Partial<Record<FieldName, string>>>( {} );
  const [ status, setStatus ] = useState<'idle' | 'sending' | 'sent' | 'failed'>( 'idle' );
  const refs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>>>( {} );

  useEffect( () => {
    const interest = interestFromUrl();
    if ( interest ) {
      setValues( before => ( { ...before, interest } ) );
    }
  }, [] );

  const onChange = useCallback( ( event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> ) => {
    const { name, value } = event.currentTarget;
    setValues( before => ( { ...before, [ name ]: value } ) );
  }, [] );

  const onSubmit = useCallback( async ( event: FormEvent<HTMLFormElement> ) => {
    event.preventDefault();
    const found = errorsOf( values );
    setErrors( found );
    const first = FIELDS.find( field => found[field.name] );
    if ( first ) {
      refs.current[first.name]?.focus();
      return;
    }
    setStatus( 'sending' );
    const trimmed = Object.fromEntries( Object.entries( values ).map( ( [ k, v ] ) => [ k, v.trim() ] ) ) as Values;
    try {
      const response = await fetch( FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode( { 'form-name': FORM_NAME, 'bot-field': bot, subject, ...trimmed } )
      } );
      if ( !response.ok ) {
        throw new Error( `Form submission failed: ${ response.status }` );
      }
      setStatus( 'sent' );
    } catch {
      setStatus( 'failed' );
    }
  }, [ bot, subject, values ] );

  if ( status === 'sent' ) {
    return <p className={ cn( 'm-0', className ) } role="status">Thank you. Your enquiry has been sent to the Venvi Healthcare team.</p>;
  }

  return (
    <form
      name={ FORM_NAME }
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      noValidate
      onSubmit={ onSubmit }
      className={ cn( 'flex w-full flex-col gap-[33px] lg:w-[calc(var(--col)*3_+_3.375rem)]', className ) }
    >
      <input type="hidden" name="form-name" value={ FORM_NAME } />
      <p className="hidden" aria-hidden="true">
        <label>Leave this empty: <input name="bot-field" tabIndex={ -1 } autoComplete="off" value={ bot } onChange={ e => setBot( e.currentTarget.value ) } /></label>
      </p>
      { FIELDS.map( field => {
        const fieldId = `${ id }-${ field.name }`;
        const error = errors[field.name];
        const shared = {
          id: fieldId,
          name: field.name,
          value: values[field.name],
          onChange,
          autoComplete: field.autoComplete,
          required: field.required,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? `${ fieldId }-error` : undefined
        };
        const label = <>{ field.label }{ field.required ? ' *' : '' }</>;
        return (
          <div key={ field.name } className="relative pt-6">
            { field.type === 'select' ?
              <>
                <select { ...shared } ref={ el => { refs.current[field.name] = el; } } className={ cn( 'cursor-pointer appearance-none pr-6', lineClass ) }>
                  <option value="" disabled>Choose one</option>
                  { field.options?.map( option => <option key={ option } value={ option }>{ option }</option> ) }
                </select>
                <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-0 text-small">▾</span>
                <label htmlFor={ fieldId } className={ fixedLabel }>{ label }</label>
              </> :
              field.type === 'textarea' ?
                <>
                  <textarea { ...shared } placeholder=" " ref={ el => { refs.current[field.name] = el; } } className={ cn( 'peer h-[104px] resize-none', lineClass ) } />
                  <label htmlFor={ fieldId } className={ floatLabel }>{ label }</label>
                </> :
                <>
                  <input { ...shared } placeholder=" " ref={ el => { refs.current[field.name] = el; } } type={ field.type } className={ cn( 'peer', lineClass ) } />
                  <label htmlFor={ fieldId } className={ floatLabel }>{ label }</label>
                </> }
            { error && <p id={ `${ fieldId }-error` } className="m-0 mt-2 text-small">{ error }</p> }
          </div>
        );
      } ) }
      { status === 'failed' && (
        <p className="m-0" role="alert">Sorry, your enquiry could not be sent. Please try again, or email <a className="underline" href="mailto:contact@venvihealthcare.com">contact@venvihealthcare.com</a>.</p>
      ) }
      <div className="mt-[7px]">
        <button type="submit" disabled={ status === 'sending' } className="m-0 cursor-pointer border-0 border-b border-current bg-transparent p-0 text-inherit disabled:opacity-50">
          { status === 'sending' ? 'Sending…' : 'Send enquiry' }
        </button>
      </div>
    </form>
  );
}
