import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { WHATSAPP_URL, MAPS_URL } from "@/lib/products";

function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const navLinks = [
  ["Solitarios", "/solitarios"],
  ["Argollas de Matrimonio", "/argollas"],
  ["Churumbelas", "/churumbelas"],
  ["Medallas y Dijes", "/medallas"],
  ["Nosotros", "/nosotros"],
  ["Contacto", "/contacto"],
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--dark)", color: "white" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "64px 40px 32px" }}>

        {/* Grid 3 columns */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "48px", marginBottom: "48px" }}>

          {/* Brand */}
          <div>
            <Image
              src="/images/logos/logo-light.svg"
              alt="InAmore"
              width={240}
              height={74}
              style={{ height: "52px", width: "auto", marginBottom: "20px" }}
            />
            <p style={{ fontSize: "13px", lineHeight: 1.75, maxWidth: "240px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
              Joyería fina en Monterrey. Anillos de compromiso, argollas de matrimonio, churumbelas y medallas en oro.
            </p>
          </div>

          {/* Colecciones */}
          <div>
            <h3 style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "20px", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
              Colecciones
            </h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px", listStyle: "none", padding: 0, margin: 0 }}>
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    style={{ fontSize: "13px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)", textDecoration: "none" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "20px", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
              Encuéntranos
            </h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "16px", listStyle: "none", padding: 0, margin: 0 }}>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "13px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)", textDecoration: "none" }}
                >
                  <WhatsAppIcon size={14} />
                  <span>+52 811 678 7567</span>
                </a>
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "13px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)", textDecoration: "none" }}
                >
                  <MapPin size={14} style={{ flexShrink: 0, marginTop: "2px" }} />
                  <span>Av Paseo de los Leones 2737-Local 7, Cumbres 3er Sector, Monterrey, N.L.</span>
                </a>
              </li>
            </ul>

            <div style={{ marginTop: "24px" }}>
              <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "8px", color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                Horario
              </p>
              <p style={{ fontSize: "13px", lineHeight: 1.8, color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
                Lun – Vie: 10:30 – 18:00<br />
                Sáb: 11:00 – 16:00<br />
                Dom: Cerrado
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: "12px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            © 2025 InAmore. Joyería en Monterrey, México.
          </p>
          <p style={{ fontSize: "12px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            inamore.com.mx
          </p>
        </div>
      </div>
    </footer>
  );
}
