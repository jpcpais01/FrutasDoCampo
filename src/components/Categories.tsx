"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Category {
  title: string;
  description: string;
  image: string;
  tag: string;
}

export default function Categories() {
  const categories: Category[] = [
    {
      title: "Fruta da Época",
      description: "Colhida no pomar local no ponto ideal de maturação e doçura natural.",
      image: "/images/cat_frutas.png",
      tag: "Doce & Fresca",
    },
    {
      title: "Legumes Frescos",
      description: "Hortaliças, raízes e folhas verdes tenras, limpas e cheias de nutrientes.",
      image: "/images/cat_legumes.png",
      tag: "100% Orgânico",
    },
    {
      title: "Cabazes Prontos",
      description: "Combinações balanceadas ajustadas semanalmente com o melhor da estação.",
      image: "/images/cat_cabazes.png",
      tag: "Mais Prático",
    },
    {
      title: "Ervas Aromáticas",
      description: "Salsa, coentros, alecrim e hortelã frescos para dar alma às suas receitas.",
      image: "/images/cat_ervas.png",
      tag: "Frescura Intensa",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };


  return (
    <section id="produtos" className="py-20 md:py-28 bg-stone-50 border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="font-sans text-xs font-bold text-brand-terracotta-600 uppercase tracking-widest">
            A Nossa Seleção
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green-950 mt-3 mb-6">
            Categorias em Destaque
          </h2>
          <p className="font-sans text-stone-600 text-base sm:text-lg">
            Escolha o melhor da terra para a sua cozinha. Selecionamos cada unidade manualmente para garantir a máxima qualidade.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {categories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group cursor-pointer flex flex-col bg-stone-100/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-stone-200/40 transition-all duration-300"
            >
              {/* Image Box */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Floating Tag */}
                <span className="absolute top-4 left-4 bg-stone-50/90 backdrop-blur-xs text-brand-green-900 font-sans text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                  {category.tag}
                </span>
              </div>

              {/* Text Area */}
              <div className="p-6 flex flex-col flex-grow justify-between bg-stone-50">
                <div>
                  <h3 className="font-serif text-xl font-bold text-brand-green-950 mb-2 group-hover:text-brand-green-700 transition-colors flex items-center justify-between">
                    <span>{category.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-stone-400 group-hover:text-brand-green-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </h3>
                  <p className="font-sans text-stone-500 text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
