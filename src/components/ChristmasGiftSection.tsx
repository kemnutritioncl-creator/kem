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

// Paleta centralizada para adaptar la sección por temporada (ej. verde oscuro Navidad, ciruela Día de la Mujer/Madre)
const giftTheme = {
  sectionBgHome: 'bg-gradient-to-br from-[#1B3D30] to-[#234B3B] border-y border-[#143025]',
  sectionBgMom: 'bg-gradient-to-br from-[#1B3D30] to-[#234B3B] border-t border-[#143025]',
  badge: 'bg-[#132C22]/85 border border-[#8FC4A4]/50 text-white',
  badgeIcon: 'text-[#F2994A]',
  title: 'text-white',
  description: 'text-white/90',
  countdownLabel: 'text-white/90',
  countdownBox: 'bg-[#132C22]/85 border border-[#8FC4A4]/50 text-white',
  countdownUnit: 'text-white/90',
  card: 'bg-white border border-white/20 shadow-lg',
  cardFeatured: 'bg-white border-2 border-[#F2994A] shadow-xl',
  cardLabel: 'text-[#1B3D30]',
  cardTitle: 'text-carbon-title',
  oldPrice: 'text-stone-500 line-through',
  currency: 'text-stone-500',
  price: 'text-carbon-title',
  featuredPrice: 'text-[#C95A10]',
  button: 'bg-[#CF5F13] hover:bg-[#B54E0A] text-white shadow-md',
} as const;

interface TimeLeft {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

function getRemainingMs(): number {
  const deadline = new Date(REGALO_NAVIDAD.activoHasta).getTime();
  if (Number.isNaN(deadline)) {
    return 0;
  }
  return Math.max(0, deadline - Date.now());
}

function formatTimeLeft(ms: number): TimeLeft {
  const totalSeconds = Math.floor(ms / 1000);
  const dias = Math.floor(totalSeconds / 86_400);
  const horas = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutos = Math.floor((totalSeconds % 3_600) / 60);
  const segundos = totalSeconds % 60;
  return { dias, horas, minutos, segundos };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

const ChristmasGiftSection: React.FC<ChristmasGiftSectionProps> = ({ variant = 'home' }) => {
  const [active, setActive] = useState<boolean>(() => getRemainingMs() > 0);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => formatTimeLeft(getRemainingMs()));

  useEffect(() => {
    const updateCountdown = () => {
      const remaining = getRemainingMs();
      if (remaining <= 0) {
        setActive(false);
        return;
      }
      setActive(true);
      setTimeLeft(formatTimeLeft(remaining));
    };

    updateCountdown();
    const interval = window.setInterval(updateCountdown, 1_000);
    return () => window.clearInterval(interval);
  }, []);

  if (!active) {
    return null;
  }

  const sectionBg =
    variant === 'home'
      ? `py-10 sm:py-14 ${giftTheme.sectionBgHome}`
      : `py-12 sm:py-16 ${giftTheme.sectionBgMom}`;

  const countdownItems = [
    { label: 'Días', value: padTwo(timeLeft.dias) },
    { label: 'Horas', value: padTwo(timeLeft.horas) },
    { label: 'Minutos', value: padTwo(timeLeft.minutos) },
    { label: 'Segundos', value: padTwo(timeLeft.segundos) },
  ];

  return (
    <section className={sectionBg} id="regalo-navidad">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider font-bold ${giftTheme.badge}`}>
            <Gift className={`w-3.5 h-3.5 ${giftTheme.badgeIcon}`} aria-hidden="true" />
            <span>Gift card de Navidad, 15% de descuento</span>
          </div>

          <h2 className={`font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight ${giftTheme.title}`}>
            Regala KEM Mom esta Navidad
          </h2>

          <p className={`text-sm sm:text-base font-light leading-relaxed ${giftTheme.description}`}>
            Regálale a una futura mamá acompañamiento nutricional para su embarazo. 15% de descuento de lanzamiento hasta el 23 de diciembre. Al pagar, escribe el nombre de quien recibe el regalo y te enviaremos por correo una gift card para entregar.
          </p>

          <div className="pt-2 space-y-2.5 flex flex-col items-center">
            <p className={`text-xs sm:text-sm font-medium ${giftTheme.countdownLabel}`}>
              El 15% termina en
            </p>
            <div
              className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-sm mx-auto"
              role="timer"
              aria-live="off"
              aria-label={`Tiempo restante: ${timeLeft.dias} días, ${timeLeft.horas} horas, ${timeLeft.minutos} minutos y ${timeLeft.segundos} segundos`}
            >
              {countdownItems.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-2xl px-1.5 py-2.5 sm:px-3 sm:py-3 flex flex-col items-center justify-center min-w-0 ${giftTheme.countdownBox}`}
                >
                  <span className="font-serif text-xl sm:text-3xl font-bold leading-none tabular-nums">
                    {item.value}
                  </span>
                  <span className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-tight sm:tracking-wider mt-1.5 leading-none ${giftTheme.countdownUnit}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Plan Esencial */}
          <div className={`rounded-3xl p-7 flex flex-col justify-between gap-6 ${giftTheme.card}`}>
            <div className="space-y-2">
              <span className={`text-[11px] font-mono uppercase tracking-wider font-bold block ${giftTheme.cardLabel}`}>
                Opción 1
              </span>
              <h3 className={`font-serif text-xl sm:text-2xl font-bold ${giftTheme.cardTitle}`}>
                Plan Esencial
              </h3>
            </div>

            <div className="space-y-1">
              <p className={`text-sm font-light ${giftTheme.oldPrice}`}>
                ${REGALO_NAVIDAD.esencial.precioNormal} CLP
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className={`text-xs font-medium ${giftTheme.currency}`}>CLP</span>
                <span className={`font-serif text-3xl sm:text-4xl font-bold ${giftTheme.price}`}>
                  ${REGALO_NAVIDAD.esencial.precio}
                </span>
              </div>
            </div>

            <a
              href={REGALO_NAVIDAD.esencial.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors ${giftTheme.button}`}
            >
              <span>REGALAR PLAN ESENCIAL</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Plan Completo + Acompañamiento */}
          <div className={`rounded-3xl p-7 flex flex-col justify-between gap-6 ${giftTheme.cardFeatured}`}>
            <div className="space-y-2">
              <span className={`text-[11px] font-mono uppercase tracking-wider font-bold block ${giftTheme.cardLabel}`}>
                Opción 2
              </span>
              <h3 className={`font-serif text-xl sm:text-2xl font-bold ${giftTheme.cardTitle}`}>
                Plan Completo + Acompañamiento
              </h3>
            </div>

            <div className="space-y-1">
              <p className={`text-sm font-light ${giftTheme.oldPrice}`}>
                ${REGALO_NAVIDAD.completo.precioNormal} CLP
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className={`text-xs font-medium ${giftTheme.currency}`}>CLP</span>
                <span className={`font-serif text-3xl sm:text-4xl font-bold ${giftTheme.featuredPrice}`}>
                  ${REGALO_NAVIDAD.completo.precio}
                </span>
              </div>
            </div>

            <a
              href={REGALO_NAVIDAD.completo.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors ${giftTheme.button}`}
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
