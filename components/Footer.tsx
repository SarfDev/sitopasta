import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#F2EDE4] pt-16 pb-6">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top 3-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">
          {/* Logo + address */}
          <div>
            <p className="font-[family-name:var(--font-playfair)] italic text-2xl font-semibold mb-4">
              Logo
            </p>
            <p className="text-xs font-bold uppercase tracking-wide mb-1">Indirizzo</p>
            <p className="text-sm leading-relaxed">
              Via della Pasta 45, Bologna Emilia-Romagna Italia
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-4">Pagine</p>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Prodotti", href: "/prodotto" },
                { label: "Chi siamo", href: "/chi-siamo" },
                { label: "Contatti", href: "/contatti" },
                { label: "Dove siamo", href: "/dove-siamo" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-4">Contatti</p>
            <a href="tel:+390512345678" className="block text-sm underline mb-1">
              +39 051 234 5678
            </a>
            <a href="mailto:info@pastaforte.it" className="block text-sm underline">
              info@pastaforte.it
            </a>
          </div>
        </div>

        {/* Big company name */}
        <div className="border-t border-[#1A1A1A]/20 pt-4">
          <p className="text-[clamp(4rem,15vw,10rem)] font-black uppercase leading-none tracking-tight text-[#1A1A1A]">
            Company name
          </p>
        </div>

        <div className="border-t border-[#1A1A1A]/20 pt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs text-[#1A1A1A]/60">
            © 2025 Pastaforte Atelier. Tutti i diritti riservati.
          </p>
          <div className="flex gap-4 flex-wrap">
            {["Politica sulla privacy", "Termini di servizio", "Impostazioni cookie"].map((t) => (
              <Link key={t} href="#" className="text-xs underline">
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
