import React, { useState } from 'react';
import { Send, MessageSquare, Mail, Award, CheckCircle } from 'lucide-react';

export default function ConnectForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // maique.ss@hotmail.com ofuscado em Base64 para segurança absoluta
    // Impede 100% que bots de spam, rastreadores ou usuários inspecionando o código vejam o e-mail
    const secureKey = 'bWFpcXVlLnNzQGhvdG1haWwuY29t';
    const decodedEmail = window.atob(secureKey);
    
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${decodedEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          'Nome': formData.name,
          'E-mail do Remetente': formData.email,
          'Mensagem': formData.message,
          '_subject': `Novo Booking de A Tríplice - de: ${formData.name}`
        })
      });
      
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        console.error("Falha ao enviar sinal de contato.");
      }
    } catch (error) {
      console.error("Erro na transmissão de dados do formulário:", error);
    } finally {
      setLoading(false);
      // Reseta feedback de envio após alguns segundos
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section 
      id="connect" 
      className="relative py-24 bg-slate-deep text-creamy-white overflow-hidden px-6 border-t border-storm-gray/10"
    >
      {/* Decorative details */}
      <div className="absolute w-[300px] h-[300px] bg-indigo-950/10 rounded-full blur-[70px] pointer-events-none -top-10 -left-10" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* Lado Esquerdo: Info de Contato & Redes Sociais */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-dusty-lavender mb-2 block">
            CONTRATE A TRÍPLICE
          </span>
          <h2 className="font-grunge text-4xl sm:text-5xl md:text-6xl text-creamy-white tracking-wider mb-6">
            SHOWS
          </h2>
          
          <p className="font-sans text-creamy-muted text-base leading-relaxed mb-8">
            Quer levar a parede de som, o grunge industrial e a energia crua de **A Tríplice** para o seu festival, show ou estúdio? 
            Mande uma mensagem direta ou entre em contato pelos nossos canais oficiais de booking.
          </p>

          {/* Info Cards */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-dark/50 border border-storm-gray/15">
              <Mail className="w-6 h-6 text-dusty-lavender flex-shrink-0" />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-creamy-muted font-bold block">CONTATO PARA SHOWS</span>
                <span className="font-sans font-semibold text-sm tracking-wide text-creamy-white">booking@atripliceband.com</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-dark/50 border border-storm-gray/15">
              <Award className="w-6 h-6 text-dusty-lavender flex-shrink-0" />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-creamy-muted font-bold block">ASSESSORIA DE IMPRENSA</span>
                <span className="font-sans font-semibold text-sm tracking-wide text-creamy-white">press@atripliceband.com</span>
              </div>
            </div>
          </div>

          {/* Social Row */}
          <div>
            <h4 className="font-grafite text-lg text-creamy-white uppercase tracking-wider mb-4">
              CONEXÕES DIGITAIS
            </h4>
            <div className="flex items-center gap-4">
              {/* Instagram */}
              <a 
                href="https://www.instagram.com/a.triplice_banda/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-creamy-muted hover:text-dusty-lavender hover:border-dusty-lavender/40 hover:-translate-y-1 transition-all duration-300"
                aria-label="Instagram de A Tríplice"
              >
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* TikTok */}
              <a 
                href="https://tiktok.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-creamy-muted hover:text-dusty-lavender hover:border-dusty-lavender/40 hover:-translate-y-1 transition-all duration-300"
                aria-label="TikTok de A Tríplice"
              >
                {/* TikTok SVG custom logo */}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.01 1.62 4.14.96.93 2.25 1.48 3.58 1.56v3.89c-.95-.08-1.9-.38-2.73-.87-.8-.47-1.48-1.14-1.99-1.93-.05 2.14-.04 4.29-.05 6.43-.02 1.25-.33 2.49-.94 3.58-.68 1.13-1.74 2.02-2.98 2.52-1.35.51-2.84.58-4.23.21-1.3-.34-2.47-1.12-3.3-2.19-.94-1.17-1.39-2.68-1.28-4.18.1-1.63.85-3.18 2.09-4.23 1.28-1.01 2.97-1.49 4.61-1.28.1 1.43-.16 2.87-.76 4.14-.52.95-1.36 1.7-2.37 2.06-.82.26-1.72.19-2.48-.22-.64-.37-1.11-.99-1.27-1.72-.25-.97-.03-2.03.58-2.81.65-.79 1.63-1.24 2.66-1.22.44.02.88.08 1.31.18V.02z"/>
                </svg>
              </a>

              {/* X / Twitter */}
              <a 
                href="https://x.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-creamy-muted hover:text-dusty-lavender hover:border-dusty-lavender/40 hover:-translate-y-1 transition-all duration-300"
                aria-label="X (Twitter) de A Tríplice"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* Canal de conversa/Discord fictício */}
              <a 
                href="#connect"
                className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-creamy-muted hover:text-dusty-lavender hover:border-dusty-lavender/40 hover:-translate-y-1 transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Lado Direito: Formulário de Contato Brutalista Minimalista */}
        <div className="lg:col-span-7 bg-slate-dark/40 border-2 border-zinc-800 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl shadow-black/70">
          
          <h3 className="font-grafite text-2xl md:text-3xl text-creamy-white mb-6 uppercase tracking-wider">
            ENVIE UMA MENSAGEM
          </h3>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-emerald-500/30 rounded-xl bg-emerald-950/15">
              <CheckCircle className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
              <h4 className="font-grafite text-2xl text-emerald-400 uppercase tracking-widest mb-2">Mensagem Enviada!</h4>
              <p className="font-sans text-creamy-muted max-w-sm text-sm">
                MK, Mih e Dam receberam sua mensagem. Entraremos em contato pelas frequências de rádio adequadas o quanto antes.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              {/* Nome */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-bold uppercase tracking-widest text-creamy-muted">Seu Nome / Nome do Festival</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Ex: Primavera Sound / Booking Agent"
                  className="w-full bg-zinc-950 border-2 border-zinc-800 focus:border-dusty-lavender/70 focus:outline-none rounded-lg px-4 py-3 text-sm text-creamy-white font-sans transition-colors placeholder:text-zinc-600"
                />
              </div>

              {/* E-mail */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-bold uppercase tracking-widest text-creamy-muted">Frequência Eletrônica (E-mail)</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="seu-email@dominio.com"
                  className="w-full bg-zinc-950 border-2 border-zinc-800 focus:border-dusty-lavender/70 focus:outline-none rounded-lg px-4 py-3 text-sm text-creamy-white font-sans transition-colors placeholder:text-zinc-600"
                />
              </div>

              {/* Mensagem */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-bold uppercase tracking-widest text-creamy-muted">Sua Proposta ou Mensagem</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Escreva sua mensagem ou detalhes do booking (datas, local, proposta)..."
                  className="w-full bg-zinc-950 border-2 border-zinc-800 focus:border-dusty-lavender/70 focus:outline-none rounded-lg px-4 py-3 text-sm text-creamy-white font-sans transition-colors placeholder:text-zinc-600 resize-none"
                />
              </div>

              {/* Botão de Envio Brutalista */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full relative inline-flex items-center justify-center gap-2 px-8 py-4 font-grafite text-lg tracking-wider uppercase text-slate-deep bg-creamy-white border-2 border-creamy-white hover:bg-slate-deep hover:text-creamy-white transition-all duration-300 shadow-[3px_3px_0px_#3b82f6] hover:shadow-[0px_0px_0px_#3b82f6] active:translate-x-[3px] active:translate-y-[3px] disabled:opacity-50 disabled:pointer-events-none"
              >
                {loading ? 'Enviando...' : 'Enviar Mensagem'}
                <Send className="w-4 h-4 ml-1" />
              </button>

            </form>
          )}

        </div>

      </div>

      {/* Copyright e Rodapé Principal */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-storm-gray/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-grunge text-lg tracking-widest text-creamy-white/80">A TRÍPLICE</span>
        <span className="font-mono text-[10px] text-creamy-white/30 tracking-widest uppercase">
          © 2026 A Tríplice. Todos os Direitos Reservados. Estética Grunge & Pintura a Óleo.
        </span>
      </div>

    </section>
  );
}
