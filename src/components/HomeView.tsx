import { IMG_CONGRESO } from '../images';
import { LOGO_MOM, LOGO_PEDIATRIC, LOGO_ADULT } from '../logos';

const LINE_LOGOS: Record<string, string> = {
  'kem-mom': LOGO_MOM,
  'kem-pediatric': LOGO_PEDIATRIC,
  'kem-adult': LOGO_ADULT,
};
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';
import { PageId, CheckoutUrls, KemLine, KemLineColor } from '../types';
import { CALENDLY_URL, SHOW_KEM_PRO } from '../config';
import { generalFaqs, KEM_LINES } from '../data';
import GuideModal from './GuideModal';
import ConsultationOptions from './ConsultationOptions';
import {
  Heart,
  Sparkles,
  ArrowRight,
  ChevronDown,
  BookOpen,
  Calendar,
  Check,
  GraduationCap,
} from 'lucide-react';

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
  urls: CheckoutUrls;
}

const LINE_STYLES: Record<
  KemLineColor,
  {
    glow: string;
    badge: string;
    borderHover: string;
    primaryBtn: string;
  }
> = {
  naranja: {
    glow: 'bg-naranja/10',
    badge: 'bg-naranja/10 border-naranja/20 text-naranja',
    borderHover: 'hover:border-naranja/40',
    primaryBtn: 'bg-naranja hover:bg-orange-500 text-white',
  },
  teal: {
    glow: 'bg-[#5DA88C]/15',
    badge: 'bg-[#5DA88C]/15 border-[#5DA88C]/30 text-[#3F7E66]',
    borderHover: 'hover:border-[#5DA88C]/50',
    primaryBtn: 'bg-[#5DA88C] hover:bg-[#4B8E74] text-white',
  },
  carbon: {
    glow: 'bg-[#2D3142]/8',
    badge: 'bg-[#2D3142]/10 border-[#2D3142]/20 text-[#2D3142]',
    borderHover: 'hover:border-[#2D3142]/40',
    primaryBtn: 'bg-[#2D3142] hover:bg-[#1a1c27] text-white',
  },
  violeta: {
    glow: 'bg-violeta/10',
    badge: 'bg-violeta/10 border-violeta/20 text-violeta',
    borderHover: 'hover:border-violeta/40',
    primaryBtn: 'bg-violeta hover:bg-violeta-dark text-white',
  },
};

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Setup Scroll Reveal animations behavior using custom IntersectionObserver
  useEffect(() => {
    const elements = document.querySelectorAll('.scroll-reveal');
    if (typeof window === 'undefined' || !window.IntersectionObserver) {
      elements.forEach((el) => {
        el.classList.add('visible');
        el.classList.remove('opacity-0', 'translate-y-8');
      });
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const renderLineCard = (line: KemLine) => {
    const style = LINE_STYLES[line.color];

    if (line.neutra) {
      return (
        <div
          key={line.id}
          className="md:col-span-2 min-h-[120px] bg-stone-50/70 rounded-[32px] border border-stone-200/60 py-6 px-6 lg:px-10 shadow-lg relative overflow-hidden flex flex-col items-center justify-center text-center"
          id={`line-card-${line.id}`}
        >
          <div className="absolute right-0 top-0 w-56 h-56 bg-violeta/5 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-3 relative z-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200/60 border border-stone-300/60 text-stone-600">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-xs font-bold ">Próximamente</span>
            </div>
            <p className="font-serif text-xl sm:text-2xl text-carbon-title font-semibold leading-snug">
              {line.texto}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div
        key={line.id}
        className={`scroll-mt-28 h-full ${line.id === 'kem-adult' && !SHOW_KEM_PRO ? 'md:col-span-2' : ''} bg-white rounded-[32px] border border-stone-200/60 ${style.borderHover} p-6 lg:p-10 shadow-lg transition-all relative overflow-hidden flex flex-col justify-between`}
        id={`line-card-${line.id}`}
      >
        <div className={`absolute right-0 top-0 w-64 h-64 ${style.glow} rounded-full blur-3xl pointer-events-none`} />

        <div className="space-y-5 relative z-10">
          {line.imagen && (
            <div className="rounded-2xl overflow-hidden aspect-video max-h-[200px] border border-stone-100 bg-stone-50">
              <img
                src={line.imagen}
                alt={line.imagenAlt || line.nombre}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {LINE_LOGOS[line.id] ? (
            <>
              <h3>
                <img src={LINE_LOGOS[line.id]} alt={line.nombre} width={900} height={565} className="w-full max-w-[300px] h-auto mx-auto" />
              </h3>
              {line.etiqueta && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-stone-100 border border-stone-200/80 text-stone-600 text-[11px] font-medium">
                  {line.etiqueta}
                </span>
              )}
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border ${style.badge}`}>
                  {line.color === 'naranja' ? (
                    <Heart className="w-3.5 h-3.5 fill-naranja/10" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span className="text-xs font-bold ">{line.nombre}</span>
                </span>

                {line.etiqueta && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-stone-100 border border-stone-200/80 text-stone-600 text-[11px] font-medium">
                    {line.etiqueta}
                  </span>
                )}
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-carbon-title font-semibold leading-tight">
                {line.nombre}
              </h3>
            </>
          )}

          <p className="text-base text-stone-600 leading-relaxed font-light">
            {line.texto}
          </p>

          {line.id === 'kem-adult' && (
            <div className="pt-2">
              <ConsultationOptions compact />
            </div>
          )}
        </div>

        {(line.pagina || (line.muestraAgenda && line.id !== 'kem-adult')) && (
          <div className="pt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:gap-3 relative z-10">
            {line.pagina && (
              <button
                onClick={() => {
                  setCurrentPage(line.pagina!);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`h-12 px-3.5 lg:px-5 rounded-full ${style.primaryBtn} font-bold text-[11px] xl:text-xs tracking-wide shadow-md transition-all inline-flex items-center justify-center gap-1.5 lg:gap-2 whitespace-nowrap cursor-pointer group`}
                id={`line-btn-${line.id}`}
              >
                <span>{line.textoBotonPagina || `IR A ${line.nombre.toUpperCase()}`}</span>
                <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
              </button>
            )}

            {line.muestraAgenda && line.id !== 'kem-adult' && (
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  line.pagina
                    ? 'h-12 px-3.5 lg:px-5 rounded-full text-[11px] xl:text-xs font-bold tracking-wide text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all shadow-xs inline-flex items-center justify-center gap-1.5 lg:gap-2 whitespace-nowrap'
                    : 'h-12 px-6 rounded-full border-2 border-[#2D3142] text-[#2D3142] hover:bg-stone-50 font-bold text-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap'
                }
                id={`line-agenda-${line.id}`}
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>Agenda aquí</span>
              </a>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="pt-24 font-sans overflow-x-hidden">
      {/* 1. Hero presentación breve de KEM Nutrition */}
      <section className="relative min-h-[82vh] flex items-center bg-gradient-to-b from-bg-warm to-white py-12 sm:py-20 lg:py-24 overflow-hidden" id="hero-section">
        {/* Animated Background Gradients Halo */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] max-w-[450px] max-h-[450px] bg-naranja/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-[45vw] h-[45vw] max-w-[500px] max-h-[500px] bg-violeta/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '3s' }} />
          <div className="absolute top-1/2 right-10 w-[30vh] h-[30vh] bg-verde/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '6s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center animate-fade-in">
            {/* Left Column Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200/85 shadow-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-verde" />
                <span className="text-xs font-bold text-carbon-title font-sans">
                  KEM Nutrition
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] lg:leading-[1.12] text-carbon-title font-semibold tracking-tight">
                KEM Nutrition
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-carbon-body leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
                Nutrición clínica por etapas de la vida, con respaldo científico y cercanía. Katherinne Elgueta Mora, nutricionista, magíster en Alimentación y Nutrición, mención Nutrición Clínica Pediátrica (INTA, Universidad de Chile).
              </p>

              {/* Main CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#2D3142] hover:bg-[#1a1c27] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2 group"
                  id="hero-agenda-btn"
                >
                  <Calendar className="w-4 h-4 text-[#6FA987]" />
                  <span>Agenda aquí</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#nuestras-lineas"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('nuestras-lineas')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-white border border-stone-200 text-carbon-title font-semibold text-sm hover:bg-stone-50 transition-colors"
                  id="hero-lines-btn"
                >
                  Ver nuestras líneas
                </a>
              </div>
            </div>

            {/* Right Column Interactive Dynamic Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-80 h-[380px] sm:w-[350px] sm:h-[450px] lg:w-[410px] lg:h-[500px]">
                <div className="absolute inset-2 rounded-[36px] overflow-hidden flex flex-col justify-end">
                  <img
                    src="https://lh3.googleusercontent.com/d/1iUpZgXRYoC2DVXyacp42xhxEFgqahxuC"
                    alt="Katherinne Elgueta Mora - KEM Nutrition"
                    className="w-full h-full object-cover object-center scale-102 hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />

                  {/* Backdrop Overlay for credentials card */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 p-4 rounded-2xl">
                    <div className="flex justify-between items-center gap-2">
                      <div>
                        <h4 className="font-serif font-bold text-sm sm:text-base text-stone-900 leading-tight">
                          Katherinne Elgueta Mora
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-stone-500 font-medium">Tu nutricionista</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-verde/10 text-verde flex items-center justify-center font-bold text-xs border border-verde/20 shrink-0">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nuestras líneas */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-bg-warm to-white border-t border-stone-100" id="nuestras-lineas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl text-carbon-title font-semibold tracking-tight">
              Nuestras líneas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {KEM_LINES.map((line) => renderLineCard(line))}
          </div>
        </div>
      </section>

      {/* 3. Barra de respaldo (Sello de credibilidad) */}
      <section className="bg-gradient-to-b from-stone-50 to-white py-12 border-y border-stone-150/70" id="sello-docente-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-carbon-title tracking-tight">
            Más de 14 años de experiencia clínica y docente en nutrición, desde la gestación hasta la adultez
          </h2>
        </div>
      </section>

      {/* 4. Sobre Katherinne (Quién soy) */}
      <section className="py-12 sm:py-20 bg-bg-warm/40" id="sobre-katherinne">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Photo representation */}
            <div className="lg:col-span-5 flex justify-center order-last lg:order-first animate-fade-in">
              <img
                src={IMG_CONGRESO}
                alt="Katherinne Elgueta Mora junto a su póster en un congreso"
                width="1050" height="1400" loading="lazy"
                className="w-full max-w-sm h-auto rounded-3xl"
              />
            </div>

            {/* Right Story details */}
            <div className="lg:col-span-7 space-y-6 scroll-reveal opacity-0 translate-y-8 transition-all duration-700">
              <h2 className="font-serif text-3xl sm:text-4xl text-carbon-title font-semibold tracking-tight">
                La profesional tras KEM Nutrition
              </h2>

              <p className="text-base text-carbon-body leading-relaxed font-light">
                Soy nutricionista y mamá. Llevo más de 14 años atendiendo a niños, gestantes y adultos. Me gusta explicar simple y acompañar de cerca.
              </p>

              <div className="pt-4 border-t border-stone-200">
                <h5 className="text-xs font-bold text-carbon-title tracking-wide mb-2">Credenciales científicas</h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-stone-600">
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-verde shrink-0" /> Nutricionista, licenciada en Nutrición y Dietética.
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-verde shrink-0" /> Magíster en Alimentación y Nutrición, mención Nutrición Clínica Pediátrica, INTA, Universidad de Chile.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sección Guía Suplementos en los primeros 1.000 días (Acceso directo sin correo) */}
      <section className="py-12 sm:py-20 bg-gradient-to-tr from-[#2D3142] to-[#1F212E] text-white overflow-hidden relative" id="guia-1000-dias">
        <div className="absolute top-1/2 left-1/4 w-[30vw] h-[30vw] bg-naranja/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-violeta/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-naranja/20 text-naranja flex items-center justify-center mx-auto border border-naranja/30 shadow-inner">
            <BookOpen className="w-7 h-7 text-naranja" />
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#6FA987] inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#6FA987]" />
              Guía gratuita
            </span>

            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Suplementos en los primeros 1.000 días
            </h3>

            <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
              Dosis y cronología para preconcepción, embarazo y lactancia, con los valores que usa el sistema de salud chileno.
            </p>
          </div>

          {/* Highlights card badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            <div className="bg-white/5 border border-white/10 p-3.5 rounded-xl backdrop-blur-xs">
              <span className="block font-serif text-2xl font-bold text-naranja">12</span>
              <span className="text-[11px] text-stone-400 font-medium">Páginas de contenido</span>
            </div>
            <div className="bg-white/5 border border-white/10 p-3.5 rounded-xl backdrop-blur-xs">
              <span className="block font-serif text-2xl font-bold text-[#6FA987]">9</span>
              <span className="text-[11px] text-stone-400 font-medium">Nutrientes analizados</span>
            </div>
            <div className="bg-white/5 border border-white/10 p-3.5 rounded-xl backdrop-blur-xs">
              <span className="block font-serif text-2xl font-bold text-violet-400">4</span>
              <span className="text-[11px] text-stone-400 font-medium">Etapas y trimestres</span>
            </div>
            <div className="bg-white/5 border border-white/10 p-3.5 rounded-xl backdrop-blur-xs">
              <span className="block font-serif text-2xl font-bold text-amber-300">2026</span>
              <span className="text-[11px] text-stone-400 font-medium">Edición actualizada</span>
            </div>
          </div>

          {/* Action CTAs: Direct access without email */}
          <div className="flex justify-center pt-2">
            <button
              onClick={() => setShowGuideModal(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-naranja hover:bg-orange-500 font-bold text-sm text-white transition-all cursor-pointer shadow-xl hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group"
              id="open-guide-btn"
            >
              <BookOpen className="w-4 h-4 text-amber-100 group-hover:rotate-12 transition-transform" />
              <span>Leer guía completa online</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <p className="text-[11px] text-stone-400 font-light inline-flex items-center justify-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#6FA987] shrink-0" />
            <span>Acceso 100% libre y gratuito sin suscripción de correo, basado en Guía Perinatal MINSAL y revisiones sistemáticas</span>
          </p>

          <div className="pt-8 border-t border-white/10 flex flex-wrap justify-center gap-6 text-xs text-stone-400">
            <button
              onClick={() => {
                setCurrentPage('kem-mom');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-stone-300 hover:text-naranja font-medium transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              <span>Programa KEM Mom (para gestantes y familias)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            {SHOW_KEM_PRO && (
              <>
                <span className="text-white/20">|</span>
                <button
                  onClick={() => {
                    setCurrentPage('kem-pro');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-stone-300 hover:text-violeta font-medium transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  <span>Programa KEM Pro (para profesionales)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 6. Preguntas frecuentes generales (Estilo acordeón limpio) */}
      <section className="py-12 sm:py-20 bg-bg-warm/40 border-y border-stone-150">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-carbon-title font-mono text-xs font-bold">
              Preguntas frecuentes
            </span>
            <h2 className="font-serif text-3xl font-semibold tracking-tight">
              Preguntas frecuentes
            </h2>
            <p className="text-xs text-stone-500">
              Respuestas rápidas para tus primeras dudas.
            </p>
          </div>

          <div className="space-y-3">
            {generalFaqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-stone-250 hover:border-stone-300 transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full text-left p-5 flex justify-between items-center font-serif text-base font-bold text-carbon-title leading-tight cursor-pointer"
                  id={`faq-btn-${i}`}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-stone-400 transition-transform ${activeFaq === i ? 'rotate-180 text-violeta' : ''}`} />
                </button>

                {activeFaq === i && (
                  <div className="px-5 pb-5 pt-1 text-sm text-stone-600 font-light leading-relaxed border-t border-stone-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Guía Suplementos Primeros 1.000 Días */}
      <GuideModal
        isOpen={showGuideModal}
        onClose={() => setShowGuideModal(false)}
      />
    </div>
  );
}
