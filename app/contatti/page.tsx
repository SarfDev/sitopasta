"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FadeInSection from "@/components/FadeInSection";

export default function ContattiPage() {
  const [form, setForm] = useState({ nome: "", email: "", messaggio: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // placeholder submission
    alert("Messaggio inviato!");
  }

  return (
    <>
      <section className="bg-[#F2EDE4] py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-4">Contatti</h1>
          <p className="text-[#1A1A1A]/60 text-base">
            Scrivici per qualsiasi domanda o informazione
          </p>
        </div>
      </section>

      <section className="bg-[#F2EDE4] pb-24">
        <div className="max-w-5xl mx-auto px-6">
          <FadeInSection className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Contact info */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 flex items-center justify-center border border-[#1A1A1A] shrink-0 mt-1">
                  <span className="text-xs">📍</span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C4A882] mb-1">Indirizzo</p>
                  <p className="text-sm leading-relaxed">
                    Via della Pasta 45<br />Bologna, Emilia-Romagna, Italia
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 flex items-center justify-center border border-[#1A1A1A] shrink-0 mt-1">
                  <span className="text-xs">📞</span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C4A882] mb-1">Telefono</p>
                  <a href="tel:+390512345678" className="text-sm underline">+39 051 234 5678</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 flex items-center justify-center border border-[#1A1A1A] shrink-0 mt-1">
                  <span className="text-xs">✉️</span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C4A882] mb-1">Email</p>
                  <a href="mailto:info@pastaforte.it" className="text-sm underline">info@pastaforte.it</a>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="text-xs font-bold uppercase tracking-wide mb-1 block">Nome</label>
                <input
                  type="text"
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#1A1A1A]/30 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A]"
                  placeholder="Il tuo nome"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wide mb-1 block">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#1A1A1A]/30 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A]"
                  placeholder="tua@email.it"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wide mb-1 block">Messaggio</label>
                <textarea
                  name="messaggio"
                  value={form.messaggio}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full border border-[#1A1A1A]/30 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] resize-none"
                  placeholder="Scrivi il tuo messaggio..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="self-start bg-[#1A1A1A] text-[#F2EDE4] px-8 py-3 text-sm font-bold uppercase tracking-wide hover:opacity-80 transition-opacity"
              >
                Invia →
              </motion.button>
            </form>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
