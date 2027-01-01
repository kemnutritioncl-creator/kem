/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckoutUrls } from './types';

export const SHOW_KEM_PRO = false;

export const PRICES = {
  esencial: '97.000',
  acompanamiento: '179.880',
  consulta: '35.000',
} as const;

export const TEXTO_AGENDAR_ONLINE = `Agendar consulta online, $${PRICES.consulta}`;
export const PRECIO_CONSULTA_FONASA = '30.000';

export const CALENDLY_URL = 'https://calendly.com/kemnutritioncl/30min';

export const WHATSAPP_NUMBER = '56950732765';
export const WHATSAPP_MENSAJE = 'Hola, quiero información de KEM Nutrition';

export const CONSULTA_ONLINE_PAGO_URL = 'https://www.flow.cl/btn.php?token=f141e09340d171b9aa9afdd93fcbaace1f47ee6c';
export const PRECIO_CONSULTA_PRESENCIAL = '40.000';
export const WHATSAPP_PRESENCIAL_MENSAJE = 'Hola, quiero coordinar una consulta presencial en Centro Nuup.';

export const LUGAR_PRESENCIAL = {
  nombre: 'Centro Nuup',
  ciudad: 'La Serena',
  instagram: 'https://www.instagram.com/centronuup/',
  direccion: 'Gómez Carreño 252, La Serena',
} as const;

export const CHECKOUT_URLS: CheckoutUrls = {
  momEsencial: 'https://www.flow.cl/btn.php?token=md684de16d889abef823b66ec6fddbe277647f6c',
  momAcompañamiento: 'https://www.flow.cl/btn.php?token=l6eca65398973d28641a3de344ef16e6c008cd77',
  momConsulta: CALENDLY_URL,
  proEsencial: 'https://www.flow.cl/btn.php?token=md684de16d889abef823b66ec6fddbe277647f6c',
  proAcompañamiento: 'https://www.flow.cl/btn.php?token=l6eca65398973d28641a3de344ef16e6c008cd77',
  proConsulta: CALENDLY_URL,
};
