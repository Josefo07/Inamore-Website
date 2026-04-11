import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { solitarios, argollas, WHATSAPP_URL, MAPS_URL } from "@/lib/products";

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

        <div className="relative z-10 text-center" style={{ padding: "80px 24px 0", maxWidth: "896px", margin: "0 auto" }}>
          {/* Tag */}
          <p
            className="text-xs font-medium"
            style={{ color: "var(--gold)", fontFamily: "var(--font-sans)", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "32px" }}
          >
            Joyería · Monterrey, México
          </p>

          {/* Main headline */}
          <h1
            style={{ fontSize: "clamp(48px, 7vw, 96px)", fontWeight: 300, color: "white", lineHeight: 1, marginBottom: "24px", fontFamily: "var(--font-heading)", letterSpacing: "-0.01em" }}
          >
            El anillo que<br />
            <em className="not-italic" style={{ color: "var(--gold)" }}>eterniza</em>{" "}
            el momento.
          </h1>

          <p
            style={{ fontSize: "16px", fontWeight: 300, marginTop: "24px", marginBottom: "48px", maxWidth: "512px", margin: "24px auto 48px", lineHeight: 1.7, color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-sans)" }}
          >
            Solitarios y argollas de matrimonio elaborados en oro. Ven a nuestra boutique en Cumbres, Monterrey.
          </p>

          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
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
      <section style={{ padding: "80px 24px", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px", fontWeight: 600, color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
            Nuestras colecciones
          </p>
          <h2 style={{ fontSize: "clamp(30px, 3.5vw, 44px)", fontWeight: 300, color: "var(--dark)", fontFamily: "var(--font-heading)" }}>
            Elaborados en oro para cada momento
          </h2>
        </div>

        {/* Row 1: Solitarios (large) + Argollas (large) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>

          {/* SOLITARIOS — cream, ring right */}
          <Link href="/solitarios" className="group" style={{ position: "relative", display: "block", height: "460px", overflow: "hidden", background: "linear-gradient(135deg, #F8F4EE 0%, #EDE5D8 100%)" }}>
            {/* Decorative circle */}
            <div style={{ position: "absolute", right: "-60px", top: "50%", transform: "translateY(-50%)", width: "380px", height: "380px", borderRadius: "50%", background: "rgba(201,168,76,0.07)" }} />
            {/* Product image */}
            <div style={{ position: "absolute", right: "0px", bottom: "0px", width: "260px", height: "320px" }}>
              <Image src="/images/categories/solitario-hero.png" alt="Solitario" fill style={{ objectFit: "contain", objectPosition: "bottom right", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.18))", transition: "transform 0.6s ease", transform: "scale(1)" }} className="group-hover:scale-105" sizes="260px" />
            </div>
            {/* Text */}
            <div style={{ position: "relative", zIndex: 2, padding: "48px 48px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700, color: "var(--gold)", fontFamily: "var(--font-sans)", marginBottom: "16px" }}>
                  Anillos de Compromiso
                </p>
                <h3 style={{ fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 300, fontFamily: "var(--font-heading)", color: "var(--dark)", lineHeight: 1.05, marginBottom: "16px" }}>
                  Solitarios
                </h3>
                <p style={{ fontSize: "14px", lineHeight: 1.75, maxWidth: "240px", color: "#7a6e65", fontFamily: "var(--font-sans)" }}>
                  El anillo perfecto para el momento más importante. En oro con piedra central.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Ver colección
                </span>
                <div style={{ background: "var(--gold)", height: "1px", width: "48px", transition: "width 0.3s ease" }} className="group-hover:w-20" />
              </div>
            </div>
          </Link>

          {/* ARGOLLAS — dark, ring centered dramatic */}
          <Link href="/argollas" className="group" style={{ position: "relative", display: "block", height: "460px", overflow: "hidden", background: "linear-gradient(135deg, #1C1810 0%, #2d2418 60%, #1A1A1A 100%)" }}>
            {/* Gold glow */}
            <div style={{ position: "absolute", right: "-20px", top: "50%", transform: "translateY(-50%)", width: "340px", height: "340px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)" }} />
            {/* Product image */}
            <div style={{ position: "absolute", right: "0px", bottom: "0px", width: "260px", height: "300px" }}>
              <Image src="/images/categories/argolla-hero.png" alt="Argolla" fill style={{ objectFit: "contain", objectPosition: "bottom right", filter: "drop-shadow(0 20px 50px rgba(201,168,76,0.2))", transition: "transform 0.6s ease" }} className="group-hover:scale-105" sizes="260px" />
            </div>
            {/* Text */}
            <div style={{ position: "relative", zIndex: 2, padding: "48px 48px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700, color: "var(--gold)", fontFamily: "var(--font-sans)", marginBottom: "16px" }}>
                  Para el Gran Día
                </p>
                <h3 style={{ fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 300, fontFamily: "var(--font-heading)", color: "white", lineHeight: 1.05, marginBottom: "16px" }}>
                  Argollas de<br />Matrimonio
                </h3>
                <p style={{ fontSize: "14px", lineHeight: 1.75, maxWidth: "240px", color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}>
                  Argollas y churumbelas elaboradas en oro. El símbolo de la unión eterna.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Ver colección
                </span>
                <div style={{ background: "var(--gold)", height: "1px", width: "48px" }} />
              </div>
            </div>
          </Link>
        </div>

        {/* Row 2: Churumbela + Medalla (smaller) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>

          {/* CHURUMBELA — rose/warm */}
          <Link href="/argollas" className="group" style={{ position: "relative", display: "block", height: "300px", overflow: "hidden", background: "linear-gradient(135deg, #F0EAE4 0%, #E8DFDA 100%)" }}>
            <div style={{ position: "absolute", right: "-20px", bottom: "0", width: "220px", height: "260px" }}>
              <Image src="/images/categories/churumbela-hero.png" alt="Churumbela" fill style={{ objectFit: "contain", objectPosition: "bottom right", filter: "drop-shadow(0 12px 30px rgba(0,0,0,0.15))", transition: "transform 0.6s ease" }} className="group-hover:scale-105" sizes="220px" />
            </div>
            <div style={{ position: "relative", zIndex: 2, padding: "40px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700, color: "var(--gold)", fontFamily: "var(--font-sans)", marginBottom: "10px" }}>
                  Clásico Mexicano
                </p>
                <h3 style={{ fontSize: "clamp(28px, 3vw, 38px)", fontWeight: 300, fontFamily: "var(--font-heading)", color: "var(--dark)", lineHeight: 1.1 }}>
                  Churumbelas
                </h3>
                <p style={{ marginTop: "10px", fontSize: "13px", lineHeight: 1.7, maxWidth: "200px", color: "#7a6e65", fontFamily: "var(--font-sans)" }}>
                  Bandas lisas o con detalle, en oro amarillo, blanco y bicolor.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Ver modelos
                </span>
                <div style={{ background: "var(--gold)", height: "1px", width: "36px" }} />
              </div>
            </div>
          </Link>

          {/* MEDALLA Y DIJE — deep dark */}
          <Link href="/argollas" className="group" style={{ position: "relative", display: "block", height: "300px", overflow: "hidden", background: "linear-gradient(135deg, #252520 0%, #1A1A16 100%)" }}>
            <div style={{ position: "absolute", right: "-10px", bottom: "0", width: "200px", height: "250px" }}>
              <Image src="/images/categories/medalla-hero.png" alt="Medalla y Dije" fill style={{ objectFit: "contain", objectPosition: "bottom right", filter: "drop-shadow(0 12px 30px rgba(201,168,76,0.25))", transition: "transform 0.6s ease" }} className="group-hover:scale-105" sizes="200px" />
            </div>
            <div style={{ position: "relative", zIndex: 2, padding: "40px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700, color: "var(--gold)", fontFamily: "var(--font-sans)", marginBottom: "10px" }}>
                  Joyas especiales
                </p>
                <h3 style={{ fontSize: "clamp(28px, 3vw, 38px)", fontWeight: 300, fontFamily: "var(--font-heading)", color: "white", lineHeight: 1.1 }}>
                  Medallas y Dijes
                </h3>
                <p style={{ marginTop: "10px", fontSize: "13px", lineHeight: 1.7, maxWidth: "200px", color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-sans)" }}>
                  Piezas únicas en oro para regalar o coleccionar.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Ver modelos
                </span>
                <div style={{ background: "var(--gold)", height: "1px", width: "36px" }} />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── FEATURED SOLITARIOS ──────────────────────────────────── */}
      <section style={{ padding: "64px 24px", background: "var(--warm-gray)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "48px" }}>
            <div>
              <p style={{ fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "8px", fontWeight: 600, color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                Anillos de compromiso
              </p>
              <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 300, fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
                Solitarios
              </h2>
            </div>
            <Link href="/solitarios" className="btn-outline-gold" style={{ display: "none" }}>
              Ver todos
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
            {featuredSolitarios.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div style={{ marginTop: "32px", textAlign: "center" }}>
            <Link href="/solitarios" className="btn-outline-gold">
              Ver todos los solitarios
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED ARGOLLAS ────────────────────────────────────── */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "48px" }}>
            <div>
              <p style={{ fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "8px", fontWeight: 600, color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                Para el gran día
              </p>
              <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 300, fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
                Argollas de Matrimonio
              </h2>
            </div>
            <Link href="/argollas" className="btn-outline-gold" style={{ display: "none" }}>
              Ver todas
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
            {featuredArgollas.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div style={{ marginTop: "32px", textAlign: "center" }}>
            <Link href="/argollas" className="btn-outline-gold">
              Ver todas las argollas
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY US STRIP ─────────────────────────────────────────── */}
      <section style={{ padding: "64px 24px", background: "var(--dark)" }}>
        <div style={{ maxWidth: "1024px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px", textAlign: "center" }}>
          {[
            { icon: "✦", title: "Oro genuino", desc: "Todas nuestras piezas son elaboradas en oro 14k y 18k. Calidad certificada." },
            { icon: "◆", title: "Asesoría personalizada", desc: "Te ayudamos a elegir el anillo perfecto según tu presupuesto y estilo." },
            { icon: "❖", title: "Visítanos en Monterrey", desc: "Boutique en Cumbres, Monterrey. Atención sin cita previa o por WhatsApp." },
          ].map(({ icon, title, desc }) => (
            <div key={title}>
              <div style={{ fontSize: "24px", marginBottom: "16px", color: "var(--gold)" }}>{icon}</div>
              <h3 style={{ fontSize: "20px", fontWeight: 300, marginBottom: "12px", color: "white", fontFamily: "var(--font-heading)" }}>{title}</h3>
              <p style={{ fontSize: "14px", lineHeight: 1.7, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── VISIT CTA ────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "var(--warm-gray)" }}>
        <div style={{ maxWidth: "672px", margin: "0 auto" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "16px", fontWeight: 600, color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
            Estamos en Monterrey
          </p>
          <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 300, marginBottom: "16px", fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
            Ven a conocernos
          </h2>
          <p style={{ fontSize: "14px", lineHeight: 1.7, marginBottom: "8px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            Av Paseo de los Leones 2737-Local 7, Cumbres 3er Sector, Monterrey, N.L.
          </p>
          <p style={{ fontSize: "14px", marginBottom: "40px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            Lun – Vie 10:30–18:00 &nbsp;|&nbsp; Sáb 11:00–16:00 &nbsp;|&nbsp; Dom Cerrado
          </p>

          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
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
              href={MAPS_URL}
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
