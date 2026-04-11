import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WHATSAPP_URL } from "@/lib/products";

export const metadata: Metadata = {
  title: "Nosotros | InAmore Joyería Monterrey",
  description: "Conoce InAmore, joyería fina en Cumbres, Monterrey. Especialistas en anillos de compromiso y argollas de matrimonio en oro.",
};

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function NosotrosPage() {
  return (
    <>
      <Header />

      {/* ── HERO ────────────────────────────────────────────── */}
      <div style={{ paddingTop: "140px", paddingBottom: "80px", paddingLeft: "24px", paddingRight: "24px", textAlign: "center", background: "var(--warm-gray)" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px", fontWeight: 600, color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
          Quiénes somos
        </p>
        <h1 style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 300, fontFamily: "var(--font-heading)", color: "var(--dark)", lineHeight: 1.1 }}>
          Nosotros
        </h1>
      </div>

      {/* ── STORY ───────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div className="divider-gold" style={{ marginBottom: "48px" }}>
            <span style={{ fontSize: "11px", letterSpacing: "0.2em", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>InAmore</span>
          </div>

          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 300, marginBottom: "32px", textAlign: "center", fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
            El amor merece las mejores joyas
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "24px", fontSize: "15px", lineHeight: 1.85, color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            <p>
              En <strong style={{ color: "var(--dark)", fontWeight: 600 }}>InAmore</strong> nos especializamos en joyería fina para los momentos más significativos de la vida. Desde el anillo de compromiso hasta las argollas que los unirán para siempre, cada pieza está cuidadosamente seleccionada para representar la magnitud de ese amor.
            </p>
            <p>
              Nuestra boutique en Cumbres, Monterrey es un espacio pensado para que puedas tomarte el tiempo necesario, explorar diferentes estilos y encontrar la joya que mejor cuente tu historia. Nuestros asesores te acompañan en cada paso, sin presiones.
            </p>
            <p>
              Trabajamos con oro 14k y 18k en distintos acabados: amarillo, blanco y rose gold. Contamos con piezas en inventario listas para llevar el mismo día, y también tenemos la posibilidad de ordenar modelos especiales según tus preferencias.
            </p>
          </div>

          <div className="divider-gold" style={{ marginTop: "48px" }}>
            <span style={{ fontSize: "12px", color: "var(--gold)" }}>✦</span>
          </div>
        </div>
      </section>

      {/* ── VALUES ──────────────────────────────────────────── */}
      <section style={{ padding: "64px 24px", background: "var(--warm-gray)" }}>
        <div style={{ maxWidth: "1024px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 300, textAlign: "center", marginBottom: "56px", fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
            Lo que nos define
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px" }}>
            {([
              {
                symbol: "I",
                title: "Calidad",
                text: "Solo trabajamos con oro genuino certificado. Cada pieza pasa por un control de calidad antes de llegar a tus manos.",
              },
              {
                symbol: "II",
                title: "Asesoría",
                text: "Te acompañamos desde la primera visita hasta el momento de elegir. Sin presiones, con toda la información que necesitas.",
              },
              {
                symbol: "III",
                title: "Confianza",
                text: "Llevamos años siendo parte de uno de los momentos más importantes de la vida de nuestros clientes. Eso nos compromete.",
              },
            ] as const).map(({ symbol, title, text }) => (
              <div key={title} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "36px", fontWeight: 300, marginBottom: "20px", fontFamily: "var(--font-heading)", color: "var(--gold)" }}>
                  {symbol}
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 300, marginBottom: "12px", fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
                  {title}
                </h3>
                <p style={{ fontSize: "14px", lineHeight: 1.75, color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "var(--dark)" }}>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 300, color: "white", marginBottom: "16px", fontFamily: "var(--font-heading)" }}>
          Estamos listos para asesorarte
        </h2>
        <p style={{ fontSize: "14px", marginBottom: "40px", maxWidth: "400px", margin: "0 auto 40px", lineHeight: 1.7, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}>
          Escríbenos por WhatsApp o visítanos en nuestra boutique en Cumbres, Monterrey.
        </p>
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <WhatsAppIcon />
            Escribir por WhatsApp
          </a>
          <Link href="/contacto" className="btn-outline-gold" style={{ borderColor: "rgba(201,168,76,0.5)", color: "var(--gold)" }}>
            Ver ubicación
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
