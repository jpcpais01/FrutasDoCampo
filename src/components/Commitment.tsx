"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, ShieldCheck, Heart } from "lucide-react";

export default function Commitment() {
  const pillars = [
    {
      icon: MapPin,
      title: "Origem 100% Local",
      description:
        "Trabalhamos em parceria direta com pequenos produtores da Região Oeste, Ribatejo e Alentejo. Apoiar a comunidade local significa garantir alimentos frescos que viajam poucos quilómetros do campo até ao seu prato.",
      badge: "Apoio ao Produtor",
    },
    {
      icon: ShieldCheck,
      title: "Compromisso Sustentável",
      description:
        "Dizemos não ao plástico descartável. Todos os nossos cabazes são entregues em caixas de cartão reciclado e sacos biodegradáveis. Planeamos rotas inteligentes de distribuição para reduzir a pegada ecológica.",
      badge: "Zero Desperdício",
    },
    {
      icon: Heart,
      title: "Sabor Autêntico e Real",
      description:
        "Respeitamos o ciclo da natureza. O nosso compromisso é colher apenas frutas e legumes da época no seu ponto ótimo de maturação na planta. O resultado é o sabor, o aroma e a textura autêntica de antigamente.",
      badge: "Maturação Natural",
    },
  ];

  return (
    <section id="compromisso" className="py-20 md:py-28 bg-stone-100/50 border-t border-b border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Layout Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 md:mb-24">
          <div className="lg:col-span-5">
            <span className="font-sans text-xs font-bold text-brand-terracotta-600 uppercase tracking-widest block mb-3">
              O Nosso Manifesto
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green-950 leading-tight">
              Uma ponte direta entre a terra e a sua cozinha.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <p className="font-sans text-stone-600 text-base sm:text-lg leading-relaxed">
              Acreditamos que comer bem é um ato de respeito pela saúde e pela natureza. Por isso, a nossa missão vai além da entrega: preservamos a agricultura tradicional portuguesa e promovemos hábitos alimentares conscientes, frescos e repletos de sabor.
            </p>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col space-y-5"
              >
                {/* Icon Badge */}
                <div className="flex items-center space-x-3">
                  <div className="bg-brand-green-150 text-brand-green-800 p-3 rounded-2xl flex items-center justify-center shadow-inner">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-sans text-xs font-semibold text-brand-terracotta-600 bg-brand-terracotta-50 px-3 py-1 rounded-full">
                    {pillar.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-bold text-brand-green-950">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-stone-500 text-sm sm:text-base leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
