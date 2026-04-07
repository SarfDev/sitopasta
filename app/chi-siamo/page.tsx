import FadeInSection from "@/components/FadeInSection";
import ProductImage from "@/components/ProductImage";

export const metadata = {
  title: "Chi Siamo — Pastaforte Atelier",
};

export default function ChiSiamoPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-[#F2EDE4] py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-4">Chi Siamo</h1>
          <p className="text-[#1A1A1A]/60 text-base">
            Pastaforte Atelier nasce dalla tradizione italiana e dalla passione per la pasta autentica
          </p>
        </div>
      </section>

      {/* ── STORIA ── */}
      <section className="bg-[#C4A882] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <FadeInSection className="flex flex-col md:flex-row gap-12 items-start">
            {/* Foto team */}
            <div className="flex-1">
              <div className="relative w-full aspect-square max-w-md overflow-hidden rounded">
                <ProductImage
                  src="/img/team.png"
                  alt="Team Pastaforte"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Testo */}
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-3">Origini</p>
              <h2 className="text-4xl md:text-5xl font-black uppercase leading-none text-white mb-6">
                Una storia di famiglia scritta nella pasta
              </h2>
              <div className="space-y-4 text-white/85 text-sm leading-relaxed">
                <p>
                  Nel cuore dell&apos;Italia, dove le montagne incontrano le pianure, la nostra famiglia ha
                  coltivato il mestiere della pasta per generazioni. Non è stato un lavoro, ma una vocazione.
                  Ogni grano scelto con cura, ogni forma perfezionata nel tempo, ogni processo rispettato come
                  un rituale sacro. La pasta non è solo cibo per noi, è la memoria di chi siamo.
                </p>
                <p>
                  Quando abbiamo fondato Pastaforte Atelier, non cercavamo di creare un&apos;azienda. Cercavamo di
                  preservare ciò che i nostri nonni ci avevano insegnato, di mantenere viva la fiamma di una
                  tradizione che rischiava di scomparire nel rumore della modernità. Ogni scatola che esce dal
                  nostro laboratorio porta con sé decenni di conoscenza, di errori corretti, di vittorie
                  silenziose.
                </p>
                <p>
                  La qualità non è una promessa che facciamo, è una promessa che manteniamo ogni giorno.
                  Usiamo solo grano selezionato, acqua pura e il tempo necessario perché la pasta diventi
                  quello che deve essere. Non acceleriamo i processi, non tagliamo gli angoli. La fretta è il
                  nemico della perfezione.
                </p>
                <p>
                  Oggi, mentre il mondo corre, noi restiamo fermi sui nostri princìpi. Pastaforte Atelier
                  esiste stà nelle cose fatte bene, nelle tradizioni rispettate, nel sapore che racconta una
                  storia. Questa è la nostra eredità, e questa è la nostra promessa a chi sceglie di mangiare
                  la nostra pasta.
                </p>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ── FILOSOFIA ── */}
      <section className="bg-[#F2EDE4] py-24 text-center">
        <FadeInSection className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black uppercase leading-none mb-6">
            La nostra filosofia
          </h2>
          <p className="text-[#1A1A1A]/70 text-base leading-relaxed">
            Pastaforte Atelier incarna i valori della qualità senza compromessi e della tradizione italiana
            autentica
          </p>
        </FadeInSection>
      </section>
    </>
  );
}
