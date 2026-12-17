/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageId } from '../types';
import { SHOW_KEM_PRO, WHATSAPP_NUMBER, WHATSAPP_MENSAJE } from '../config';
import { Heart, Sparkles, Instagram, Linkedin, Mail, ShieldAlert, Share2, Check, BookOpen, MessageCircle } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
  onScrollToTeacher: () => void;
}

export default function Footer({ setCurrentPage, onScrollToTeacher }: FooterProps) {
  const [logoError, setLogoError] = useState(false);
  const [copied, setCopied] = useState(false);
  const logoUrl = "https://lh3.googleusercontent.com/d/1p0asa7stCkGKjn1gVpgUglAdt6qzDYG0";

  const handleNavClick = (pageId: PageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareLink = () => {
    const shareUrl = "https://kemnutritionacademy.com/";
    const shareTitle = "KEM Nutrition Academy | Maternidad y nutrición clínica";
    const shareMessage = SHOW_KEM_PRO
      ? `KEM Nutrition Academy - Nutrición en maternidad y formación profesional
Dirigida por Katherinne Elgueta Mora (Nutricionista clínica, magíster INTA U. de Chile)

KEM Mom: Nutrición para preconcepción, embarazo y lactancia sin mitos
KEM Pro: Formación clínica avanzada y prescripción para profesionales
Guía gratuita: Suplementos en los primeros 1.000 días

Visítanos en: https://kemnutritionacademy.com/`
      : `KEM Nutrition Academy - Nutrición en maternidad y consulta clínica
Dirigida por Katherinne Elgueta Mora (Nutricionista clínica, magíster INTA U. de Chile)

KEM Mom: Nutrición para preconcepción, embarazo y lactancia sin mitos
Guía gratuita: Suplementos en los primeros 1.000 días

Visítanos en: https://kemnutritionacademy.com/`;

    if (navigator.share) {
      navigator.share({
        title: shareTitle,
        text: shareMessage,
        url: shareUrl,
      }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareMessage).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }).catch(() => {});
    }
  };

  return (
    <footer className="bg-[#2D3142] text-stone-300 pt-16 pb-12 border-t border-stone-800" id="footer-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleNavClick('home')}>
              {!logoError ? (
                <img 
                  src={logoUrl} 
                  alt="KEM Nutrition Academy" 
                  className="h-24 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#2D3142] font-serif font-bold text-lg bg-gradient-to-tr from-naranja via-[#6FA987] to-[#8C6CE6]">
                    K
                  </div>
                  <div>
                    <span className="font-serif font-semibold text-xl text-white block leading-none">
                      KEM Nutrition
                    </span>
                    <span className="text-[10px] font-mono tracking-widest text-[#6FA987] uppercase font-bold block mt-0.5">
                      Academy
                    </span>
                  </div>
                </div>
              )}
            </div>
            
            <p className="text-sm text-stone-400 max-w-sm font-sans leading-relaxed">
              Nutrición clínica materna basada en evidencia. Acompañamiento cercano para gestantes, mamás y sus familias.
            </p>

            {/* Social Link & Share */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com/kemnutrition" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-stone-300 hover:text-naranja hover:bg-stone-700 transition-colors"
                id="footer-ig-link"
                title="Síguenos en Instagram @kemnutrition"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/katherinne-elgueta-mora-b48631260/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-stone-300 hover:text-[#0A66C2] hover:bg-stone-700 transition-colors"
                id="footer-linkedin-link"
                title="Conéctate en LinkedIn con Katherinne Elgueta Mora"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <button
                onClick={handleShareLink}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white text-xs font-medium transition-all cursor-pointer"
                id="footer-share-link"
                title="Compartir enlace https://kemnutritionacademy.com/"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-verde" />
                    <span className="text-verde font-semibold">¡Enlace copiado!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-[#6FA987]" />
                    <span>Compartir web</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Programs Shortcuts */}
          <div className="space-y-4">
            <h4 className="font-serif text-white font-medium text-base tracking-wide">Programas</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => handleNavClick('kem-mom')}
                  className="flex items-center gap-1.5 hover:text-naranja transition-colors cursor-pointer text-stone-400 text-left"
                  id="footer-shortcut-mom"
                >
                  <Heart className="w-3.5 h-3.5 text-naranja fill-naranja/10" />
                  KEM Mom (para gestantes y familias)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('kem-pediatric')}
                  className="flex items-center gap-1.5 hover:text-[#5DA88C] transition-colors cursor-pointer text-stone-400 text-left"
                  id="footer-shortcut-pediatric"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#5DA88C]" />
                  KEM Pediatric
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('kem-pro')}
                  className="flex items-center gap-1.5 hover:text-[#8C6CE6] transition-colors cursor-pointer text-stone-400 text-left"
                  id="footer-shortcut-pro"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#8C6CE6]" />
                  {SHOW_KEM_PRO ? 'KEM Pro (próximamente)' : 'Próximamente'}
                </button>
              </li>
              <li>
                <button 
                  onClick={onScrollToTeacher}
                  className="hover:text-white transition-colors cursor-pointer text-stone-400 text-left"
                >
                  Sobre Katherinne
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    handleNavClick('home');
                    setTimeout(() => {
                      document.getElementById('guia-1000-dias')?.scrollIntoView({ behavior: 'smooth' });
                    }, 150);
                  }}
                  className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer text-stone-400 text-left"
                  id="footer-shortcut-guia"
                >
                  <BookOpen className="w-3.5 h-3.5 text-naranja" />
                  Guía suplementos 1.000 días (gratis)
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-white font-medium text-base tracking-wide">Contacto</h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#6FA987]" />
                <a href="mailto:kemnutritioncl@gmail.com" className="hover:underline hover:text-white transition-colors">
                  kemnutritioncl@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#6FA987]" />
                <a href="https://instagram.com/kemnutrition" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-white transition-colors">
                  @kemnutrition
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-[#6FA987]" />
                <a href="https://www.linkedin.com/in/katherinne-elgueta-mora-b48631260/" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
              {WHATSAPP_NUMBER.trim().length > 0 && (
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[#6FA987]" />
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER.trim()}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline hover:text-white transition-colors"
                    id="footer-whatsapp-link"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>

        </div>

        {/* Content Warning Notice */}
        <div className="border-t border-stone-800 pt-8 pb-4">
          <div className="bg-stone-800/50 rounded-xl p-4 flex gap-3 text-xs text-stone-400/95 leading-relaxed">
            <ShieldAlert className="w-5 h-5 text-naranja shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[#F2994A] block mb-1 uppercase tracking-wider text-[10px]">
                Aviso importante de responsabilidad médica
              </span>
              El contenido informativo de {SHOW_KEM_PRO ? 'KEM Mom y KEM Pro' : 'KEM Mom'} (videos, guías, checklists y recetarios) es informativo y general. No reemplaza la consulta clínica individualizada ni los controles ginecológicos, obstétricos, de matronería o pediátricos. Las indicaciones personalizadas se entregan solo en las consultas clínicas individuales con Katherinne Elgueta Mora, nutricionista. Ante cualquier síntoma o urgencia, acude a tu centro de salud.
            </div>
          </div>
        </div>

        {/* Bottom Credits block */}
        <div className="mt-8 border-t border-stone-800/40 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
            <span>&copy; {new Date().getFullYear()} KEM Nutrition Academy. Todos los derechos reservados.</span>
            <span aria-hidden="true">|</span>
            <a
              href="#terminos"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('terminos');
              }}
              className="hover:text-stone-300 underline underline-offset-2 transition-colors cursor-pointer"
              id="footer-legal-terms"
            >
              Términos y condiciones
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="#privacidad"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('privacidad');
              }}
              className="hover:text-stone-300 underline underline-offset-2 transition-colors cursor-pointer"
              id="footer-legal-privacy"
            >
              Política de privacidad
            </a>
          </div>
          <div className="flex gap-4">
            <span className="cursor-default">Chile</span>
            <span aria-hidden="true">|</span>
            <span className="cursor-default">Evidencia y confianza</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
