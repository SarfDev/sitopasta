"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import FadeInSection from "@/components/FadeInSection";
import Accordion from "@/components/Accordion";
import ProductImage from "@/components/ProductImage";
import { useState } from "react";

const thumbnails = [
  { src: "/img/prodotto-carbonara.png", alt: "Carbonara" },
  { src: "/img/prodotto-cheese.png", alt: "Cheese" },
  { src: "/img/prodotto-zafferano.png", alt: "Allo Zafferano" },
];

const accordionItems = [
  {
    title: "Ingredienti",
    content:
      "Semola di grano duro 100%. Nessun ingrediente aggiunto, solo la purezza del grano italiano coltivato nelle migliori regioni.",
  },
  {
    title: "Spedizione",
    content:
      "Tempo di cottura 12-14 minuti in acqua salata bollente. La pasta mantiene una consistenza al dente ideale per esaltare i condimenti tradizionali.",
  },
  {
    title: "Garanzia",
    content:
      "Perfetta con ragù, aglio e olio, pomodoro fresco. Ideale per piatti semplici che lasciano emergere il carattere della pasta.",
  },
];

export default function ProdottoPage() {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-6 py-4">
        <p className="text-xs text-[#1A1A1A]/50">
          <Link href="/" className="hover:underline">Catalogo</Link>
          {" › "}
          <Link href="/prodotto" className="hover:underline">Prodotti</Link>
          {" › "}
          <span className="font-semibold text-[#1A1A1A]">Dettagli prodotto</span>
        </p>
      </div>

      {/* ── HERO PRODOTTO ── */}
      <section className="bg-[#F2EDE4] py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12">

            {/* Gallery */}
            <motion.div
              className="flex-1 flex flex-col gap-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Main image */}
              <div className="relative w-full aspect-square bg-white rounded overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImg}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={thumbnails[activeImg].src}
                      alt={thumbnails[activeImg].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-6"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3">
                {thumbnails.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`relative w-20 h-20 bg-white border-2 rounded overflow-hidden transition-all ${
                      activeImg === i
                        ? "border-[#1A1A1A] opacity-100"
                        : "border-[#1A1A1A]/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={t.src}
                      alt={t.alt}
                      fill
                      sizes="80px"
                      className="object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="text-4xl md:text-5xl font-black uppercase leading-tight mb-3">
                Pasta Artigianale
              </h1>
              <div className="flex gap-2 mb-4">
                <span className="text-xs font-bold uppercase border border-[#1A1A1A] px-2 py-0.5">70g</span>
                <span className="text-xs font-bold uppercase border border-[#1A1A1A] px-2 py-0.5">Istantanea</span>
              </div>
              <p className="text-sm text-[#1A1A1A]/70 mb-6 leading-relaxed">
                Semola di grano duro italiano, trafilata al bronzo, essiccata lentamente per preservare ogni
                nutriente. Un prodotto che parla da solo, senza compromessi.
              </p>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mb-8">
                <a
                  href="https://mydicanossa.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#1A1A1A] text-[#F2EDE4] px-8 py-3 text-sm font-bold uppercase tracking-wide hover:opacity-80 transition-opacity"
                >
                  Visita sito prodotto ↗
                </a>
              </motion.div>

              <Accordion items={accordionItems} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── COME SI PREPARA ── */}
      <section className="bg-[#C4A882] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <FadeInSection className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <div className="relative w-full aspect-square max-w-sm mx-auto md:mx-0 overflow-hidden rounded">
                <ProductImage
                  src="/img/prodotto-carbonara.png"
                  alt="Come si prepara"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-4"
                />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-2">Autentica</p>
              <h2 className="text-4xl md:text-6xl font-black uppercase leading-none text-white mb-6">
                Come si prepara e si abbina
              </h2>
              <p className="text-white/80 text-sm leading-relaxed mb-8">
                Dodici minuti in acqua salata bollente. La pasta mantiene quella consistenza al dente che
                esalta ogni condimento, dal ragù semplice all&apos;aglio e olio.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-bold uppercase text-white text-sm mb-1">// Con ragù</p>
                  <p className="text-white/70 text-sm">
                    Il sugo tradizionale aderisce alla texture ruvida della pasta.
                  </p>
                </div>
                <div>
                  <p className="font-bold uppercase text-white text-sm mb-1">:: Con pomodoro</p>
                  <p className="text-white/70 text-sm">
                    Fresco e acido, lascia emergere il carattere del grano italiano.
                  </p>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
