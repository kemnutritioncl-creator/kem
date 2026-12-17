/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  PRICES,
  CALENDLY_URL,
  CONSULTA_ONLINE_PAGO_URL,
  CONSULTA_PRESENCIAL_PAGO_URL,
  CALENDLY_PRESENCIAL_URL,
  PRECIO_CONSULTA_PRESENCIAL,
  LUGAR_PRESENCIAL,
} from '../config';
import { Video, MapPin, Calendar, ExternalLink } from 'lucide-react';

interface ConsultationOptionsProps {
  compact?: boolean;
  accent?: 'default' | 'teal' | 'naranja';
  showOnlineAgenda?: boolean;
}

export default function ConsultationOptions({
  compact = false,
  accent = 'default',
  showOnlineAgenda = true,
}: ConsultationOptionsProps) {
  const accentBtnClass =
    accent === 'teal'
      ? 'bg-[#5DA88C] hover:bg-[#4B8E74] text-white'
      : accent === 'naranja'
        ? 'bg-naranja hover:bg-orange-500 text-white'
        : 'bg-[#2D3142] hover:bg-[#1a1c27] text-white';

  const accentBadgeClass =
    accent === 'teal'
      ? 'bg-[#5DA88C]/15 text-[#4B8E74]'
      : accent === 'naranja'
        ? 'bg-naranja/10 text-naranja'
        : 'bg-verde/10 text-[#4B7D60]';

  const hasOnlinePay = CONSULTA_ONLINE_PAGO_URL.trim().length > 0;
  const hasPresencialPay = CONSULTA_PRESENCIAL_PAGO_URL.trim().length > 0;
  const hasPresencialCalendly = CALENDLY_PRESENCIAL_URL.trim().length > 0;
  const hasDireccion = LUGAR_PRESENCIAL.direccion.trim().length > 0;

  return (
    <div
      className={
        compact
          ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 text-left items-stretch'
          : 'grid grid-cols-1 md:grid-cols-2 gap-6 text-left items-stretch'
      }
    >
      {/* a) Consulta online */}
      <div
        className={
          compact
            ? 'h-full p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between gap-3'
            : 'h-full p-6 sm:p-8 rounded-2xl bg-[#FBF9F6] border border-stone-200/70 flex flex-col justify-between gap-5 shadow-xs'
        }
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <div
              className={`${compact ? 'w-7 h-7' : 'w-10 h-10'} rounded-lg ${accentBadgeClass} flex items-center justify-center shrink-0`}
            >
              <Video className={compact ? 'w-3.5 h-3.5' : 'w-5 h-5'} />
            </div>
            <h3
              className={`font-serif font-bold text-carbon-title ${compact ? 'text-sm leading-tight' : 'text-lg'}`}
            >
              Consulta online
            </h3>
          </div>

          <div className="pt-1 space-y-0.5">
            <p className={`font-serif font-extrabold text-[#2D3142] ${compact ? 'text-lg' : 'text-2xl'}`}>
              ${PRICES.consulta}
            </p>
            <p className={`${compact ? 'text-[11px]' : 'text-xs'} text-stone-600 leading-snug`}>
              Valor Fonasa: consúltalo al agendar.
            </p>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          {hasOnlinePay ? (
            <a
              href={CONSULTA_ONLINE_PAGO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full text-center rounded-full font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center ${
                compact ? 'min-h-[42px] py-2 px-3 text-[10px] leading-tight' : 'h-11 px-4 text-xs'
              } ${accentBtnClass}`}
            >
              PAGAR CONSULTA ONLINE
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className={`w-full text-center rounded-full font-semibold bg-stone-200 text-stone-500 cursor-not-allowed ${
                compact ? 'py-2.5 px-3 text-[11px] leading-tight' : 'h-11 px-4 text-xs'
              }`}
            >
              Disponible pronto
            </button>
          )}

          {showOnlineAgenda && (
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full text-center rounded-full font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all inline-flex items-center justify-center gap-1.5 ${
                compact ? 'py-2 px-3 text-[10px]' : 'h-11 px-4 text-xs'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>AGENDA AQUÍ</span>
            </a>
          )}
        </div>
      </div>

      {/* b) Consulta presencial */}
      <div
        className={
          compact
            ? 'h-full p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between gap-3'
            : 'h-full p-6 sm:p-8 rounded-2xl bg-[#FBF9F6] border border-stone-200/70 flex flex-col justify-between gap-5 shadow-xs'
        }
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <div
              className={`${compact ? 'w-7 h-7' : 'w-10 h-10'} rounded-lg ${accentBadgeClass} flex items-center justify-center shrink-0`}
            >
              <MapPin className={compact ? 'w-3.5 h-3.5' : 'w-5 h-5'} />
            </div>
            <h3
              className={`font-serif font-bold text-carbon-title ${compact ? 'text-sm leading-tight' : 'text-lg'}`}
            >
              Consulta presencial
            </h3>
          </div>

          <div className="space-y-0.5">
            <p className={`${compact ? 'text-[11px]' : 'text-xs sm:text-sm'} text-stone-700 font-medium`}>
              en {LUGAR_PRESENCIAL.nombre}, {LUGAR_PRESENCIAL.ciudad}
            </p>
            {hasDireccion && (
              <p className={`${compact ? 'text-[11px]' : 'text-xs'} text-stone-500`}>
                {LUGAR_PRESENCIAL.direccion}
              </p>
            )}
          </div>

          <div className="pt-1 space-y-1">
            <p className={`font-serif font-extrabold text-[#2D3142] ${compact ? 'text-lg' : 'text-2xl'}`}>
              ${PRECIO_CONSULTA_PRESENCIAL}
            </p>
            <p className={`${compact ? 'text-[11px]' : 'text-xs'} text-stone-500 leading-snug`}>
              Desde enero de 2027, fechas por confirmar
            </p>
            <a
              href={LUGAR_PRESENCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 underline underline-offset-2 text-carbon-title hover:text-[#4B8E74] font-medium ${
                compact ? 'text-[11px]' : 'text-xs'
              }`}
            >
              <span>Ver {LUGAR_PRESENCIAL.nombre}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          {hasPresencialPay ? (
            <a
              href={CONSULTA_PRESENCIAL_PAGO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full text-center rounded-full font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center ${
                compact ? 'min-h-[42px] py-2 px-3 text-[10px] leading-tight' : 'h-11 px-4 text-xs'
              } ${accentBtnClass}`}
            >
              PAGAR CONSULTA PRESENCIAL
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className={`w-full text-center rounded-full font-semibold bg-stone-200 text-stone-500 cursor-not-allowed ${
                compact ? 'py-2.5 px-3 text-[11px] leading-tight' : 'h-11 px-4 text-xs'
              }`}
            >
              Disponible pronto
            </button>
          )}

          {hasPresencialCalendly && (
            <a
              href={CALENDLY_PRESENCIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full text-center rounded-full font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all inline-flex items-center justify-center gap-1.5 ${
                compact ? 'py-2 px-3 text-[10px]' : 'h-11 px-4 text-xs'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>AGENDAR PRESENCIAL</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
