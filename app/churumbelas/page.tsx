import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { churumbelas, WHATSAPP_URL } from "@/lib/products";

export const metadata: Metadata = {
  title: "Churumbelas | InAmore Joyería Monterrey",
  description: "Churumbelas y bandas en oro amarillo, blanco y bicolor. Clásico mexicano elaborado con la mejor calidad en Monterrey.",
};

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ChurumbelasPage() {
  return (
    <>
      <Header />

      {/* Page Header */}
      <div style={{ paddingTop: "140px", paddingBottom: "60px", paddingLeft: "24px", paddingRight: "24px", textAlign: "center", background: "linear-gradient(135deg, #F0EAE4 0%, #E8DFDA 100%)" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px", fontWeight: 600, color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
          Clásico Mexicano
        </p>
        <h1 style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 300, marginBottom: "16px", fontFamily: "var(--font-heading)", color: "var(--dark)", lineHeight: 1.1 }}>
          Churumbelas
        </h1>
        <p style={{ fontSize: "14px", maxWidth: "420px", margin: "0 auto", lineHeight: 1.7, color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
          Bandas lisas y con detalle elaboradas en oro amarillo, oro blanco y bicolor. Una joya clásica que nunca pasa de moda.
        </p>
        <p style={{ marginTop: "8px", fontSize: "12px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
          {churumbelas.length} modelos disponibles
        </p>
      </div>

      {/* Divider */}
      <div style={{ padding: "8px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div className="divider-gold">
          <span style={{ fontSize: "12px", letterSpacing: "0.2em", color: "var(--gold)" }}>✦</span>
        </div>
      </div>

      {/* Product Grid */}
      <section style={{ padding: "40px 40px 60px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ marginBottom: "28px", display: "flex", alignItems: "center", gap: "12px" }}>
          <span className="badge-stock">Producto de Línea</span>
          <span style={{ fontSize: "12px", color: "var(--mid-gray)", fontFamily: "var(--font-sans)" }}>
            = disponible para entrega inmediata en tienda
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "28px" }}>
          {churumbelas.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* CTA Strip */}
      <section style={{ padding: "64px 24px", textAlign: "center", background: "var(--dark)" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px", fontWeight: 600, color: "var(--gold)", fontFamily: "var(--font-sans)" }}>
          ¿No encuentras lo que buscas?
        </p>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 300, color: "white", marginBottom: "16px", fontFamily: "var(--font-heading)" }}>
          Te ayudamos a encontrar tu churumbela ideal
        </h2>
        <p style={{ fontSize: "14px", marginBottom: "32px", maxWidth: "400px", margin: "0 auto 32px", lineHeight: 1.7, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}>
          Contáctanos por WhatsApp o visítanos en Cumbres, Monterrey. Sin compromiso.
        </p>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
          <WhatsAppIcon />
          Hablar con un asesor
        </a>
      </section>

      <Footer />
    </>
  );
}
