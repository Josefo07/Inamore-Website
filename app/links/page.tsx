import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inamore Joyería — Links",
  description: "Anillos de compromiso y argollas de matrimonio en Monterrey. Cotiza por WhatsApp, visítanos en Cumbres o explora nuestro catálogo.",
  openGraph: {
    title: "Inamore Joyería Fina",
    description: "Joyería fina en Monterrey · Cumbres 3er Sector",
  },
};

const LINKS = [
  {
    label: "💬 Cotizar por WhatsApp",
    sub: "Te respondemos en minutos",
    href: "https://wa.me/528116787567",
    primary: true,
  },
  {
    label: "🌐 Ver Catálogo Completo",
    sub: "506 piezas en oro",
    href: "https://www.inamore.com.mx",
  },
  {
    label: "💍 Anillos de Compromiso",
    sub: "220 modelos solitarios",
    href: "https://www.inamore.com.mx/solitarios",
  },
  {
    label: "💑 Argollas de Matrimonio",
    sub: "Desde $10,000 el par · 185 modelos",
    href: "https://www.inamore.com.mx/argollas",
  },
  {
    label: "📸 Instagram",
    sub: "@inamorejoyeria",
    href: "https://www.instagram.com/inamorejoyeria",
  },
  {
    label: "▶ TikTok",
    sub: "@inamore.joyeria",
    href: "https://www.tiktok.com/@inamore.joyeria",
  },
  {
    label: "👍 Facebook",
    sub: "facebook.com/inamorejoyeria",
    href: "https://www.facebook.com/inamorejoyeria",
  },
  {
    label: "📍 Cómo Llegar",
    sub: "Av Paseo de los Leones 2737, Cumbres, Mty",
    href: "https://share.google/GYIgenqF17Y4dJaUQ",
  },
];

export default function LinksPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#1A1A1A",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "48px 20px 64px",
      }}
    >
      {/* ── Logo / Header ── */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        {/* Ring icon */}
        <div style={{ marginBottom: "16px" }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" stroke="#C9A84C" strokeWidth="2" fill="none" />
            <circle cx="24" cy="4" r="4" fill="#C9A84C" />
          </svg>
        </div>
        <p
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "10px",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "#C9A84C",
            marginBottom: "4px",
          }}
        >
          Joyería Fina
        </p>
        <h1
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "32px",
            fontWeight: 400,
            color: "#ffffff",
            letterSpacing: "0.1em",
            marginBottom: "4px",
          }}
        >
          Inamore
        </h1>
        <p
          style={{
            fontFamily: "Arial, sans-serif",
            fontSize: "12px",
            color: "#6B6660",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Monterrey, Nuevo León
        </p>
      </div>

      {/* ── Tagline ── */}
      <p
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "15px",
          fontStyle: "italic",
          color: "#9A8060",
          textAlign: "center",
          maxWidth: "300px",
          lineHeight: 1.6,
          marginBottom: "36px",
        }}
      >
        Joyas para los momentos más significativos de la vida
      </p>

      {/* ── Links ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          width: "100%",
          maxWidth: "420px",
        }}
      >
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "16px 20px",
              borderRadius: "8px",
              textDecoration: "none",
              background: link.primary ? "#C9A84C" : "rgba(255,255,255,0.06)",
              border: link.primary ? "none" : "1px solid rgba(201,168,76,0.2)",
              transition: "all 0.2s",
            }}
          >
            <span
              style={{
                fontFamily: "Arial, sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                color: link.primary ? "#1A1A1A" : "#ffffff",
                letterSpacing: "0.03em",
              }}
            >
              {link.label}
            </span>
            {link.sub && (
              <span
                style={{
                  fontFamily: "Arial, sans-serif",
                  fontSize: "11px",
                  color: link.primary ? "rgba(26,26,26,0.65)" : "#6B6660",
                  marginTop: "3px",
                  letterSpacing: "0.05em",
                }}
              >
                {link.sub}
              </span>
            )}
          </a>
        ))}
      </div>

      {/* ── Divider ── */}
      <div
        style={{
          width: "60px",
          height: "1px",
          background: "linear-gradient(90deg, transparent, #C9A84C, transparent)",
          margin: "40px auto 20px",
        }}
      />

      {/* ── Footer ── */}
      <p
        style={{
          fontFamily: "Arial, sans-serif",
          fontSize: "11px",
          color: "#3A3A3A",
          textAlign: "center",
          letterSpacing: "0.1em",
          lineHeight: 1.8,
        }}
      >
        Lun–Vie 10:30–18:00 · Sáb 11:00–16:00<br />
        Av Paseo de los Leones 2737, Local 7<br />
        Cumbres 3er Sector · Monterrey, N.L.
      </p>
    </div>
  );
}
