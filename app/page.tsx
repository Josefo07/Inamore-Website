import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { solitarios, argollas, WHATSAPP_URL } from "@/lib/products";

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// Featured products for homepage (first 4 of each)
const featuredSolitarios = solitarios.slice(0, 4);
const featuredArgollas = argollas.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #1A1A1A 0%, #2d2418 50%, #1A1A1A 100%)" }}
      >
        {/* Subtle gold grain texture overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, #C9A84C 0%, transparent 50%), radial-gradient(circle at 80% 20%, #C9A84C 0%, transparent 40%)",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
          {/* Tag */}
          <p
            className="text-xs tracking-[0.3em] uppercase mb-8 font-medium"
            style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}
          >
            Joyería · Monterrey, México
          </p>

          {/* Main headline */}
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-none mb-6"
            style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.01em" }}
          >
            El anillo que<br />
            <em className="not-italic" style={{ color: "var(--gold)" }}>eterniza</em>{" "}
            el momento.
          </h1>

          <p
            className="text-base md:text-lg font-light mt-6 mb-12 max-w-lg mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-sans)" }}
          >
            Solitarios y argollas de matrimonio elaborados en oro. Ven a nuestra boutique en Cumbres, Monterrey.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon size={16} />
              Agendar cita
            </a>
            <Link
              href="/solitarios"
              className="btn-outline-gold"
              style={{ borderColor: "rgba(201,168,76,0.6)", color: "var(--gold)" }}
            >
              Ver catálogo
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div
            className="w-px h-12 animate-pulse"
            style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }}
          />
        </div>
      </section>

      {/* ── CATEGORY CARDS ───────────────────────────────────────── */}
      <section className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.25em] uppercase mb-3 font-medium" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
            Nuestras colecciones
          </p>
          <h2 className="text-4xl md:text-5xl font-light" style={{ color: "var(--dark)", fontFamily: "var(--font-heading)" }}>
            Para cada momento
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Solitarios */}
          <Link href="/solitarios" className="group relative overflow-hidden" style={{ minHeight: "420px" }}>
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #F5F0EA 0%, #EDE5D8 100%)" }} />
            <div className="relative h-full flex flex-col justify-between p-10" style={{ minHeight: "420px" }}>
              <div>
                <p className="text-xs tracking-widest uppercase font-semibold mb-2" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Colección
                </p>
                <h3 className="text-4xl md:text-5xl font-light" style={{ fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
                  Solitarios
                </h3>
                <p className="mt-3 text-sm leading-relaxed max-w-xs" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
                  Anillos de compromiso con piedra central. El símbolo eterno de una promesa.
                </p>
              </div>
              <div className="flex items-center gap-3 mt-8">
                <span className="text-sm font-semibold tracking-wider" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Ver colección
                </span>
                <div
                  className="h-px flex-1 max-w-16 transition-all duration-300 group-hover:max-w-24"
                  style={{ background: "var(--gold)" }}
                />
              </div>
            </div>
          </Link>

          {/* Argollas */}
          <Link href="/argollas" className="group relative overflow-hidden" style={{ minHeight: "420px" }}>
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #1A1A1A 0%, #2a2015 100%)" }} />
            <div className="relative h-full flex flex-col justify-between p-10" style={{ minHeight: "420px" }}>
              <div>
                <p className="text-xs tracking-widest uppercase font-semibold mb-2" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Colección
                </p>
                <h3 className="text-4xl md:text-5xl font-light text-white" style={{ fontFamily: "var(--font-heading)" }}>
                  Argollas de<br />Matrimonio
                </h3>
                <p className="mt-3 text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-sans)" }}>
                  Argollas, churumbelas y bandas en oro. Unidos por siempre.
                </p>
              </div>
              <div className="flex items-center gap-3 mt-8">
                <span className="text-sm font-semibold tracking-wider" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Ver colección
                </span>
                <div
                  className="h-px flex-1 max-w-16 transition-all duration-300 group-hover:max-w-24"
                  style={{ background: "var(--gold)" }}
                />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── FEATURED SOLITARIOS ──────────────────────────────────── */}
      <section className="py-16 px-6 lg:px-12" style={{ background: "var(--warm-gray)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.25em] uppercase mb-2 font-medium" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                Anillos de compromiso
              </p>
              <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
                Solitarios
              </h2>
            </div>
            <Link href="/solitarios" className="hidden md:inline btn-outline-gold">
              Ver todos
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredSolitarios.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/solitarios" className="btn-outline-gold">
              Ver todos los solitarios
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED ARGOLLAS ────────────────────────────────────── */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.25em] uppercase mb-2 font-medium" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                Para el gran día
              </p>
              <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
                Argollas de Matrimonio
              </h2>
            </div>
            <Link href="/argollas" className="hidden md:inline btn-outline-gold">
              Ver todas
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredArgollas.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/argollas" className="btn-outline-gold">
              Ver todas las argollas
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY US STRIP ─────────────────────────────────────────── */}
      <section className="py-16 px-6 lg:px-12" style={{ background: "var(--dark)" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { icon: "✦", title: "Oro genuino", desc: "Todas nuestras piezas son elaboradas en oro 14k y 18k. Calidad certificada." },
            { icon: "◆", title: "Asesoría personalizada", desc: "Te ayudamos a elegir el anillo perfecto según tu presupuesto y estilo." },
            { icon: "❖", title: "Visítanos en Monterrey", desc: "Boutique en Cumbres, Monterrey. Atención sin cita previa o por WhatsApp." },
          ].map(({ icon, title, desc }) => (
            <div key={title}>
              <div className="text-2xl mb-4" style={{ color: "var(--gold)" }}>{icon}</div>
              <h3 className="text-xl font-light mb-3 text-white" style={{ fontFamily: "var(--font-heading)" }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── VISIT CTA ────────────────────────────────────────────── */}
      <section className="py-20 px-6 lg:px-12 text-center" style={{ background: "var(--warm-gray)" }}>
        <div className="max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase mb-4 font-medium" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
            Estamos en Monterrey
          </p>
          <h2 className="text-4xl md:text-5xl font-light mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
            Ven a conocernos
          </h2>
          <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            Av Paseo de los Leones 2737-Local 7, Cumbres 3er Sector, Monterrey, N.L.
          </p>
          <p className="text-sm mb-10" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            Lun – Sáb 10:00–20:00 &nbsp;|&nbsp; Dom 11:00–18:00
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon size={16} />
              Escribir por WhatsApp
            </a>
            <a
              href="https://maps.google.com/?q=Av+Paseo+de+los+Leones+2737+Local+7+Cumbres+Monterrey"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold"
            >
              Ver en Google Maps
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
