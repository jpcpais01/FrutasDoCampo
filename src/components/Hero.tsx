"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-32 bg-stone-50">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/2 bg-brand-green-50/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/4 h-1/3 bg-brand-terracotta-50/50 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center lg:justify-start space-x-2 text-brand-green-700 font-sans text-sm font-semibold tracking-wider uppercase"
            >
              <Leaf className="h-4 w-4" />
              <span>100% Biológico & Local</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-green-950 leading-[1.1]"
            >
              O frescor do campo, <br />
              <span className="text-brand-terracotta-650 italic font-medium">colhido hoje</span> <br />
              para a sua mesa.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Trazemos a alma da agricultura tradicional portuguesa diretamente para a sua casa. Legumes e frutas da época, cultivados com respeito pela terra e selecionados no ponto ideal de maturação.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <button
                onClick={() => {
                  const element = document.getElementById("produtos");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-brand-green-800 hover:bg-brand-green-700 text-stone-50 font-sans font-medium py-3.5 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 group"
              >
                <span>Ver Cabazes</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={() => {
                  const element = document.getElementById("compromisso");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-transparent hover:bg-stone-100 text-brand-green-900 border border-stone-300 font-sans font-medium py-3.5 px-8 rounded-full transition-all duration-300"
              >
                <span>Saber Mais</span>
              </button>
            </motion.div>

            {/* Micro stats banner */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-8 border-t border-stone-200/80 grid grid-cols-3 gap-4 text-center lg:text-left"
            >
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-brand-green-900">24h</span>
                <span className="text-xs sm:text-sm text-stone-500 font-medium font-sans">Da Colheita à Entrega</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-brand-green-900">+15</span>
                <span className="text-xs sm:text-sm text-stone-500 font-medium font-sans">Produtores Locais</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-brand-green-900">100%</span>
                <span className="text-xs sm:text-sm text-stone-500 font-medium font-sans">Sem Plástico</span>
              </div>
            </motion.div>
          </div>

          {/* Asymmetrical Image Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-[500px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-stone-100/50">
              <Image
                src="/images/hero_fruits_veg.png"
                alt="Frutas e legumes frescos do campo"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              {/* Floating aesthetic tag */}
              <div className="absolute bottom-6 left-6 right-6 bg-stone-50/90 backdrop-blur-sm p-4 rounded-2xl border border-stone-200/50 shadow-lg flex items-center space-x-3">
                <div className="bg-brand-ochre-100 p-2.5 rounded-xl text-brand-ochre-700">
                  <Leaf className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans">Colheita do Dia</span>
                  <span className="block text-sm font-bold text-brand-green-950 font-sans">Frutas e Legumes da Época</span>
                </div>
              </div>
            </div>
            
            {/* Visual background accents */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-ochre-200/30 rounded-full blur-xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-green-200/40 rounded-full blur-xl -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
