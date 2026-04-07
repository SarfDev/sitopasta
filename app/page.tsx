"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import FadeInSection from "@/components/FadeInSection";
import ProductImage from "@/components/ProductImage";

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = { container: containerVariants, item: itemVariants };

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-[#F2EDE4] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* Text */}
            <motion.div
              className="flex-1"
              variants={stagger.container}
              initial="hidden"
              animate="show"
            >
              <motion.h1
                variants={stagger.item}
                className="text-[clamp(3rem,8vw,6rem)] font-black uppercase leading-none tracking-tight"
              >
                Lorem Ipsum Dolor Sit Varius Enim In
              </motion.h1>
              <motion.p
                variants={stagger.item}
                className="mt-4 text-base text-[#1A1A1A]/70 max-w-md"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros
                elementum tristique.
              </motion.p>
              <motion.div variants={stagger.item} className="mt-8">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
                  <Link
                    href="/prodotto"
                    className="inline-block border-2 border-[#1A1A1A] px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-[#1A1A1A] hover:text-[#F2EDE4] transition-colors"
                  >
                    Scopri →
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Product image */}
            <motion.div
              className="flex-1 flex justify-center"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <ProductImage
                  src="/img/prodotto-carbonara.png"
                  alt="My di Canossa La Pasta"
                  fill
                  sizes="(max-width: 768px) 256px, 320px"
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── BRAND SECTION ── */}
      <section className="bg-[#C4A882] py-20">
        <FadeInSection className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-2">Catalogo</p>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white mb-4">Prodotti</h2>
          <p className="text-white/80 mb-2 max-w-xl mx-auto">
            Spaghetti trafilati al bronzo con grano duro italiano, texture ruvida per trattenere i sughi.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                href="/chi-siamo"
                className="inline-block border border-white text-white px-5 py-2 text-sm font-semibold uppercase tracking-wide hover:bg-white hover:text-[#C4A882] transition-colors"
              >
                Scopri
              </Link>
            </motion.div>
            <Link href="/chi-siamo" className="text-white underline text-sm font-semibold">
              Leggi &rsaquo;
            </Link>
          </div>
        </FadeInSection>
      </section>

      {/* ── HIGHLIGHT PRODOTTO ── */}
      <section className="bg-[#F2EDE4] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <FadeInSection className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 flex justify-center">
              <div className="relative w-56 h-56 md:w-72 md:h-72">
                <ProductImage
                  src="/img/prodotto-carbonara.png"
                  alt="Prodotto Pastaforte"
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  className="object-contain"
                />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#C4A882] mb-2">
                La Nostra Storia
              </p>
              <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-4">
                La Nostra Storia di Maestria
              </h2>
              <p className="text-sm text-[#1A1A1A]/70 mb-6 leading-relaxed">
                Pastaforte Atelier nasce dal coraggio di tre generazioni che hanno dedicato la loro vita
                all&apos;arte della pasta italiana quando il mondo correva verso la velocità. Ogni grano, ogni
                gesto, ogni momento conta.
              </p>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
                <Link
                  href="/prodotto"
                  className="inline-block border-2 border-[#1A1A1A] px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-[#1A1A1A] hover:text-[#F2EDE4] transition-colors"
                >
                  Vai al prodotto →
                </Link>
              </motion.div>
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
