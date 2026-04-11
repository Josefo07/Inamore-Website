import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WHATSAPP_URL, MAPS_URL } from "@/lib/products";

export const metadata: Metadata = {
  title: "Contacto | InAmore Joyería Monterrey",
  description: "Visítanos en Av Paseo de los Leones 2737-Local 7, Cumbres 3er Sector, Monterrey N.L. o contáctanos por WhatsApp.",
};

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ContactoPage() {
  return (
    <>
      <Header />

      {/* ── HERO ────────────────────────────────────────────── */}
      <div style={{ paddingTop: "140px", paddingBottom: "64px", paddingLeft: "24px", paddingRight: "24px", textAlign: "center", background: "var(--warm-gray)" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px", fontWeight: 600, color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
          Estamos aquí para ti
        </p>
        <h1 style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 300, fontFamily: "var(--font-heading)", color: "var(--dark)", lineHeight: 1.1 }}>
          Contacto
        </h1>
      </div>

      {/* ── CONTACT INFO + MAP ──────────────────────────────── */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: "1024px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>

          {/* Left: Info */}
          <div>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 300, marginBottom: "40px", fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
              Visítanos o escríbenos
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>

              {/* WhatsApp */}
              <div>
                <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700, marginBottom: "8px", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  WhatsApp
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "22px", fontWeight: 300, fontFamily: "var(--font-heading)", color: "var(--dark)", textDecoration: "none" }}
                >
                  +52 811 678 7567
                </a>
                <p style={{ fontSize: "13px", marginTop: "4px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
                  Respondemos en minutos
                </p>
              </div>

              {/* Dirección */}
              <div>
                <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700, marginBottom: "8px", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Ubicación
                </p>
                <p style={{ fontSize: "18px", fontWeight: 300, fontFamily: "var(--font-heading)", color: "var(--dark)", lineHeight: 1.4 }}>
                  Av Paseo de los Leones 2737<br />
                  Local 7, Cumbres 3er Sector
                </p>
                <p style={{ fontSize: "13px", marginTop: "4px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
                  64610 Monterrey, Nuevo León
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ marginTop: "10px", display: "inline-block", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", color: "var(--gold)", fontFamily: "var(--font-sans)", textDecoration: "none" }}
                >
                  Abrir en Google Maps →
                </a>
              </div>

              {/* Horario */}
              <div>
                <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700, marginBottom: "8px", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Horario
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {([
                    ["Lunes – Viernes", "10:30 – 18:00"],
                    ["Sábado", "11:00 – 16:00"],
                    ["Domingo", "Cerrado"],
                  ] as const).map(([day, hours]) => (
                    <div key={day} style={{ display: "flex", justifyContent: "space-between", maxWidth: "280px", fontSize: "14px" }}>
                      <span style={{ color: "var(--dark)", fontFamily: "var(--font-sans)" }}>{day}</span>
                      <span style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div style={{ marginTop: "40px" }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon size={16} />
                Escribir ahora
              </a>
            </div>
          </div>

          {/* Right: Google Maps Embed */}
          <div style={{ overflow: "hidden", borderRadius: "2px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.0!2d-100.3971!3d25.7309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDQzJzUxLjIiTiAxMDDCsDIzJzUwLjAiVw!5e0!3m2!1ses!2smx!4v1234567890"
              width="100%"
              height="440"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="InAmore - Ubicación en Monterrey"
            />
          </div>
        </div>
      </section>

      {/* ── WA CTA STRIP ────────────────────────────────────── */}
      <section style={{ padding: "64px 24px", textAlign: "center", background: "var(--dark)" }}>
        <div style={{ marginBottom: "20px", color: "#25D366" }}>
          <WhatsAppIcon size={40} />
        </div>
        <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 300, color: "white", marginBottom: "12px", fontFamily: "var(--font-heading)" }}>
          La forma más rápida de contactarnos
        </h2>
        <p style={{ fontSize: "14px", marginBottom: "32px", maxWidth: "380px", margin: "0 auto 32px", lineHeight: 1.7, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}>
          Mándanos un mensaje y te respondemos en minutos. Podemos enviarte fotos, precios y disponibilidad.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
          style={{ fontSize: "15px" }}
        >
          <WhatsAppIcon size={18} />
          +52 811 678 7567
        </a>
      </section>

      <Footer />
    </>
  );
}
