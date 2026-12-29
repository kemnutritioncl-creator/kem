import React, { useEffect, useState } from 'react';
import { PageId } from '../types';
import { guardarEleccion, iniciarPixel, leerEleccion, registrarClic } from '../pixel';

export const ABRIR_AVISO = 'kem-abrir-aviso';

export default function ConsentBanner({ setCurrentPage }: { setCurrentPage: (page: PageId) => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const eleccion = leerEleccion();
    if (eleccion === 'si') iniciarPixel();
    if (eleccion === null) setVisible(true);
    const abrir = () => setVisible(true);
    window.addEventListener(ABRIR_AVISO, abrir);
    document.addEventListener('click', registrarClic);
    return () => {
      window.removeEventListener(ABRIR_AVISO, abrir);
      document.removeEventListener('click', registrarClic);
    };
  }, []);

  if (!visible) return null;

  const elegir = (v: 'si' | 'no') => {
    guardarEleccion(v);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de medición"
      id="consent-banner"
      className="fixed bottom-3 left-3 right-3 sm:right-auto sm:max-w-sm z-[60] bg-white rounded-2xl border border-stone-200 shadow-xl p-4 space-y-3 font-sans"
    >
      <p className="text-xs text-stone-600 leading-relaxed">
        Si la persona acepta, este sitio usa el píxel de Meta para saber si los anuncios funcionan. Meta recibe la visita, los botones usados y datos técnicos. KEM Nutrition no le envía su ficha, su nombre ni su correo.{' '}
        <button
          type="button"
          onClick={() => {
            setCurrentPage('privacidad');
            window.scrollTo({ top: 0 });
          }}
          className="underline underline-offset-2 cursor-pointer"
        >
          Ver política
        </button>
      </p>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          id="consent-no"
          onClick={() => elegir('no')}
          className="min-h-[44px] rounded-xl border border-stone-300 text-stone-800 text-sm font-semibold hover:bg-stone-50 cursor-pointer"
        >
          No, gracias
        </button>
        <button
          type="button"
          id="consent-si"
          onClick={() => elegir('si')}
          className="min-h-[44px] rounded-xl border border-stone-300 text-stone-800 text-sm font-semibold hover:bg-stone-50 cursor-pointer"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
