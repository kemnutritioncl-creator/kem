/**
 * Píxel de Meta. Solo se carga si la persona acepta la medición.
 * No se envían datos de salud, nombres ni correos: solo el tipo de acción.
 */
export const META_PIXEL_ID = '2442214453197305';

const CLAVE = 'kem_medicion';
type Eleccion = 'si' | 'no' | null;

declare global {
  interface Window {
    fbq?: any;
    _fbq?: any;
  }
}

export function leerEleccion(): Eleccion {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === 'si' || v === 'no' ? v : null;
  } catch {
    return null;
  }
}

export function guardarEleccion(v: 'si' | 'no') {
  try {
    localStorage.setItem(CLAVE, v);
  } catch {
    // Sin almacenamiento disponible: la elección vale solo para esta visita
  }
  if (v === 'si') iniciarPixel();
  else if (window.fbq) window.fbq('consent', 'revoke');
}

export function iniciarPixel() {
  if (window.fbq) {
    window.fbq('consent', 'grant');
    return;
  }
  const fbq: any = function (...args: unknown[]) {
    fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.disablePushState = true; // una sola visita por carga, sin seguir la navegación interna
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(s);

  // Sin configuración automática: Meta no lee botones ni textos de la página
  fbq('set', 'autoConfig', false, META_PIXEL_ID);
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

export function registrar(evento: 'ViewContent' | 'InitiateCheckout' | 'Contact' | 'Schedule') {
  if (window.fbq && leerEleccion() === 'si') window.fbq('track', evento);
}

/** Reconoce los clics de pago, agenda y WhatsApp según el destino del enlace. */
export function registrarClic(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  // El cuestionario queda fuera de toda medición
  if (!a || a.closest('[data-sin-medicion]')) return;
  const host = a.hostname;
  if (host.endsWith('flow.cl')) registrar('InitiateCheckout');
  else if (host.endsWith('calendly.com')) registrar('Schedule');
  else if (host === 'wa.me') registrar('Contact');
}
