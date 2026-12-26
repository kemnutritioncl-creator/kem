import React, { useEffect, useRef, useState } from 'react';
import { PRICES, WHATSAPP_NUMBER } from '../config';
import GuideModal from './GuideModal';

/**
 * Cuestionario de orientación de KEM Mom.
 * Las respuestas viven solo en la memoria de esta pantalla: no se guardan,
 * no cambian la dirección de la página y no se envían a Meta ni a nadie.
 */

type Etapa = 'buscando' | 'gestacion' | 'posparto' | 'lactancia' | 'mirando';
type Semanas = 's1' | 's2' | 's3';
type Avance = 'material' | 'sesiones' | 'duda' | 'nose';
type Paso = 'inicio' | 'nombre' | 'etapa' | 'semanas' | 'preocupacion' | 'avance' | 'resultado';
type Opcion<T> = { valor: T; texto: string; detalle?: string };

const MODULOS: Record<number, { titulo: string; texto: string }> = {
  1: { titulo: 'Preparándome para la gestación', texto: 'Nutrientes clave, salud digestiva y hábitos para preparar tu cuerpo antes del embarazo.' },
  2: { titulo: 'Primer trimestre: los primeros cambios', texto: 'Náuseas, cansancio y cómo comer con seguridad en las primeras semanas.' },
  3: { titulo: 'Alimentación y nutrición en la gestación', texto: 'Cuánto y qué comer, qué nutrientes necesitas y cómo armar tu plato.' },
  4: { titulo: 'Situaciones frecuentes durante la gestación', texto: 'Acidez, estreñimiento, hinchazón y antojos, con medidas prácticas para el día a día.' },
  5: { titulo: 'Carbohidratos y salud metabólica', texto: 'En este módulo vemos cómo equilibrar los carbohidratos en el embarazo, leer etiquetas y armar tu plato.' },
  6: { titulo: 'Preparándome para el nacimiento y la lactancia', texto: 'La recta final, el calostro y las primeras tomas.' },
  7: { titulo: 'Nutrición integral en el posparto', texto: 'Cómo recuperarte y reponer reservas después del parto, a tu ritmo.' },
  8: { titulo: 'Lactancia y bienestar de la madre', texto: 'Cómo comer durante la lactancia, la producción de leche y los mitos más comunes.' },
};

const ETAPAS: Opcion<Etapa>[] = [
  { valor: 'buscando', texto: 'Estoy buscando embarazo' },
  { valor: 'gestacion', texto: 'Estoy embarazada' },
  { valor: 'posparto', texto: 'Tuve a mi bebé hace poco' },
  { valor: 'lactancia', texto: 'Estoy en lactancia' },
  { valor: 'mirando', texto: 'Solo estoy mirando' },
];

const SEMANAS: Opcion<Semanas>[] = [
  { valor: 's1', texto: 'Semana 1 a 13' },
  { valor: 's2', texto: 'Semana 14 a 27' },
  { valor: 's3', texto: 'Semana 28 o más' },
];

const AVANCES: Opcion<Avance>[] = [
  { valor: 'material', texto: 'A mi ritmo, con el material' },
  { valor: 'sesiones', texto: 'Con sesiones y que revises mi caso' },
  { valor: 'duda', texto: 'Tengo una duda puntual' },
  { valor: 'nose', texto: 'Todavía no lo sé' },
];

const COMER = { valor: 3, texto: 'Saber qué comer y cuánto' };
const MOLESTIAS = { valor: 4, texto: 'Las molestias, como la acidez o las náuseas' };
const CARBOS = { valor: 5, texto: 'Cómo manejar los carbohidratos' };
const NADA = { valor: 0, texto: 'Nada en especial' };

/** Cada momento muestra solo preocupaciones que le corresponden. El valor es el módulo que suma. */
const PREOCUPACIONES: Record<string, Opcion<number>[]> = {
  buscando: [{ valor: 1, texto: 'Qué nutrientes necesito antes del embarazo' }, COMER, CARBOS, NADA],
  s1: [MOLESTIAS, COMER, CARBOS, NADA],
  s2: [MOLESTIAS, COMER, CARBOS, { valor: 6, texto: 'Prepararme para el parto y la lactancia' }, NADA],
  s3: [MOLESTIAS, COMER, CARBOS, { valor: 8, texto: 'La lactancia que viene' }, NADA],
  posparto: [{ valor: 7, texto: 'Recuperarme y tener más energía' }, { valor: 8, texto: 'La lactancia' }, NADA],
  lactancia: [{ valor: 8, texto: 'Qué comer mientras doy pecho' }, { valor: 7, texto: 'Recuperarme y tener más energía' }, NADA],
};

const MODULO_PRINCIPAL: Record<string, number> = { buscando: 1, s1: 2, s2: 3, s3: 6, posparto: 7, lactancia: 8 };

const PLANES: Record<Avance, { titulo: string; precio?: string; texto: string; boton: string; destino: string }> = {
  material: {
    titulo: 'Plan Esencial',
    precio: `$${PRICES.esencial}`,
    texto: 'Tienes todo el material por 12 meses y avanzas sola, a tu ritmo. No incluye sesiones conmigo. Si no las necesitas ahora, este plan te basta.',
    boton: 'Ver el Plan Esencial',
    destino: 'plan-esencial',
  },
  sesiones: {
    titulo: 'Plan Completo + Acompañamiento',
    precio: `12 cuotas sin interés de $14.990 (total $${PRICES.acompanamiento})`,
    texto: 'Suma 3 sesiones individuales online conmigo, con pauta para ti, y respuesta a tus dudas por correo durante 3 meses.',
    boton: 'Ver el Plan Completo',
    destino: 'plan-completo',
  },
  duda: {
    titulo: 'Una consulta individual',
    precio: `Online $${PRICES.consulta}`,
    texto: 'Para una duda puntual no necesitas un plan. En una consulta revisamos tu caso. Si después quieres el material completo, KEM Mom sigue ahí.',
    boton: 'Ver la consulta individual',
    destino: 'consulta-individual',
  },
  nose: {
    titulo: 'No tienes que decidir hoy',
    texto: 'La diferencia es simple: el Plan Esencial es solo el material y el Plan Completo suma sesiones conmigo. Míralos con calma o escríbeme y te ayudo a elegir.',
    boton: 'Comparar los planes',
    destino: 'planes-precios',
  },
};

const WHATSAPP_CUESTIONARIO = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, quiero hacerte una consulta sobre KEM Mom.')}`;

const Onda = () => (
  <svg className="w-12 h-2.5 text-naranja mx-auto" viewBox="0 0 44 10" fill="none" aria-hidden="true">
    <path d="M2 5 Q 7 1, 12 5 T 22 5 T 32 5 T 42 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const btnPrincipal =
  'w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-[#CF5F13] hover:bg-[#B54E0A] text-white font-bold text-sm transition-colors cursor-pointer inline-flex items-center justify-center text-center';
const btnSecundario =
  'w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-white border border-stone-300 text-carbon-title font-semibold text-sm hover:bg-stone-50 transition-colors cursor-pointer inline-flex items-center justify-center text-center';

export default function CuestionarioMom() {
  const [paso, setPaso] = useState<Paso>('inicio');
  const [nombre, setNombre] = useState('');
  const [etapa, setEtapa] = useState<Etapa | null>(null);
  const [semanas, setSemanas] = useState<Semanas | null>(null);
  const [preocupacion, setPreocupacion] = useState<number | null>(null);
  const [avance, setAvance] = useState<Avance | null>(null);
  const [verGuia, setVerGuia] = useState(false);
  const seccion = useRef<HTMLElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const partio = useRef(false);

  useEffect(() => {
    if (paso !== 'inicio') partio.current = true;
    if (!partio.current) return;
    titulo.current?.focus({ preventScroll: true });
    const arriba = seccion.current?.getBoundingClientRect().top ?? 0;
    if (arriba < 0 || arriba > window.innerHeight / 2) seccion.current?.scrollIntoView({ block: 'start' });
  }, [paso]);

  const clave = etapa === 'gestacion' ? semanas : etapa;
  const pasos: Paso[] =
    etapa === 'gestacion' ? ['nombre', 'etapa', 'semanas', 'preocupacion', 'avance'] : ['nombre', 'etapa', 'preocupacion', 'avance'];
  const indice = pasos.indexOf(paso);

  const reiniciar = () => {
    setNombre('');
    setEtapa(null);
    setSemanas(null);
    setPreocupacion(null);
    setAvance(null);
    setPaso('inicio');
  };

  const volver = () => {
    if (paso === 'resultado') setPaso(etapa === 'mirando' ? 'etapa' : 'avance');
    else setPaso(indice > 0 ? pasos[indice - 1] : 'inicio');
  };

  const irA = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const principal = clave ? MODULO_PRINCIPAL[clave] : undefined;
  const recomendado = preocupacion && preocupacion !== principal ? preocupacion : null;
  const saludo = nombre.trim() ? `${nombre.trim()}, ` : '';
  const mayuscula = (t: string) => t.replace(/^(¿?)(.)/, (_, signo, letra) => signo + letra.toUpperCase());

  function preguntar<T extends string | number>(texto: string, opciones: Opcion<T>[], elegido: T | null, elegir: (v: T) => void) {
    return (
      <>
        <h3 ref={titulo} tabIndex={-1} className="font-serif text-2xl text-carbon-title font-semibold leading-snug outline-none">
          {texto}
        </h3>
        <div className="grid gap-2.5" role="group" aria-label={texto}>
          {opciones.map((o) => (
            <button
              key={o.texto}
              type="button"
              aria-pressed={elegido === o.valor}
              onClick={() => elegir(o.valor)}
              className={`w-full min-h-[52px] px-5 py-3 rounded-2xl border text-left text-[15px] font-medium transition-colors cursor-pointer ${
                elegido === o.valor
                  ? 'border-violeta bg-violeta/5 text-violeta-dark'
                  : 'border-stone-200 bg-white text-carbon-title hover:border-naranja hover:bg-orange-50/40'
              }`}
            >
              {o.texto}
            </button>
          ))}
        </div>
      </>
    );
  }

  const modulo = (n: number, etiqueta: string) => (
    <div className={`rounded-2xl p-5 text-left space-y-1.5 ${etiqueta === 'Parte por aquí' ? 'bg-naranja/10' : 'bg-violeta/5'}`}>
      <p className="text-xs font-bold text-stone-600">{etiqueta}</p>
      <p className="font-serif text-lg font-bold text-carbon-title leading-snug">
        Módulo {n}. {MODULOS[n].titulo}
      </p>
      <p className="text-sm text-stone-600 leading-relaxed">{MODULOS[n].texto}</p>
    </div>
  );

  const plan = avance ? PLANES[avance] : null;

  return (
    <section
      ref={seccion}
      id="cuestionario-mom"
      data-sin-medicion
      aria-labelledby="cuestionario-titulo"
      className="scroll-mt-24 py-12 sm:py-16 bg-white border-t border-stone-100"
    >
      <div className="max-w-xl mx-auto px-4 sm:px-6 space-y-6">
        <div className={paso === 'inicio' ? 'text-center space-y-4' : 'sr-only'}>
          <h2 id="cuestionario-titulo" ref={paso === 'inicio' ? titulo : undefined} tabIndex={-1} className="font-serif text-3xl text-carbon-title font-semibold tracking-tight outline-none">
            ¿Por dónde te conviene partir?
          </h2>
          <Onda />
          <p className="text-base text-stone-600 leading-relaxed">
            Responde unas preguntas cortas y te muestro qué te sirve según el momento en que estás.
          </p>
        </div>

        {paso === 'inicio' && (
          <div className="text-center space-y-4">
            <button type="button" onClick={() => setPaso('nombre')} className={btnPrincipal}>
              Empezar
            </button>
            <p className="text-xs text-stone-500">Toma un minuto. Tus respuestas no se guardan ni salen de tu teléfono.</p>
          </div>
        )}

        {indice >= 0 && (
          <div
            className="h-1.5 rounded-full bg-stone-100 overflow-hidden"
            role="progressbar"
            aria-label="Avance del cuestionario"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(((indice + 1) / (pasos.length + 1)) * 100)}
          >
            <div className="h-full rounded-full bg-naranja transition-[width] duration-300" style={{ width: `${((indice + 1) / (pasos.length + 1)) * 100}%` }} />
          </div>
        )}

        {paso === 'nombre' && (
          <div className="space-y-5">
            <h3 ref={titulo} tabIndex={-1} id="cuestionario-nombre" className="font-serif text-2xl text-carbon-title font-semibold leading-snug outline-none">
              ¿Cómo te llamas?
            </h3>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && setPaso('etapa')}
              maxLength={30}
              autoComplete="off"
              aria-labelledby="cuestionario-nombre"
              placeholder="Tu nombre (opcional)"
              className="w-full min-h-[52px] px-5 rounded-2xl border border-stone-300 bg-white text-base text-carbon-title placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-violeta/40"
            />
            <button type="button" onClick={() => setPaso('etapa')} className={btnPrincipal}>
              {nombre.trim() ? 'Continuar' : 'Seguir sin nombre'}
            </button>
          </div>
        )}

        {paso === 'etapa' && (
          <div className="space-y-5">
            {preguntar(mayuscula(`${saludo}¿en qué momento estás?`), ETAPAS, etapa, (v) => {
              setEtapa(v);
              setSemanas(null);
              setPreocupacion(null);
              setPaso(v === 'mirando' ? 'resultado' : v === 'gestacion' ? 'semanas' : 'preocupacion');
            })}
          </div>
        )}

        {paso === 'semanas' && (
          <div className="space-y-5">
            {preguntar('¿Cuántas semanas tienes?', SEMANAS, semanas, (v) => {
              setSemanas(v);
              setPreocupacion(null);
              setPaso('preocupacion');
            })}
          </div>
        )}

        {paso === 'preocupacion' && clave && (
          <div className="space-y-5">
            {preguntar('¿Qué te gustaría resolver primero?', PREOCUPACIONES[clave], preocupacion, (v) => {
              setPreocupacion(v);
              setPaso('avance');
            })}
          </div>
        )}

        {paso === 'avance' && (
          <div className="space-y-5">
            {preguntar('¿Cómo te gustaría avanzar?', AVANCES, avance, (v) => {
              setAvance(v);
              setPaso('resultado');
            })}
          </div>
        )}

        {paso === 'resultado' && etapa === 'mirando' && (
          <div className="space-y-5 text-center">
            <h3 ref={titulo} tabIndex={-1} className="font-serif text-2xl text-carbon-title font-semibold leading-snug outline-none">
              {mayuscula(`${saludo}mira con calma`)}
            </h3>
            <p className="text-base text-stone-600 leading-relaxed">
              KEM Mom incluye 8 módulos, desde antes del embarazo hasta la lactancia. Si quieres conocer cómo trabajo, parte por la guía gratuita de suplementos.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button type="button" onClick={() => setVerGuia(true)} className={btnPrincipal}>
                Leer la guía gratis
              </button>
              <a href={WHATSAPP_CUESTIONARIO} target="_blank" rel="noopener noreferrer" className={btnSecundario}>
                Escríbeme por WhatsApp
              </a>
            </div>
          </div>
        )}

        {paso === 'resultado' && etapa !== 'mirando' && principal && plan && (
          <div className="space-y-5">
            <div className="text-center space-y-3">
              <h3 ref={titulo} tabIndex={-1} className="font-serif text-2xl sm:text-3xl text-carbon-title font-semibold leading-snug outline-none">
                {mayuscula(`${saludo}esto es lo que te sirve ahora`)}
              </h3>
              <Onda />
            </div>

            {modulo(principal, 'Parte por aquí')}
            {recomendado && modulo(recomendado, 'También te recomiendo')}

            <p className="text-sm text-carbon-title leading-relaxed text-center">
              <strong>KEM Mom incluye los 8 módulos.</strong> No se compran por separado: con cualquiera de los dos planes los tienes todos por 12 meses.
            </p>

            <div className="rounded-3xl border-2 border-naranja p-6 text-center space-y-3">
              <p className="text-xs font-bold text-stone-600">Mi recomendación</p>
              <p className="font-serif text-2xl font-bold text-carbon-title leading-tight">{plan.titulo}</p>
              {plan.precio && <p className="text-sm font-semibold text-carbon-title">{plan.precio}</p>}
              <p className="text-sm text-stone-600 leading-relaxed">{plan.texto}</p>
              <button type="button" onClick={() => irA(plan.destino)} className={btnPrincipal}>
                {plan.boton}
              </button>
            </div>

            <div className="text-center space-y-2">
              <a href={WHATSAPP_CUESTIONARIO} target="_blank" rel="noopener noreferrer" className={btnSecundario}>
                Prefiero escribirte por WhatsApp
              </a>
              <p className="text-xs text-stone-500">El mensaje no lleva tus respuestas. Tú decides qué contarme.</p>
            </div>

            <p className="text-xs text-stone-500 text-center leading-relaxed">
              Esto te orienta para elegir, no es una evaluación de salud. Si tienes un síntoma que te preocupa, consulta a tu centro de salud.
            </p>
          </div>
        )}

        {paso !== 'inicio' && (
          <div className="flex justify-center gap-2 text-sm">
            <button type="button" onClick={volver} className="min-h-[44px] px-4 text-stone-600 underline underline-offset-4 cursor-pointer">
              Volver
            </button>
            {paso === 'resultado' && (
              <button type="button" onClick={reiniciar} className="min-h-[44px] px-4 text-stone-600 underline underline-offset-4 cursor-pointer">
                Empezar de nuevo
              </button>
            )}
          </div>
        )}
      </div>

      <GuideModal isOpen={verGuia} onClose={() => setVerGuia(false)} />
    </section>
  );
}
