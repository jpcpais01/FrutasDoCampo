"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000); // reset state after 5 seconds
    }
  };

  return (
    <footer id="contactos" className="bg-brand-green-950 text-stone-300 font-sans border-t border-brand-green-900">
      
      {/* Top Banner: Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-brand-green-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2">
            <h3 className="font-serif text-2xl font-bold text-stone-50">
              Receba as Novidades da Época
            </h3>
            <p className="text-stone-400 text-sm max-w-md">
              Subscreva a nossa newsletter para saber quais são as colheitas da semana e receber receitas exclusivas.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="relative max-w-md lg:ml-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Introduza o seu e-mail"
                className="w-full bg-brand-green-900/60 border border-brand-green-800 rounded-full py-3.5 pl-5 pr-12 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-brand-ochre-500 focus:border-transparent transition-all"
              />
              
              <button
                type="submit"
                className="absolute right-2 top-2 bg-brand-ochre-500 hover:bg-brand-ochre-400 text-brand-green-950 p-2 rounded-full transition-colors focus:outline-none"
                aria-label="Subscrever Newsletter"
              >
                {subscribed ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
              </button>
            </form>
            
            <AnimatePresence>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-brand-ochre-400 mt-2 font-medium lg:text-right"
                >
                  ✓ Subscrição confirmada! Bem-vindo à nossa comunidade.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Logo & Description */}
          <div className="lg:col-span-4 space-y-4">
            <span className="font-serif text-2xl font-bold tracking-wide text-stone-50">
              Frutas do Campo
            </span>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Trazemos o melhor da agricultura biológica e tradicional diretamente para a sua mesa, respeitando os ciclos da natureza e valorizando os produtores locais portugueses.
            </p>
          </div>

          {/* Opening Hours & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-stone-50">Horário & Contacto</h4>
            <ul className="space-y-3 text-sm text-stone-450">
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-brand-ochre-550" />
                <span>+351 912 345 678</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-brand-ochre-550" />
                <span>geral@frutasdocampo.pt</span>
              </li>
              <li className="pt-2">
                <span className="block font-semibold text-stone-200">Apoio ao Cliente:</span>
                <span className="block text-xs mt-1">Segunda a Sexta: 09:00 - 18:00</span>
                <span className="block text-xs">Sábado: 09:00 - 13:00</span>
              </li>
            </ul>
          </div>

          {/* Delivery Zones */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-stone-50">Zonas de Entrega</h4>
            <ul className="space-y-2 text-sm text-stone-450">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-brand-ochre-550 mt-0.5" />
                <span>Lisboa Concelho</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-brand-ochre-550 mt-0.5" />
                <span>Sintra & Cascais (Terças e Quintas)</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-brand-ochre-550 mt-0.5" />
                <span>Oeiras & Loures (Quartas e Sábados)</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-bold text-stone-50">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-stone-50 text-stone-400 transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-stone-50 text-stone-400 transition-colors">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#compromisso" className="hover:text-stone-50 text-stone-400 transition-colors">
                  Compromisso
                </a>
              </li>
              <li>
                <a href="#contactos" className="hover:text-stone-50 text-stone-400 transition-colors">
                  Contactos
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & Footer Text */}
      <div className="bg-brand-green-950/40 border-t border-brand-green-900/50 py-6 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
          <p>© {new Date().getFullYear()} Frutas do Campo. Todos os direitos reservados.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-stone-400 transition-colors">Política de Privacidade</a>
            <span>•</span>
            <a href="#" className="hover:text-stone-400 transition-colors">Termos & Condições</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
