import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Commitment from "@/components/Commitment";
import WeeklyBasket from "@/components/WeeklyBasket";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Navigation Header */}
      <Header />

      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero />

        {/* Categories Section */}
        <Categories />

        {/* Philosophy and Manifesto Section */}
        <Commitment />

        {/* Curated Basket Showcase */}
        <WeeklyBasket />

        {/* Reviews and Community Testimonials */}
        <Testimonials />
      </main>

      {/* Footer Details */}
      <Footer />
    </>
  );
}

