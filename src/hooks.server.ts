import type { Handle } from '@sveltejs/kit/hooks';
import { languageOf } from '#lib/language.ts';

// Runs during the build, for every page.
export const handle: Handle = ({ event, resolve }) =>
  resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', languageOf(event.url.pathname)) });
