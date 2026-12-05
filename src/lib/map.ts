import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export { L };

export function makeMap(el: HTMLElement, center: [number, number], zoom: number): L.Map {
  const map = L.map(el, { scrollWheelZoom: false }).setView(center, zoom);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
  }).addTo(map);
  map.on('focus', () => map.scrollWheelZoom.enable());
  map.on('blur', () => map.scrollWheelZoom.disable());
  return map;
}

/** Tooltip content as a text node: Leaflet treats strings as HTML. */
export function tip(text: string): HTMLElement {
  const s = document.createElement('span');
  s.textContent = text;
  return s;
}
