import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WHATSAPP_URL } from "@/lib/products";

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

      {/* Header */}
      <div
        className="pt-36 pb-16 px-6 text-center"
        style={{ background: "var(--warm-gray)" }}
      >
        <p className="text-xs tracking-[0.3em] uppercase mb-3 font-medium" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
          Estamos aquí para ti
        </p>
        <h1 className="text-5xl md:text-6xl font-light" style={{ fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
          Contacto
        </h1>
      </div>

      {/* Contact Info + Map */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* Info */}
          <div>
            <h2 className="text-3xl font-light mb-8" style={{ fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
              Visítanos o escríbenos
            </h2>

            <div className="space-y-8">
              {/* WhatsApp */}
              <div>
                <p className="text-xs tracking-widest uppercase font-semibold mb-2" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  WhatsApp
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-light link-gold"
                  style={{ fontFamily: "var(--font-heading)", color: "var(--dark)" }}
                >
                  +52 811 678 7567
                </a>
                <p className="text-sm mt-1" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
                  Respondemos en minutos
                </p>
              </div>

              {/* Dirección */}
              <div>
                <p className="text-xs tracking-widest uppercase font-semibold mb-2" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Ubicación
                </p>
                <p className="text-lg font-light" style={{ fontFamily: "var(--font-heading)", color: "var(--dark)" }}>
                  Av Paseo de los Leones 2737<br />
                  Local 7, Cumbres 3er Sector
                </p>
                <p className="text-sm mt-1" style={{ color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
                  64610 Monterrey, Nuevo León
                </p>
                <a
                  href="https://maps.google.com/?q=Av+Paseo+de+los+Leones+2737+Local+7+Cumbres+Monterrey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs font-semibold tracking-wider"
                  style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}
                >
                  Abrir en Google Maps →
                </a>
              </div>

              {/* Horario */}
              <div>
                <p className="text-xs tracking-widest uppercase font-semibold mb-2" style={{ color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
                  Horario
                </p>
                <div className="space-y-1" style={{ fontFamily: "var(--font-sans)" }}>
                  {[
                    ["Lunes – Viernes", "10:00 – 20:00"],
                    ["Sábado", "10:00 – 20:00"],
                    ["Domingo", "11:00 – 18:00"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between max-w-xs text-sm">
                      <span style={{ color: "var(--dark)" }}>{day}</span>
                      <span style={{ color: "var(--mid-gray)" }}>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10">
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

          {/* Google Maps Embed */}
          <div className="w-full overflow-hidden" style={{ borderRadius: "2px" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.0!2d-100.3971!3d25.7309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDQzJzUxLjIiTiAxMDDCsDIzJzUwLjAiVw!5e0!3m2!1ses!2smx!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="InAmore - Ubicación en Monterrey"
            />
          </div>
        </div>
      </section>

      {/* WhatsApp CTA strip */}
      <section className="py-16 px-6 text-center" style={{ background: "var(--dark)" }}>
        <div className="flex flex-col items-center gap-2 mb-6">
          <WhatsAppIcon size={36} />
        </div>
        <h2 className="text-3xl font-light text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>
          La forma más rápida de contactarnos
        </h2>
        <p className="text-sm mb-8 max-w-sm mx-auto" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}>
          Mándanos un mensaje por WhatsApp y te respondemos en minutos. Podemos enviarte fotos, precios y disponibilidad.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <WhatsAppIcon size={16} />
          +52 811 678 7567
        </a>
      </section>

      <Footer />
    </>
  );
}
