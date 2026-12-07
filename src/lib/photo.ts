import { isHttpUrl } from './state';

/** A Wikimedia Commons photo as the data pipeline publishes it: free licence, credited per image. */
export interface Photo {
  src: string;
  width: number | null;
  height: number | null;
  page: string;
  credit: string;
  licence: string;
  licenceUrl: string | null;
}

/** Photo with its credit line, built as DOM so the user-edited credit can never be markup. */
export function photoFigure(p: Photo | null | undefined, alt: string, width = 240): HTMLElement | null {
  if (!p || !isHttpUrl(p.src) || !isHttpUrl(p.page)) return null;
  const fig = document.createElement('figure');
  fig.className = 'photo';
  const img = document.createElement('img');
  img.src = p.src;
  img.alt = alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.width = width;
  // Reserve the height up front: Leaflet sizes a popup before its image arrives.
  if (p.width && p.height) img.height = Math.round((width * p.height) / p.width);
  const cap = document.createElement('figcaption');
  cap.append('Photo: ', link(p.page, p.credit), ', ');
  cap.append(isHttpUrl(p.licenceUrl) ? link(p.licenceUrl, p.licence) : p.licence);
  fig.append(img, cap);
  return fig;
}

function link(href: string, text: string): HTMLAnchorElement {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = text;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}
