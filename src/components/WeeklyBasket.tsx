"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Calendar, ShoppingBasket, Sparkles, X } from "lucide-react";

export default function WeeklyBasket() {
  const [basketSize, setBasketSize] = useState<"individual" | "familiar">("familiar");
  const [isReserving, setIsReserving] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", address: "" });
  const [isSuccess, setIsSuccess] = useState(false);

  const basketContents = [
    { name: "Maçã de Alcobaça IGP", quantity: "1.2 kg", type: "Fruta" },
    { name: "Tomate Coração de Boi", quantity: "1.0 kg", type: "Legumes" },
    { name: "Espinafres Biológicos", quantity: "250g", type: "Legumes" },
    { name: "Pêra Rocha do Oeste", quantity: "800g", type: "Fruta" },
    { name: "Cenouras Rústicas com Rama", quantity: "1 molho", type: "Legumes" },
    { name: "Coentros e Salsa Fresca", quantity: "2 molhos", type: "Ervas" },
    { name: "Curgete do Campo", quantity: "2 unid.", type: "Legumes" },
  ];

  const prices = {
    individual: { price: "18,50 €", weight: "Aprox. 3-4 kg", family: "Ideal para 1-2 pessoas" },
    familiar: { price: "29,90 €", weight: "Aprox. 6-7 kg", family: "Ideal para 3-5 pessoas" },
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.address) {
      setIsSuccess(true);
      setFormData({ name: "", email: "", address: "" });
    }
  };

  return (
    <section id="cabaz-semana" className="py-20 md:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold text-brand-terracotta-600 uppercase tracking-widest">
            Edição Limitada
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green-950 mt-3 mb-6">
            O Cabaz desta Semana
          </h2>
          <p className="font-sans text-stone-600 text-base sm:text-lg">
            Todas as semanas selecionamos a combinação perfeita de colheitas da época para uma dieta rica, variada e saborosa.
          </p>
        </div>

        {/* Feature Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Side: Image & Size Selector */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-lg border border-stone-200/50">
              <Image
                src="/images/cat_cabazes.png"
                alt="Cabaz Semanal Frutas do Campo"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              
              {/* Date Tag */}
              <div className="absolute top-4 right-4 bg-brand-green-900/90 backdrop-blur-xs text-stone-50 font-sans text-xs font-medium px-4 py-2 rounded-2xl flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-brand-ochre-350" />
                <span>Colheitas de 21 a 27 de Junho</span>
              </div>
            </div>

            {/* Size Selector Box */}
            <div className="bg-stone-100/60 border border-stone-200/50 p-6 rounded-3xl space-y-6">
              <span className="block font-sans text-xs font-bold text-stone-500 uppercase tracking-wider text-center sm:text-left">
                Selecione o Tamanho do Cabaz
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Individual Option */}
                <button
                  type="button"
                  onClick={() => setBasketSize("individual")}
                  className={`relative p-5 rounded-2xl border text-left transition-all duration-300 ${
                    basketSize === "individual"
                      ? "border-brand-green-800 bg-stone-50 shadow-md ring-1 ring-brand-green-800"
                      : "border-stone-200 bg-transparent hover:bg-stone-50"
                  }`}
                >
                  <span className="block font-serif text-lg font-bold text-brand-green-950">Cabaz Individual</span>
                  <span className="block font-sans text-xs text-stone-500 mt-1">{prices.individual.weight} • {prices.individual.family}</span>
                  <span className="block font-serif text-xl font-bold text-brand-terracotta-600 mt-4">{prices.individual.price}</span>
                </button>

                {/* Familiar Option */}
                <button
                  type="button"
                  onClick={() => setBasketSize("familiar")}
                  className={`relative p-5 rounded-2xl border text-left transition-all duration-300 ${
                    basketSize === "familiar"
                      ? "border-brand-green-800 bg-stone-50 shadow-md ring-1 ring-brand-green-800"
                      : "border-stone-200 bg-transparent hover:bg-stone-50"
                  }`}
                >
                  <span className="block font-serif text-lg font-bold text-brand-green-950">Cabaz Familiar</span>
                  <span className="block font-sans text-xs text-stone-500 mt-1">{prices.familiar.weight} • {prices.familiar.family}</span>
                  <span className="block font-serif text-xl font-bold text-brand-terracotta-600 mt-4">{prices.familiar.price}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: What's Inside & Reservation Button */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-stone-100/40 border border-stone-200/50 p-8 md:p-10 rounded-3xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <h3 className="font-serif text-2xl font-bold text-brand-green-950">Conteúdo do Cabaz</h3>
                <span className="font-sans text-xs font-semibold text-brand-green-800 bg-brand-green-100 px-3 py-1 rounded-full">
                  Fresco da Estação
                </span>
              </div>

              {/* Items List */}
              <ul className="divide-y divide-stone-200/60">
                {basketContents.map((item) => (
                  <li key={item.name} className="py-3 flex items-center justify-between text-sm sm:text-base font-sans">
                    <div className="flex items-center space-x-3">
                      <div className="bg-brand-green-50 p-1.5 rounded-lg text-brand-green-700">
                        <Check className="h-4 w-4" />
                      </div>
                      <span className="font-medium text-stone-850">{item.name}</span>
                    </div>
                    <span className="font-sans text-xs text-stone-500 bg-stone-100 border border-stone-200/60 px-2.5 py-1 rounded-md">
                      {item.quantity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="block text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans">Total Estimado</span>
                  <span className="block font-serif text-3xl font-bold text-brand-green-950">{prices[basketSize].price}</span>
                </div>
                <div className="text-right">
                  <span className="block text-xs font-medium text-stone-500 font-sans">Portes Grátis</span>
                  <span className="block text-xs font-medium text-stone-500 font-sans">Entrega à Terça ou Quinta</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsReserving(true)}
                className="w-full flex items-center justify-center space-x-3 bg-brand-green-800 hover:bg-brand-green-700 text-stone-50 font-sans font-semibold py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <ShoppingBasket className="h-5 w-5" />
                <span>Reservar Cabaz da Semana</span>
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Reservation Dialog Modal */}
      <AnimatePresence>
        {isReserving && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsReserving(false);
                setIsSuccess(false);
              }}
              className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-lg bg-stone-50 rounded-3xl p-8 shadow-2xl border border-stone-200 z-10 overflow-hidden"
            >
              {/* Close button */}
              <button
                onClick={() => {
                  setIsReserving(false);
                  setIsSuccess(false);
                }}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {!isSuccess ? (
                // Reservation Form
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="bg-brand-green-100 text-brand-green-800 p-3 rounded-2xl inline-flex items-center justify-center mb-3">
                      <ShoppingBasket className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-brand-green-950">Reserva do Cabaz</h3>
                    <p className="font-sans text-stone-500 text-sm mt-2">
                      Falta pouco para saborear a frescura do campo. Insira os seus dados de entrega abaixo.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans mb-1">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="ex. Maria Silva"
                        className="w-full bg-stone-100 border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-800 focus:bg-stone-50 transition-all font-sans text-stone-900"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans mb-1">
                        Endereço de E-mail
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="ex. mariasilva@email.com"
                        className="w-full bg-stone-100 border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-800 focus:bg-stone-50 transition-all font-sans text-stone-900"
                      />
                    </div>

                    <div>
                      <label htmlFor="address" className="block text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans mb-1">
                        Morada de Entrega (Zonas de Lisboa)
                      </label>
                      <textarea
                        name="address"
                        id="address"
                        rows={3}
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="ex. Rua da Junqueira, nº 100, 3º Esq, 1300-300 Lisboa"
                        className="w-full bg-stone-100 border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-800 focus:bg-stone-50 transition-all font-sans text-stone-900 resize-none"
                      />
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full bg-brand-green-800 hover:bg-brand-green-700 text-stone-50 font-sans font-bold py-3.5 rounded-full shadow-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        <span>Confirmar Reserva • {prices[basketSize].price}</span>
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                // Success State View
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-6"
                >
                  <div className="bg-brand-ochre-100 text-brand-ochre-700 p-4 rounded-full inline-flex items-center justify-center relative">
                    <Sparkles className="h-10 w-10" />
                    <motion.div
                      className="absolute inset-0 border-2 border-brand-ochre-400 rounded-full"
                      animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-brand-green-950">Reserva Concluída!</h3>
                    <p className="font-sans text-stone-600 text-sm max-w-sm mx-auto leading-relaxed">
                      Muito obrigado. A sua reserva do <strong className="text-brand-green-800">Cabaz {basketSize === "familiar" ? "Familiar" : "Individual"}</strong> foi efetuada com sucesso.
                    </p>
                  </div>

                  <div className="bg-stone-100 border border-stone-250/60 p-4 rounded-2xl text-left max-w-sm mx-auto text-xs space-y-2 font-sans text-stone-500">
                    <p className="flex justify-between"><strong>Entrega prevista:</strong> Terça-feira, 23 Junho</p>
                    <p className="flex justify-between"><strong>Modo de pagamento:</strong> Pago no ato de entrega (Dinheiro / MBWay)</p>
                    <p className="text-center text-[10px] text-stone-400 mt-2">Enviámos um comprovativo de confirmação para o seu e-mail.</p>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setIsReserving(false);
                        setIsSuccess(false);
                      }}
                      className="bg-brand-green-850 hover:bg-brand-green-800 text-stone-50 font-sans text-sm font-semibold py-3 px-8 rounded-full shadow-md transition-colors"
                    >
                      Voltar ao Início
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
