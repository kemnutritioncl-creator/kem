/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Gift, ArrowRight } from 'lucide-react';
import { REGALO_NAVIDAD } from '../config';

interface ChristmasGiftSectionProps {
  variant?: 'home' | 'mom';
}

function isGiftPromoActive(): boolean {
  const deadline = new Date(REGALO_NAVIDAD.activoHasta).getTime();
  return !Number.isNaN(deadline) && Date.now() <= deadline;
}

const ChristmasGiftSection: React.FC<ChristmasGiftSectionProps> = ({ variant = 'home' }) => {
  const [active, setActive] = useState<boolean>(() => isGiftPromoActive());

  useEffect(() => {
    const check = () => setActive(isGiftPromoActive());
    check();
    const interval = window.setInterval(check, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  if (!active) {
    return null;
  }

  const sectionBg =
    variant === 'home'
      ? 'py-10 sm:py-14 bg-gradient-to-r from-[#FDF6EE] via-[#FBF9F6] to-[#FDF6EE] border-y border-naranja/20'
      : 'py-12 sm:py-16 bg-[#FDF6EE]/70 border-t border-naranja/20';

  return (
    <section className={sectionBg} id="regalo-navidad">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-naranja/10 border border-naranja/20 text-naranja font-mono text-[11px] uppercase tracking-wider font-bold">
            <Gift className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Gift card de Navidad, 15% de descuento</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-carbon-title font-semibold tracking-tight">
            Regala KEM Mom esta Navidad
          </h2>

          <p className="text-sm sm:text-base text-carbon-body font-light leading-relaxed">
            Regálale a una futura mamá acompañamiento nutricional para su embarazo. 15% de descuento de lanzamiento hasta el 23 de diciembre. Al pagar, escribe el nombre de quien recibe el regalo y te enviaremos por correo una gift card para entregar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Plan Esencial */}
          <div className="bg-white rounded-3xl p-7 border border-stone-200/80 shadow-sm flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-naranja font-bold block">
                Opción 1
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-carbon-title">
                Plan Esencial
              </h3>
            </div>

            <div className="space-y-1">
              <p className="text-sm text-stone-400 line-through font-light">
                ${REGALO_NAVIDAD.esencial.precioNormal} CLP
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs font-medium text-stone-500">CLP</span>
                <span className="font-serif text-3xl sm:text-4xl font-bold text-carbon-title">
                  ${REGALO_NAVIDAD.esencial.precio}
                </span>
              </div>
            </div>

            <a
              href={REGALO_NAVIDAD.esencial.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-white border border-naranja text-naranja hover:bg-naranja hover:text-white rounded-xl font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <span>REGALAR PLAN ESENCIAL</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Plan Completo + Acompañamiento */}
          <div className="bg-white rounded-3xl p-7 border-2 border-naranja shadow-md flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-naranja font-bold block">
                Opción 2
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-carbon-title">
                Plan Completo + Acompañamiento
              </h3>
            </div>

            <div className="space-y-1">
              <p className="text-sm text-stone-400 line-through font-light">
                ${REGALO_NAVIDAD.completo.precioNormal} CLP
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs font-medium text-stone-500">CLP</span>
                <span className="font-serif text-3xl sm:text-4xl font-bold text-naranja">
                  ${REGALO_NAVIDAD.completo.precio}
                </span>
              </div>
            </div>

            <a
              href={REGALO_NAVIDAD.completo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-naranja hover:bg-orange-500 text-white rounded-xl font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors shadow-md shadow-naranja/20"
            >
              <span>REGALAR PLAN COMPLETO</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChristmasGiftSection;
