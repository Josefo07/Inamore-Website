export type Category = "solitarios" | "argollas";

export interface Product {
  id: string;
  name: string;
  category: Category;
  image: string;
  inStock: boolean; // true = "Producto de Línea"
}

// ─── SOLITARIOS ────────────────────────────────────────────────────────────────
// Names are descriptive — factory codes are NOT displayed
export const solitarios: Product[] = [
  { id: "S01", name: "Solitario Corazón",      category: "solitarios", image: "solitarios/Z2732.png",  inStock: true  },
  { id: "S02", name: "Solitario Clásico",       category: "solitarios", image: "solitarios/Z2924.png",  inStock: true  },
  { id: "S03", name: "Solitario Corona",        category: "solitarios", image: "solitarios/Z3097C.png", inStock: true  },
  { id: "S04", name: "Solitario Pavé",          category: "solitarios", image: "solitarios/Z3427.png",  inStock: true  },
  { id: "S05", name: "Solitario Marquesa",      category: "solitarios", image: "solitarios/Z3903.png",  inStock: true  },
  { id: "S06", name: "Solitario Diamante",      category: "solitarios", image: "solitarios/Z4348.png",  inStock: true  },
  { id: "S07", name: "Solitario Royal",         category: "solitarios", image: "solitarios/Z4703.png",  inStock: true  },
];

// ─── ARGOLLAS DE MATRIMONIO ────────────────────────────────────────────────────
// Only proper wedding bands, argollas and churumbelas
export const argollas: Product[] = [
  // Bandas lisas
  { id: "A01", name: "Argolla Lisa Oro",        category: "argollas", image: "solitarios/Z3968.png",  inStock: true  },
  { id: "A02", name: "Argolla Lisa Bicolor",    category: "argollas", image: "solitarios/Z4068.png",  inStock: true  },
  // Eternidad
  { id: "A03", name: "Argolla Eternidad",       category: "argollas", image: "argollas/A4988.png",    inStock: false },
  { id: "A04", name: "Argolla Eternidad Gold",  category: "argollas", image: "argollas/A4991.png",    inStock: false },
  { id: "A05", name: "Argolla Tres Piedras",    category: "argollas", image: "argollas/A4994.png",    inStock: false },
  { id: "A06", name: "Argolla Diamante",        category: "argollas", image: "argollas/A4996.png",    inStock: false },
  { id: "A07", name: "Argolla Clásica",         category: "argollas", image: "argollas/A4997.png",    inStock: false },
  { id: "A08", name: "Argolla Elegante",        category: "argollas", image: "argollas/A4998.png",    inStock: false },
  { id: "A09", name: "Argolla Premium",         category: "argollas", image: "argollas/A4999.png",    inStock: false },
  // Churumbelas Fonelli
  { id: "A10", name: "Churumbela Clásica",      category: "argollas", image: "argollas/B03304.png",   inStock: false },
  { id: "A11", name: "Churumbela Slim",         category: "argollas", image: "argollas/B03306.png",   inStock: false },
  { id: "A12", name: "Churumbela Bicolor",      category: "argollas", image: "argollas/B03474.png",   inStock: false },
  { id: "A13", name: "Churumbela Doble",        category: "argollas", image: "argollas/B03476.png",   inStock: false },
  // Bandas Fonelli
  { id: "A14", name: "Banda Clásica Oro",       category: "argollas", image: "argollas/B03724.png",   inStock: false },
  { id: "A15", name: "Banda Diamantada",        category: "argollas", image: "argollas/B03726.png",   inStock: false },
  { id: "A16", name: "Banda Satinada",          category: "argollas", image: "argollas/B03734.png",   inStock: false },
  { id: "A17", name: "Banda Lisa Premium",      category: "argollas", image: "argollas/B03736.png",   inStock: false },
  { id: "A18", name: "Argolla Fonelli Classic", category: "argollas", image: "argollas/B16146.png",   inStock: false },
  { id: "A19", name: "Argolla Fonelli Oro",     category: "argollas", image: "argollas/B18455.png",   inStock: false },
  { id: "A20", name: "Argolla Fonelli Plata",   category: "argollas", image: "argollas/B18514.png",   inStock: false },
  { id: "A21", name: "Argolla Bicolor Slim",    category: "argollas", image: "argollas/B25726.png",   inStock: false },
  { id: "A22", name: "Argolla Bicolor Wide",    category: "argollas", image: "argollas/B25984.png",   inStock: false },
  { id: "A23", name: "Argolla Brillante",       category: "argollas", image: "argollas/B25986.png",   inStock: false },
  { id: "A24", name: "Argolla Texturizada",     category: "argollas", image: "argollas/B26325.png",   inStock: false },
  { id: "A25", name: "Argolla Media Caña",      category: "argollas", image: "argollas/B60503.png",   inStock: false },
  { id: "A26", name: "Argolla Cuadrada",        category: "argollas", image: "argollas/B60504.png",   inStock: false },
  { id: "A27", name: "Argolla Estriada",        category: "argollas", image: "argollas/B60505.png",   inStock: false },
  { id: "A28", name: "Argolla Redonda Slim",    category: "argollas", image: "argollas/B60506.png",   inStock: false },
  { id: "A29", name: "Argolla Milgrain",        category: "argollas", image: "argollas/B60554.png",   inStock: false },
  { id: "A30", name: "Argolla Pavé Band",       category: "argollas", image: "argollas/B60556.png",   inStock: false },
  { id: "A31", name: "Argolla Men Classic",     category: "argollas", image: "argollas/B90494.png",   inStock: false },
  { id: "A32", name: "Argolla Men Premium",     category: "argollas", image: "argollas/B90496.png",   inStock: false },
  { id: "A33", name: "Argolla Satinada Duo",    category: "argollas", image: "argollas/B92534.png",   inStock: false },
  { id: "A34", name: "Argolla Pulida Duo",      category: "argollas", image: "argollas/B92536.png",   inStock: false },
  { id: "A35", name: "Argolla Eterna",          category: "argollas", image: "argollas/B9437.png",    inStock: false },
];

export const allProducts: Product[] = [...solitarios, ...argollas];

export const WHATSAPP = "528116787567";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;
export const MAPS_URL = "https://share.google/GYIgenqF17Y4dJaUQ";

export function buildWAMessage(product: Product): string {
  return encodeURIComponent(
    `Hola, me interesa el modelo *${product.name}* que vi en su página. ¿Me pueden dar más información y precio?`
  );
}
