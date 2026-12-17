/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'kem-mom' | 'kem-pediatric' | 'kem-pro' | 'terminos' | 'privacidad';

export type KemLineColor = 'naranja' | 'teal' | 'carbon' | 'violeta';

export interface KemLine {
  id: string;
  nombre: string;
  color: KemLineColor;
  texto: string;
  imagen?: string;
  imagenAlt?: string;
  pagina?: PageId;
  textoBotonPagina?: string;
  muestraAgenda: boolean;
  etiqueta?: string;
  neutra?: boolean;
}

export interface CheckoutUrls {
  momEsencial: string;
  momAcompañamiento: string;
  momConsulta: string;
  proEsencial: string;
  proAcompañamiento: string;
  proConsulta: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatarUrl?: string;
}

export interface CourseModule {
  num: number;
  title: string;
  desc: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OpinionKemMom {
  nombre: string;
  etapa: string;
  ciudad?: string;
  fecha: string;
  texto: string;
  accesoSinCosto: boolean;
}
