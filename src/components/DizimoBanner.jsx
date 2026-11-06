import React, { useState, useEffect } from 'react';
import { Heart, X, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';

export default function DizimoBanner({ setActivePage }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Verifica se o usuário já fechou a seção nesta sessão
    const isDismissed = sessionStorage.getItem('dizimo_banner_dismissed');
    if (isDismissed === 'true') {
      setIsVisible(false);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('dizimo_banner_dismissed', 'true');
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Olá! Gostaria de informações sobre como me cadastrar e ser dizimista na Paróquia Nossa Senhora da Guia.');
    window.open(`https://wa.me/5521985780538?text=${text}`, '_blank');
  };

  const handleContact = () => {
    if (setActivePage) {
      setActivePage('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <section className="relative z-20 w-full bg-gradient-to-r from-mariana-blue via-mariana-navy to-mariana-blue border-b border-liturgical-gold/30 shadow-lg text-white">
      {/* Detalhe de iluminação sutil */}
      <div className="absolute inset-0 bg-radial-gradient from-liturgical-gold/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Mensagem e Ícone */}
          <div className="flex items-start sm:items-center space-x-3.5 flex-1 pr-6 sm:pr-0">
            <div className="w-10 h-10 rounded-xl bg-liturgical-gold/15 border border-liturgical-gold/30 flex items-center justify-center text-liturgical-gold shrink-0 mt-0.5 sm:mt-0 shadow-sm">
              <Heart size={20} className="animate-pulse" />
            </div>

            <div className="text-left">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-liturgical-gold/20 text-liturgical-gold px-2 py-0.5 rounded-full border border-liturgical-gold/30 flex items-center gap-1">
                  <Sparkles size={11} /> Pastoral do Dízimo
                </span>
                <span className="text-xs font-serif font-bold text-white hidden sm:inline">
                  • Seja um Dizimista!
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-200 leading-snug">
                Sua generosidade sustenta nossa paróquia, a manutenção das capelas e as ações sociais em Praia de Mauá.
              </p>
            </div>
          </div>

          {/* Botões de Ação + Botão de Fechar */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end shrink-0">
            <button
              onClick={handleWhatsApp}
              className="flex-1 sm:flex-none bg-liturgical-gold hover:bg-liturgical-gold-dark text-mariana-navy font-bold text-xs px-4 py-2 rounded-xl shadow-md transition-all hover:scale-105 active:scale-95 flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <MessageCircle size={15} />
              <span>Quero Ser Dizimista</span>
            </button>

            <button
              onClick={handleContact}
              className="flex-1 sm:flex-none bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs px-3.5 py-2 rounded-xl transition-all flex items-center justify-center space-x-1 cursor-pointer"
            >
              <span>Saiba mais</span>
              <ArrowRight size={13} />
            </button>

            <button
              onClick={handleDismiss}
              className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer shrink-0 ml-1"
              title="Fechar aviso"
              aria-label="Fechar aviso"
            >
              <X size={18} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
