import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { WHATSAPP_URL, MAPS_URL } from "@/lib/products";

function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer style={{ background: "var(--dark)", color: "white" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Image
              src="/images/logos/logo-light.svg"
              alt="InAmore"
              width={240}
              height={74}
              style={{ height: "52px", width: "auto", marginBottom: "20px" }}
            />
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
              Joyería fina en Monterrey. Anillos de compromiso, argollas de matrimonio y churumbelas elaboradas en oro.
            </p>
          </div>

          {/* Colecciones */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
              Colecciones
            </h3>
            <ul className="space-y-3">
              {[
                ["Solitarios", "/solitarios"],
                ["Argollas de Matrimonio", "/argollas"],
                ["Nosotros", "/nosotros"],
                ["Contacto", "/contacto"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm link-gold"
                    style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
              Encuéntranos
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm"
                  style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}
                >
                  <WhatsAppIcon size={15} />
                  <span>+52 811 678 7567</span>
                </a>
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm"
                  style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}
                >
                  <MapPin size={15} className="flex-shrink-0 mt-0.5" />
                  <span>Av Paseo de los Leones 2737-Local 7, Cumbres 3er Sector, Monterrey, N.L.</span>
                </a>
              </li>
            </ul>

            {/* Horario */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>Horario</p>
              <p className="text-sm" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
                Lun – Vie: 10:30 – 18:00<br />
                Sáb: 11:00 – 16:00<br />
                Dom: Cerrado
              </p>
            </div>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <p className="text-xs" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            © 2025 InAmore. Joyería en Monterrey, México.
          </p>
          <p className="text-xs" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            inamore.com.mx
          </p>
        </div>
      </div>
    </footer>
  );
}
