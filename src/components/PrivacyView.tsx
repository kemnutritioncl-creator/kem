/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId } from '../types';

interface PrivacyViewProps {
  setCurrentPage: (page: PageId) => void;
}

import { ABRIR_AVISO } from './ConsentBanner';

/** Tabla que en el teléfono se lee como lista, con el nombre de cada columna. */
function Tabla({ titulo, columnas, filas }: { titulo: string; columnas: string[]; filas: string[][] }) {
  return (
    <table className="block sm:table w-full text-left text-[13px] leading-relaxed">
      <caption className="sr-only">{titulo}</caption>
      <thead className="sr-only sm:not-sr-only sm:table-header-group">
        <tr>
          {columnas.map((c) => (
            <th key={c} scope="col" className="py-2 pr-4 font-semibold text-stone-900 border-b border-stone-300">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {filas.map((fila) => (
          <tr key={fila[0]} className="block sm:table-row py-3 sm:py-0 border-b border-stone-200">
            {fila.map((celda, i) => (
              <td key={columnas[i]} className={`block sm:table-cell sm:py-2 pr-4 align-top ${i === 0 ? 'font-semibold text-stone-900' : ''}`}>
                {i > 0 && <span className="sm:hidden text-stone-500">{columnas[i]}: </span>}
                {celda}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function PrivacyView({ setCurrentPage }: PrivacyViewProps) {
  return (
    <div className="pt-24 font-sans bg-bg-warm min-h-screen">
      <section className="py-12 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <button
              onClick={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
            >
              Volver al inicio
            </button>
          </div>

          <article className="bg-white rounded-3xl border border-stone-200/70 p-8 sm:p-12 shadow-xs space-y-8 text-stone-700">
            <header className="border-b border-stone-200 pb-6 space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight">
                Política de privacidad
              </h1>
              <p className="text-xs text-stone-500">
                Versión 2.0, publicada el 28 de diciembre de 2026
              </p>
            </header>

            <div className="space-y-6 text-sm leading-relaxed">
              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  1. Responsable
                </h2>
                <p>
                  KEM NUTRITION SpA, RUT 78.447.702-9, con domicilio en La Serena, Chile, es responsable de los datos personales que se tratan en su sitio web, en sus consultas y en todos sus programas. Su representante legal es Katherinne Elgueta Mora. Las consultas y solicitudes se reciben en kemnutritioncl@gmail.com.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  2. Qué datos se tratan y de quiénes
                </h2>
                <p>
                  Se tratan datos de pacientes, de madres, padres o representantes de pacientes menores de edad, de participantes de los programas y de visitantes del sitio web.
                </p>
                <Tabla
                  titulo="Datos que se tratan"
                  columnas={['Origen', 'Datos', 'Para qué se usan']}
                  filas={[
                    ['Agenda', 'Nombre, correo y motivo general de consulta', 'Reservar y coordinar la hora'],
                    ['Ficha de ingreso y consultas, online y presenciales', 'Identificación, contacto, salud, alimentación y, según el caso, gestación o crecimiento', 'Entregar la atención nutricional y llevar la ficha clínica'],
                    ['Certificado de Fonasa', 'Datos del certificado', 'Aplicar el valor preferencial'],
                    ['Pagos y boletas', 'Datos de la compra, de la transferencia y de la boleta', 'Cobrar y cumplir obligaciones tributarias'],
                    ['WhatsApp, Instagram y correo', 'Número, usuario o correo y contenido del mensaje', 'Responder y coordinar'],
                    ['Classroom', 'Correo, nombre, foto si se ingresa con Google, programa habilitado, fecha de habilitación y autorizaciones marcadas', 'Dar acceso al programa'],
                    ['Inscripción a programas', 'Antecedentes que el programa pida para inscribirse o para emitir una constancia', 'Comprobar los requisitos y emitir la constancia'],
                    ['Testimonios', 'Iniciales, etapa y comentario', 'Publicarlos en el sitio, solo con autorización'],
                    ['Promociones', 'Correo', 'Enviar novedades'],
                    ['Medición de anuncios', 'Página visitada, uso de los botones de pago, agenda y WhatsApp, dirección IP y navegador', 'Saber si los anuncios funcionan'],
                  ]}
                />
                <p>
                  Los datos los entrega la propia persona o quien la representa. También pueden venir en exámenes o informes que la persona decida compartir. Los datos de la tarjeta los recibe Flow, no KEM Nutrition. Quien compra un programa sin consultas no completa la ficha de ingreso. Si en un programa se comenta el caso de otra persona, debe hacerse sin datos que permitan identificarla.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  3. Por qué se pueden tratar
                </h2>
                <p>
                  El tratamiento de los datos se rige por la Ley 19.628, sobre protección de la vida privada. La atención de salud y la ficha clínica se rigen por la Ley 20.584 y el Decreto 41 del Ministerio de Salud. Los datos se tratan con la autorización expresa y escrita de la persona. La ficha clínica y las boletas se mantienen, además, porque la ley obliga a llevarlas. Las promociones y la medición de anuncios son voluntarias, y no aceptarlas no afecta la atención ni el acceso a los programas.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  4. Datos de salud y ficha clínica
                </h2>
                <p>
                  Los datos de salud son sensibles. Se usan para la atención nutricional de la persona y no para publicidad. Un testimonio se publica solo si la persona lo autoriza. KEM Nutrition lleva su propia ficha clínica, tanto en la atención online como en la presencial en Centro Nuup.
                </p>
                <p>
                  La persona puede pedir copia de su ficha. También puede autorizar a otra persona a retirarla mediante un poder notarial simple.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  5. Niños, niñas y adolescentes
                </h2>
                <p>
                  Para atender a una persona menor de 16 años, la autorización sobre sus datos la entrega su madre, su padre, su representante legal o quien tenga su cuidado personal. Entre los 16 y los 17 años se pide la autorización de la propia persona y también la de una de esas personas adultas. A niños, niñas y adolescentes se les explica la atención de acuerdo con su edad.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  6. Quiénes reciben datos
                </h2>
                <p>
                  KEM Nutrition no vende datos personales. Para funcionar usa estos servicios:
                </p>
                <Tabla
                  titulo="Servicios que reciben datos"
                  columnas={['Servicio', 'Para qué', 'Qué datos recibe']}
                  filas={[
                    ['Google', 'Correo, formularios, videollamadas, acceso al Classroom, y tipografías e imágenes del sitio', 'Contacto, ficha de ingreso, cuenta de acceso y datos técnicos de la visita'],
                    ['Netlify', 'Alojamiento del sitio y del Classroom', 'Datos técnicos de la visita'],
                    ['Calendly', 'Agenda', 'Nombre, correo y motivo general'],
                    ['Flow', 'Pagos', 'Datos de la compra y de la tarjeta'],
                    ['Global66', 'Transferencias', 'Nombre, RUT y monto de la transferencia'],
                    ['Servicio de Impuestos Internos', 'Boletas', 'Datos de la boleta'],
                    ['WhatsApp e Instagram', 'Mensajes', 'Número o usuario y contenido del mensaje'],
                    ['YouTube', 'Videos de los programas', 'Datos técnicos de reproducción'],
                    ['Meta', 'Medición de anuncios, solo si se acepta', 'Datos indicados en el punto 9'],
                  ]}
                />
                <p>
                  Google, YouTube, Netlify, Calendly, WhatsApp, Instagram y Meta pueden guardar o procesar datos fuera de Chile, principalmente en Estados Unidos, según sus propios términos de tratamiento de datos. La base de datos del Classroom, que pertenece a Google, está en Alemania.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  7. Cuánto tiempo se guardan
                </h2>
                <Tabla
                  titulo="Plazos de conservación"
                  columnas={['Datos', 'Plazo']}
                  filas={[
                    ['Ficha clínica', 'Al menos 15 años desde el último registro'],
                    ['Boletas electrónicas', 'Seis años'],
                    ['Reservas sin atención', 'Tres meses'],
                    ['Mensajes de coordinación', 'Seis meses. Lo que sea importante para la atención pasa a la ficha clínica'],
                    ['Certificado de Fonasa', 'Hasta aplicar el valor preferencial'],
                    ['Cuenta del Classroom', 'Mientras dure el acceso y 90 días más'],
                    ['Antecedentes de inscripción', 'Hasta comprobar los requisitos. El registro de las constancias, cinco años'],
                    ['Testimonios', 'Hasta que la persona pida retirarlos'],
                    ['Correo para promociones', 'Hasta que la persona pida no recibirlas'],
                    ['Registro de autorizaciones', 'Las de pacientes, junto con la ficha clínica. Las demás, mientras se usen los datos y cinco años más'],
                  ]}
                />
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  8. Seguridad
                </h2>
                <p>
                  Las fichas clínicas se llevan en papel y se guardan en un lugar seguro. El acceso a los datos digitales requiere una cuenta con contraseña y verificación en dos pasos. La única persona que accede a la ficha clínica es la nutricionista tratante. Ningún sistema es infalible. Si alguien detecta un problema de seguridad, puede avisar a kemnutritioncl@gmail.com.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  9. Medición de anuncios y datos en el dispositivo
                </h2>
                <p>
                  El sitio usa el píxel de Meta solo si la persona elige «Aceptar». En ese caso, Meta recibe la visita, el uso de los botones de pago, agenda y WhatsApp, y datos técnicos como la dirección IP y el navegador. KEM Nutrition no le envía el nombre, el correo ni la ficha de la persona. Meta puede relacionar la visita con una cuenta de Facebook o Instagram. La elección se puede cambiar aquí:
                </p>
                <p>
                  <button
                    type="button"
                    id="cambiar-eleccion"
                    onClick={() => window.dispatchEvent(new Event(ABRIR_AVISO))}
                    className="underline underline-offset-2 cursor-pointer"
                  >
                    Cambiar mi elección
                  </button>
                </p>
                <p>
                  El Classroom no usa el píxel. Las planillas de las guías se imprimen y se llenan a mano, por lo que KEM Nutrition no recibe ni guarda lo que la persona anota en ellas. El navegador solo recuerda la sesión, el nombre, el correo y el avance en los contenidos, y ese avance no se envía a KEM Nutrition. El cuestionario de KEM Mom de la web funciona en el dispositivo y no guarda las respuestas.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  10. Derechos de las personas
                </h2>
                <p>
                  Cada persona puede pedir, sin costo:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Saber qué datos suyos se tratan, de dónde vienen y quién los recibe.</li>
                  <li>Corregir los que estén errados o incompletos.</li>
                  <li>Eliminarlos o bloquearlos, salvo los que la ley obliga a conservar.</li>
                  <li>Dejar de recibir promociones.</li>
                  <li>Recibir copia de su ficha clínica.</li>
                  <li>Retirar por escrito una autorización. El retiro no afecta lo realizado antes.</li>
                </ul>
                <p>
                  La solicitud se envía a kemnutritioncl@gmail.com. KEM Nutrition responde dentro de 2 días hábiles. Si no lo hace o rechaza la solicitud, la persona puede acudir al juez civil, según el artículo 16 de la Ley 19.628.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  11. Cambios
                </h2>
                <p>
                  Los cambios se publican en esta página con su fecha y número de versión. Si se quiere usar los datos para algo nuevo, se pide antes una nueva autorización.
                </p>
              </section>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
