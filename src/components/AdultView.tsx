/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { CALENDLY_URL, TEXTO_AGENDAR_ONLINE } from '../config';
import { LOGO_ADULT } from '../logos';
import ConsultationOptions from './ConsultationOptions';
import {
  ArrowRight,
} from 'lucide-react';

export default function AdultView() {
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
    <div className="pt-24 font-sans overflow-x-hidden bg-gradient-to-b from-[#F7F4FC] to-white">
      {/* 1. Encabezado */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-violeta/15">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-10 right-10 w-96 h-96 bg-violeta/15 rounded-full blur-3xl animate-pulse-slow" />
          <div
            className="absolute bottom-10 left-10 w-80 h-80 bg-violeta/10 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: '4s' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h1>
                <img src={LOGO_ADULT} alt="KEM Adult" width={861} height={435} className="w-full max-w-[340px] h-auto mx-auto lg:mx-0" />
              </h1>

              <p className="text-base sm:text-xl text-[#514F5C] leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
                Nutrición clínica para personas adultas y mayores
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-violeta hover:opacity-90 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
                  id="adult-hero-agenda"
                >
                  <span>{TEXTO_AGENDAR_ONLINE}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="mailto:kemnutritioncl@gmail.com"
                  className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-white border border-stone-200 text-carbon-title font-semibold text-sm hover:bg-stone-50 transition-colors"
                  id="adult-hero-contact-email"
                >
                  Consultar por correo
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-stone-100">
                <img
                  src="https://lh3.googleusercontent.com/d/1iUpZgXRYoC2DVXyacp42xhxEFgqahxuC"
                  alt="Katherinne Elgueta Mora, nutricionista"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Áreas de atención */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-violeta font-mono text-xs font-bold">Nutrición clínica y prevención</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-carbon-title font-semibold tracking-tight">¿En qué te puedo ayudar?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="p-6 sm:p-8 bg-[#FBF9F6]/60 rounded-2xl border border-stone-200/70 space-y-3 shadow-xs">
              <h3 className="font-serif font-bold text-lg text-carbon-title">Enfermedades cardiometabólicas y crónicas</h3>
              <p className="text-sm text-stone-600 leading-relaxed font-light">Hipertensión, diabetes tipo 2, dislipidemias, resistencia a la insulina e hígado graso.</p>
            </div>
            <div className="p-6 sm:p-8 bg-[#FBF9F6]/60 rounded-2xl border border-stone-200/70 space-y-3 shadow-xs">
              <h3 className="font-serif font-bold text-lg text-carbon-title">Exceso de peso y obesidad</h3>
              <p className="text-sm text-stone-600 leading-relaxed font-light">Plan de alimentación ajustado a tu historia y tu rutina, con seguimiento.</p>
            </div>
            <div className="p-6 sm:p-8 bg-[#FBF9F6]/60 rounded-2xl border border-stone-200/70 space-y-3 shadow-xs">
              <h3 className="font-serif font-bold text-lg text-carbon-title">Molestias digestivas</h3>
              <p className="text-sm text-stone-600 leading-relaxed font-light">Fraccionamiento y ajuste de comidas según tu tolerancia, como complemento de tu control médico.</p>
            </div>
            <div className="p-6 sm:p-8 bg-[#FBF9F6]/60 rounded-2xl border border-stone-200/70 space-y-3 shadow-xs">
              <h3 className="font-serif font-bold text-lg text-carbon-title">Nutrición en personas mayores</h3>
              <p className="text-sm text-stone-600 leading-relaxed font-light">Apetito, peso, masa muscular y dificultad para masticar o tragar, con orientación a la familia.</p>
            </div>
          </div>
          <div className="p-6 sm:p-8 rounded-2xl bg-violeta/5 border border-violeta/15 text-center space-y-3">
            <h3 className="font-serif font-bold text-lg text-carbon-title">Cómo trabajo tu alimentación</h3>
            <p className="text-sm text-stone-600 leading-relaxed font-light">Me baso en la dieta mediterránea, la dieta DASH y las Guías Alimentarias para Chile, adaptadas a tus comidas y horarios.</p>
          </div>
        </div>
      </section>

      {/* 3. Cómo funciona la atención */}
      <section className="py-12 sm:py-20 bg-[#FBF9F6] border-y border-stone-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-violeta font-mono text-xs font-bold">
              Paso a paso
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-carbon-title font-semibold tracking-tight">
              Cómo funciona la atención
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-2xl border border-stone-200/70 p-6 sm:p-8 space-y-3 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-violeta text-white flex items-center justify-center font-serif font-bold text-sm">
                1
              </div>
              <p className="font-serif font-semibold text-base text-carbon-title leading-snug">
                Agendas online o coordinas tu hora presencial por WhatsApp.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/70 p-6 sm:p-8 space-y-3 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-violeta text-white flex items-center justify-center font-serif font-bold text-sm">
                2
              </div>
              <p className="font-serif font-semibold text-base text-carbon-title leading-snug">
                Evaluación nutricional y conversación sobre tu historia y rutina.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/70 p-6 sm:p-8 space-y-3 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-violeta text-white flex items-center justify-center font-serif font-bold text-sm">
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
            <span className="text-violeta font-mono text-xs font-bold">
              Atención
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-carbon-title font-semibold tracking-tight">
              Modalidad
            </h2>
            <p className="text-base text-stone-600 font-light">
              Consulta presencial y online.
            </p>
          </div>

          <ConsultationOptions accent="default" />
        </div>
      </section>

      {/* 6. CTA Final */}
      <section className="py-12 sm:py-20 bg-gradient-to-tr from-[#2D3142] to-stone-900 text-white text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-violeta/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
            Agenda tu evaluación nutricional
          </h2>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light">
            Nutrición clínica para personas adultas y mayores.
          </p>
          <div className="pt-2">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-violeta hover:opacity-90 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all inline-flex gap-2 items-center cursor-pointer"
              id="adult-footer-agenda"
            >
              <span>{TEXTO_AGENDAR_ONLINE}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
