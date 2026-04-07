import FadeInSection from "@/components/FadeInSection";

export const metadata = {
  title: "Dove Siamo — Pastaforte Atelier",
};

export default function DoveSiamoPage() {
  return (
    <>
      <section className="bg-[#F2EDE4] py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-4">Dove Siamo</h1>
          <p className="text-[#1A1A1A]/60 text-base">Vieni a trovarci nel cuore di Bologna</p>
        </div>
      </section>

      <section className="bg-[#F2EDE4] pb-20">
        <FadeInSection className="max-w-5xl mx-auto px-6">
          {/* Map embed */}
          <div className="w-full aspect-video rounded overflow-hidden border border-[#1A1A1A]/10 mb-12">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45139.69765378012!2d11.32443!3d44.49381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477fd4958f23ef97%3A0x4f6e5f1200d82920!2sBologna%2C%20Metropolitan%20City%20of%20Bologna!5e0!3m2!1sen!2sit!4v1700000000000!5m2!1sen!2sit"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mappa Pastaforte Atelier"
            />
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C4A882] mb-2">Indirizzo</p>
              <p className="text-sm leading-relaxed">
                Via della Pasta 45<br />
                Bologna, Emilia-Romagna<br />
                Italia
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C4A882] mb-2">Telefono</p>
              <a href="tel:+390512345678" className="text-sm underline">
                +39 051 234 5678
              </a>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C4A882] mb-2">Email</p>
              <a href="mailto:info@pastaforte.it" className="text-sm underline">
                info@pastaforte.it
              </a>
            </div>
          </div>
        </FadeInSection>
      </section>
    </>
  );
}
