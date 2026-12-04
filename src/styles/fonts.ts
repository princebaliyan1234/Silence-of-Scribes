// Fonts are loaded in one place. Everything else uses --font-display and --font-text
// (set in global.css). TEST stand-ins: Archivo (display) and Familjen Grotesk (text).
// The other two faces are loaded only so /_dev/tokens can show the shortlist from
// research section 11. They are not preloaded. Part 11 removes any face not chosen.
import { Archivo, Big_Shoulders_Display, Familjen_Grotesk, Fraunces } from 'next/font/google';

export const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const familjen = Familjen_Grotesk({
  subsets: ['latin'],
  variable: '--font-familjen',
  display: 'swap',
});

export const bigShoulders = Big_Shoulders_Display({
  subsets: ['latin'],
  variable: '--font-big-shoulders',
  display: 'swap',
  preload: false,
});

export const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  preload: false,
});

export const fontVariables = [
  archivo.variable,
  familjen.variable,
  bigShoulders.variable,
  fraunces.variable,
].join(' ');
