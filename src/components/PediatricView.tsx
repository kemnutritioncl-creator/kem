/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { CALENDLY_URL } from '../config';
import ConsultationOptions from './ConsultationOptions';
import {
  Sparkles,
  ArrowRight,
  Utensils,
  Baby,
  TrendingUp,
  Stethoscope,
  Calendar,
  BookOpen,
} from 'lucide-react';

export default function PediatricView() {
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

  return (
    <div className="pt-24 font-sans overflow-x-hidden bg-gradient-to-b from-[#F4FAF7] to-white">
      {/* 1. Encabezado */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#5DA88C]/15">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-10 right-10 w-96 h-96 bg-[#5DA88C]/15 rounded-full blur-3xl animate-pulse-slow" />
          <div
            className="absolute bottom-10 left-10 w-80 h-80 bg-[#5DA88C]/10 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: '4s' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#5DA88C]/15 border border-[#5DA88C]/30 text-[#3F7E66]">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-xs font-bold uppercase tracking-wider">KEM Pediatric</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-carbon-title font-semibold tracking-tight">
                KEM Pediatric
              </h1>

              <p className="text-base sm:text-xl text-[#514F5C] leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
                Nutrición infantil con base clínica y mirada familiar
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-[#5DA88C] hover:bg-[#4B8E74] text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
                  id="pediatric-hero-agenda"
                >
                  <Calendar className="w-4 h-4" />
                  <span>AGENDA AQUÍ</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="mailto:kemnutritioncl@gmail.com"
                  className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-white border border-stone-200 text-carbon-title font-semibold text-sm hover:bg-stone-50 transition-colors"
                  id="pediatric-hero-contact-email"
                >
                  Consultar por correo
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-4/3 rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-stone-100">
                <img
                  src="/img/pediatric-hero.webp"
                  alt="Conversación tranquila en consulta entre una nutricionista vista de espalda y un padre con su hijo en un espacio cálido"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ¿En qué te puedo ayudar? */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[#5DA88C] font-mono text-xs uppercase tracking-widest font-bold">
              Áreas de atención
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-carbon-title font-semibold tracking-tight">
              ¿En qué te puedo ayudar?
            </h2>
          </div>

          <div className="space-y-6 sm:space-y-8">
            <div className="p-6 sm:p-8 bg-[#FBF9F6]/60 rounded-2xl border border-stone-200/70 shadow-xs hover:border-[#5DA88C]/40 transition-colors grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="md:col-span-7 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#5DA88C]/15 text-[#4B8E74] flex items-center justify-center">
                  <Utensils className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-carbon-title">
                  Selectividad alimentaria
                </h3>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-light">
                  Niñas y niños que comen pocos alimentos o rechazan grupos completos.
                </p>
              </div>
              <div className="md:col-span-5">
                <div className="rounded-2xl overflow-hidden aspect-4/3 border border-stone-200/60 bg-white">
                  <img
                    src="/img/selectividad-manos.webp"
                    alt="Manos de un niño explorando trozos de fruta y verdura en un plato sobre una mesa de madera"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="p-6 sm:p-8 bg-[#FBF9F6]/60 rounded-2xl border border-stone-200/70 space-y-3 shadow-xs hover:border-[#5DA88C]/40 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#5DA88C]/15 text-[#4B8E74] flex items-center justify-center">
                  <Baby className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-carbon-title">
                  Alimentación complementaria
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed font-light">
                  Inicio de sólidos y transición a la alimentación familiar.
                </p>
              </div>

              <div className="p-6 sm:p-8 bg-[#FBF9F6]/60 rounded-2xl border border-stone-200/70 space-y-3 shadow-xs hover:border-[#5DA88C]/40 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#5DA88C]/15 text-[#4B8E74] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-carbon-title">
                  Crecimiento y estado nutricional
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed font-light">
                  Evaluación y seguimiento.
                </p>
              </div>

              <div className="p-6 sm:p-8 bg-[#FBF9F6]/60 rounded-2xl border border-stone-200/70 space-y-3 shadow-xs hover:border-[#5DA88C]/40 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#5DA88C]/15 text-[#4B8E74] flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-carbon-title">
                  Derivaciones profesionales
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed font-light">
                  Recibo derivaciones de pediatras, fonoaudiólogos, terapeutas ocupacionales y otros profesionales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Cómo funciona la atención */}
      <section className="py-12 sm:py-20 bg-[#FBF9F6] border-y border-stone-150">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[#5DA88C] font-mono text-xs uppercase tracking-widest font-bold">
              Paso a paso
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-carbon-title font-semibold tracking-tight">
              Cómo funciona la atención
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-2xl border border-stone-200/70 p-6 sm:p-8 space-y-3 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-[#5DA88C] text-white flex items-center justify-center font-serif font-bold text-sm">
                1
              </div>
              <p className="font-serif font-semibold text-base text-carbon-title leading-snug">
                Agendas una evaluación.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/70 p-6 sm:p-8 space-y-3 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-[#5DA88C] text-white flex items-center justify-center font-serif font-bold text-sm">
                2
              </div>
              <p className="font-serif font-semibold text-base text-carbon-title leading-snug">
                Evaluación nutricional y conversación con la familia.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/70 p-6 sm:p-8 space-y-3 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-[#5DA88C] text-white flex items-center justify-center font-serif font-bold text-sm">
                3
              </div>
              <p className="font-serif font-semibold text-base text-carbon-title leading-snug">
                Plan con indicaciones claras y seguimiento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Modalidad */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
          <div className="space-y-3">
            <span className="text-[#5DA88C] font-mono text-xs uppercase tracking-widest font-bold">
              Atención
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-carbon-title font-semibold tracking-tight">
              Modalidad
            </h2>
            <p className="text-base text-stone-600 font-light">
              Consulta presencial y online.
            </p>
          </div>

          <ConsultationOptions accent="teal" />
        </div>
      </section>

      {/* 5. Próximamente */}
      <section className="py-12 sm:py-16 bg-[#F4FAF7]/60 border-t border-stone-200/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-[#5DA88C]/15 text-[#4B8E74] flex items-center justify-center mx-auto">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-carbon-title font-semibold tracking-tight">
            Próximamente
          </h2>
          <p className="text-base text-stone-600 font-light leading-relaxed">
            Recursos y guías para familias sobre alimentación infantil y selectividad alimentaria.
          </p>
        </div>
      </section>

      {/* 6. CTA Final */}
      <section className="py-12 sm:py-20 bg-gradient-to-tr from-[#2D3142] to-stone-900 text-white text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-[#5DA88C]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
            Agenda tu evaluación nutricional
          </h2>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light">
            Nutrición infantil con base clínica y mirada familiar.
          </p>
          <div className="pt-2">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-[#5DA88C] hover:bg-[#4B8E74] text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all inline-flex gap-2 items-center cursor-pointer"
              id="pediatric-footer-agenda"
            >
              <Calendar className="w-4 h-4" />
              <span>AGENDA AQUÍ</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
