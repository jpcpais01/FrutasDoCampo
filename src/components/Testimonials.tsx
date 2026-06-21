"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  location: string;
  comment: string;
  rating: number;
  date: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: "Ana Margarida Santos",
      location: "Campo de Ourique, Lisboa",
      comment:
        "O cheiro dos tomates coração de boi quando abri o cabaz fez-me recuar à infância na quinta dos meus avós. A frescura é inacreditável, os legumes duram a semana inteira no frigorífico como se tivessem sido colhidos ontem.",
      rating: 5,
      date: "Há 2 dias",
    },
    {
      name: "João Pedro Fonseca",
      location: "Parque das Nações, Lisboa",
      comment:
        "Excelente iniciativa. Apoiar os produtores nacionais e receber fruta de qualidade superior sem plásticos em casa é fantástico. O cabaz familiar tem a quantidade perfeita para a nossa alimentação semanal.",
      rating: 5,
      date: "Há 1 semana",
    },
    {
      name: "Catarina Vasconcelos",
      location: "Sintra",
      comment:
        "As ervas aromáticas são super frescas e as pêras rocha são doces e sumarentas. O serviço de entregas é pontual e muito simpático. Recomendo vivamente a qualquer pessoa que valorize sabor real.",
      rating: 5,
      date: "Há 3 dias",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-stone-100/30 border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="font-sans text-xs font-bold text-brand-terracotta-600 uppercase tracking-widest">
            A Opinião da Comunidade
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green-950 mt-3 mb-6">
            Quem Já Provou, Recomenda
          </h2>
          <p className="font-sans text-stone-600 text-base sm:text-lg">
            A satisfação dos nossos clientes é o reflexo da dedicação com que os nossos produtores cuidam da terra.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-stone-50 border border-stone-200/60 p-8 rounded-3xl shadow-xs relative flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
            >
              {/* Quote icon watermark */}
              <div className="absolute top-6 right-6 text-brand-green-100/40">
                <Quote className="h-10 w-10 stroke-[3px]" />
              </div>

              {/* Rating stars */}
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-ochre-500 text-brand-ochre-500" />
                ))}
              </div>

              {/* Comment text */}
              <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed italic mb-8 relative z-10">
                &ldquo;{testimonial.comment}&rdquo;
              </p>


              {/* Profile card footer */}
              <div className="border-t border-stone-200/80 pt-5 flex items-center justify-between">
                <div>
                  <span className="block font-serif text-base font-bold text-brand-green-950">
                    {testimonial.name}
                  </span>
                  <span className="block font-sans text-xs text-stone-400 mt-0.5">
                    {testimonial.location}
                  </span>
                </div>
                <span className="font-sans text-[11px] font-medium text-brand-green-700 bg-brand-green-50 px-2 py-1 rounded-md">
                  {testimonial.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
