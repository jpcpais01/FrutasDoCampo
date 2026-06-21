"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBasket, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#" },
    { name: "Produtos", href: "#produtos" },
    { name: "Compromisso", href: "#compromisso" },
    { name: "Contactos", href: "#contactos" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-stone-50/80 backdrop-blur-md border-b border-stone-200/50 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2">
              <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-brand-green-900 transition-colors duration-300 hover:text-brand-green-700">
                Frutas do Campo
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 lg:space-x-12">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm font-medium text-stone-700 hover:text-brand-green-700 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-brand-green-700 after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => {
                  const element = document.getElementById("cabaz-semana");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="flex items-center space-x-2 bg-brand-green-800 hover:bg-brand-green-700 text-stone-50 font-sans text-sm font-medium py-2.5 px-5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <ShoppingBasket className="h-4 w-4" />
                <span>Encomendar Já</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center space-x-3">
              <button
                onClick={() => {
                  const element = document.getElementById("cabaz-semana");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="p-2 bg-brand-green-100/80 rounded-full text-brand-green-800"
                aria-label="Ver Carrinho"
              >
                <ShoppingBasket className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-stone-700 hover:text-brand-green-800 focus:outline-none"
                aria-label="Abrir Menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[68px] z-40 md:hidden bg-stone-50 border-t border-stone-200/80 shadow-xl overflow-y-auto"
          >
            <div className="px-4 py-8 space-y-6 flex flex-col items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-sans text-lg font-medium text-stone-800 hover:text-brand-green-800 transition-colors py-2 block w-full text-center"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  const element = document.getElementById("cabaz-semana");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full flex items-center justify-center space-x-2 bg-brand-green-800 text-stone-50 font-sans font-medium py-3 px-6 rounded-full shadow-md"
              >
                <ShoppingBasket className="h-5 w-5" />
                <span>Encomendar Já</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
