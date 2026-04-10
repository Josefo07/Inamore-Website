export type Category = "solitarios" | "argollas";

export interface Product {
  id: string;
  name: string;
  category: Category;
  image: string;       // primary image path (relative to /images/)
  image2?: string;     // alternate view
  inStock: boolean;    // "en existencia" = from linea sheet AU-201..AU-235
  material?: string;
}

// Products EN EXISTENCIA: AU-201 to AU-235 (Anillo linea sheet)
// We map these to the actual image SKUs we have
const STOCK_SKUS = new Set([
  "Z1935","Z1937","Z2732","Z2817","Z2924","Z3097C","Z3427","Z3903",
  "Z3968","Z4068","Z4348","Z4703","Z5754","Z6139BB","Z6144",
]);

// ─── SOLITARIOS (Z prefix from bodas-2) ───────────────────────────────────────
export const solitarios: Product[] = [
  { id: "Z1935",   name: "Solitario Z1935",   category: "solitarios", image: "solitarios/Z1935.png",   image2: "solitarios/Z1935_v2.png",   inStock: true  },
  { id: "Z1937",   name: "Solitario Z1937",   category: "solitarios", image: "solitarios/Z1937.png",   image2: "solitarios/Z1937_v2.png",   inStock: true  },
  { id: "Z2732",   name: "Solitario Z2732",   category: "solitarios", image: "solitarios/Z2732.png",   image2: "solitarios/Z2732_v2.png",   inStock: true  },
  { id: "Z2817",   name: "Solitario Z2817",   category: "solitarios", image: "solitarios/Z2817.png",   image2: "solitarios/Z2817_v2.png",   inStock: true  },
  { id: "Z2924",   name: "Solitario Z2924",   category: "solitarios", image: "solitarios/Z2924.png",   image2: "solitarios/Z2924_v2.png",   inStock: true  },
  { id: "Z3097C",  name: "Solitario Z3097C",  category: "solitarios", image: "solitarios/Z3097C.png",                                       inStock: true  },
  { id: "Z3427",   name: "Solitario Z3427",   category: "solitarios", image: "solitarios/Z3427.png",   image2: "solitarios/Z3427_v2.png",   inStock: true  },
  { id: "Z3903",   name: "Solitario Z3903",   category: "solitarios", image: "solitarios/Z3903.png",   image2: "solitarios/Z3903_v2.png",   inStock: true  },
  { id: "Z3968",   name: "Solitario Z3968",   category: "solitarios", image: "solitarios/Z3968.png",                                        inStock: true  },
  { id: "Z4068",   name: "Solitario Z4068",   category: "solitarios", image: "solitarios/Z4068.png",                                        inStock: true  },
  { id: "Z4348",   name: "Solitario Z4348",   category: "solitarios", image: "solitarios/Z4348.png",   image2: "solitarios/Z4348_v2.png",   inStock: true  },
  { id: "Z4703",   name: "Solitario Z4703",   category: "solitarios", image: "solitarios/Z4703.png",   image2: "solitarios/Z4703_v2.png",   inStock: true  },
  { id: "Z5754",   name: "Solitario Z5754",   category: "solitarios", image: "solitarios/Z5754.png",   image2: "solitarios/Z5754_v2.png",   inStock: true  },
  { id: "Z6139BB", name: "Solitario Z6139BB", category: "solitarios", image: "solitarios/Z6139BB.png",                                      inStock: true  },
  { id: "Z6144",   name: "Solitario Z6144",   category: "solitarios", image: "solitarios/Z6144.png",                                        inStock: true  },
];

// ─── ARGOLLAS DE MATRIMONIO (eternidad A4xxx + fonelli B prefix) ───────────────
export const argollas: Product[] = [
  // Eternidad
  { id: "A4988",    name: "Argolla A4988",    category: "argollas", image: "argollas/A4988.png",    inStock: false },
  { id: "A4991",    name: "Argolla A4991",    category: "argollas", image: "argollas/A4991.png",    image2: "argollas/A4991GD.png",   inStock: false },
  { id: "A4992",    name: "Argolla A4992",    category: "argollas", image: "argollas/A4992.png",    image2: "argollas/A4992B.png",    inStock: false },
  { id: "A4993",    name: "Argolla A4993",    category: "argollas", image: "argollas/A4993.png",    image2: "argollas/A4993B.png",    inStock: false },
  { id: "A4994",    name: "Argolla A4994",    category: "argollas", image: "argollas/A4994.png",    image2: "argollas/A4994EN.png",   inStock: false },
  { id: "A4995",    name: "Argolla A4995",    category: "argollas", image: "argollas/A4995.png",    inStock: false },
  { id: "A4996",    name: "Argolla A4996",    category: "argollas", image: "argollas/A4996.png",    inStock: false },
  { id: "A4997",    name: "Argolla A4997",    category: "argollas", image: "argollas/A4997.png",    inStock: false },
  { id: "A4998",    name: "Argolla A4998",    category: "argollas", image: "argollas/A4998.png",    inStock: false },
  { id: "A4999",    name: "Argolla A4999",    category: "argollas", image: "argollas/A4999.png",    inStock: false },
  // Fonelli
  { id: "B03304",   name: "Churumbela B03304", category: "argollas", image: "argollas/B03304.png",   image2: "argollas/B03304_v2.png", inStock: false },
  { id: "B03306",   name: "Churumbela B03306", category: "argollas", image: "argollas/B03306.png",   image2: "argollas/B03306_v2.png", inStock: false },
  { id: "B03474",   name: "Churumbela B03474", category: "argollas", image: "argollas/B03474.png",   image2: "argollas/B03474_v2.png", inStock: false },
  { id: "B03476",   name: "Churumbela B03476", category: "argollas", image: "argollas/B03476.png",   image2: "argollas/B03476_v2.png", inStock: false },
  { id: "B03724",   name: "Banda B03724",      category: "argollas", image: "argollas/B03724.png",   image2: "argollas/B03724_v2.png", inStock: false },
  { id: "B03726",   name: "Banda B03726",      category: "argollas", image: "argollas/B03726.png",   image2: "argollas/B03726_v2.png", inStock: false },
  { id: "B03734",   name: "Banda B03734",      category: "argollas", image: "argollas/B03734.png",   image2: "argollas/B03734_v2.png", inStock: false },
  { id: "B03736",   name: "Banda B03736",      category: "argollas", image: "argollas/B03736.png",   image2: "argollas/B03736_v2.png", inStock: false },
  { id: "B16146",   name: "Argolla B16146",    category: "argollas", image: "argollas/B16146.png",   image2: "argollas/B16146_v2.png", inStock: false },
  { id: "B18455",   name: "Argolla B18455",    category: "argollas", image: "argollas/B18455.png",   image2: "argollas/B18455_v2.png", inStock: false },
  { id: "B18514",   name: "Argolla B18514",    category: "argollas", image: "argollas/B18514.png",   image2: "argollas/B18514_v2.png", inStock: false },
  { id: "B25726",   name: "Argolla B25726",    category: "argollas", image: "argollas/B25726.png",   image2: "argollas/B25726_v2.png", inStock: false },
  { id: "B25984",   name: "Argolla B25984",    category: "argollas", image: "argollas/B25984.png",   image2: "argollas/B25984_v2.png", inStock: false },
  { id: "B25986",   name: "Argolla B25986",    category: "argollas", image: "argollas/B25986.png",   image2: "argollas/B25986_v2.png", inStock: false },
  { id: "B26325",   name: "Argolla B26325",    category: "argollas", image: "argollas/B26325.png",   image2: "argollas/B26325_v2.png", inStock: false },
  { id: "B60503",   name: "Argolla B60503",    category: "argollas", image: "argollas/B60503.png",   image2: "argollas/B60503_v2.png", inStock: false },
  { id: "B60504",   name: "Argolla B60504",    category: "argollas", image: "argollas/B60504.png",   image2: "argollas/B60504_v2.png", inStock: false },
  { id: "B60505",   name: "Argolla B60505",    category: "argollas", image: "argollas/B60505.png",   inStock: false },
  { id: "B60506",   name: "Argolla B60506",    category: "argollas", image: "argollas/B60506.png",   image2: "argollas/B60506_v2.png", inStock: false },
  { id: "B60554",   name: "Argolla B60554",    category: "argollas", image: "argollas/B60554.png",   image2: "argollas/B60554_v2.png", inStock: false },
  { id: "B60556",   name: "Argolla B60556",    category: "argollas", image: "argollas/B60556.png",   image2: "argollas/B60556_v2.png", inStock: false },
  { id: "B90494",   name: "Argolla B90494",    category: "argollas", image: "argollas/B90494.png",   image2: "argollas/B90494_v2.png", inStock: false },
  { id: "B90496",   name: "Argolla B90496",    category: "argollas", image: "argollas/B90496.png",   image2: "argollas/B90496_v2.png", inStock: false },
  { id: "B92534",   name: "Argolla B92534",    category: "argollas", image: "argollas/B92534.png",   image2: "argollas/B92534_v2.png", inStock: false },
  { id: "B92536",   name: "Argolla B92536",    category: "argollas", image: "argollas/B92536.png",   image2: "argollas/B92536_v2.png", inStock: false },
  { id: "B9437",    name: "Argolla B9437",     category: "argollas", image: "argollas/B9437.png",    image2: "argollas/B9437_v2.png",  inStock: false },
];

export const allProducts: Product[] = [...solitarios, ...argollas];

export const WHATSAPP = "528116787567";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;

export function buildWAMessage(product: Product): string {
  return encodeURIComponent(
    `Hola, vi el producto *${product.name}* en su página y me gustaría obtener más información. ¿Podrían ayudarme?`
  );
}
