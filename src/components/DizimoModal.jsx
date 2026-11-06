import React, { useState, useEffect } from 'react';
import { Heart, X, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';

export default function DizimoModal({ setActivePage, scrollToSection }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if the user already dismissed the modal in this session
    const hasSeenModal = sessionStorage.getItem('hasSeenDizimoModal');
    if (!hasSeenModal) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500); // Exibe suavemente 1.5s após entrar na página
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('hasSeenDizimoModal', 'true');
  };

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent('Olá! Gostaria de mais informações sobre como me cadastrar e ser dizimista na Paróquia Nossa Senhora da Guia.');
    window.open(`https://wa.me/5521985780538?text=${message}`, '_blank');
    handleClose();
  };

  const handleGoToContact = () => {
    handleClose();
    if (setActivePage) {
      setActivePage('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-gradient-to-b from-mariana-blue to-mariana-navy border border-liturgical-gold/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-white overflow-hidden transform transition-all animate-scale-up"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dizimo-modal-title"
      >
        {/* Glow decorativo de fundo */}
        <div className="absolute -top-16 -right-16 w-44 h-44 bg-liturgical-gold/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-44 h-44 bg-liturgical-red/20 rounded-full blur-3xl pointer-events-none" />

        {/* Botão Fechar */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
          aria-label="Fechar aviso"
        >
          <X size={20} />
        </button>

        {/* Ícone e Cabeçalho */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-liturgical-gold/25 to-liturgical-gold/5 border border-liturgical-gold/40 flex items-center justify-center text-liturgical-gold mb-4 shadow-lg shadow-liturgical-gold/10">
            <Heart size={32} className="animate-pulse" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-liturgical-gold mb-1 flex items-center gap-1.5">
            <Sparkles size={13} />
            Pastoral do Dízimo
          </span>

          <h3 id="dizimo-modal-title" className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3">
            Seja um Dizimista!
          </h3>

          <p className="text-sm text-gray-300 leading-relaxed max-w-md mb-6">
            O dízimo é um ato de amor, gratidão e corresponsabilidade com a Casa de Deus. Sua partilha sustenta a evangelização, as ações de caridade e a manutenção das nossas capelas e comunidades em Praia de Mauá.
          </p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6 w-full text-center">
            <p className="text-xs italic text-liturgical-gold-light">
              "Cada um dê conforme determinou em seu coração, não com pesar ou por obrigação, pois Deus ama quem dá com alegria."
            </p>
            <span className="block text-[11px] text-gray-400 mt-1 font-semibold">— 2 Coríntios 9,7</span>
          </div>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              onClick={handleWhatsAppContact}
              className="flex-1 bg-liturgical-gold hover:bg-liturgical-gold-dark text-mariana-navy font-bold py-3.5 px-5 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle size={18} />
              <span>Quero Ser Dizimista</span>
            </button>

            <button
              onClick={handleGoToContact}
              className="flex-1 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold py-3.5 px-5 rounded-xl transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Falar com a Secretaria</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <button
            onClick={handleClose}
            className="mt-4 text-xs text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
          >
            Lembrar mais tarde
          </button>
        </div>
      </div>
    </div>
  );
}
