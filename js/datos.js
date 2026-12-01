const USUARIO_DEMO = { user: "demo", clave: "1234" };

// n=nombre, e=emoji, k=kcal, c=carbohidratos(g), p=proteína(g), g=grasa(g), f=comida rápida, v=vegetal/fruta
const ALIMENTOS = [
  { n: "Hamburguesa doble", e: "🍔", k: 540, c: 40, p: 30, g: 28, f: true, cat: "Comida rápida" },
  { n: "Papas fritas", e: "🍟", k: 365, c: 48, p: 4, g: 17, f: true, cat: "Comida rápida" },
  { n: "Pizza (porción)", e: "🍕", k: 285, c: 36, p: 12, g: 10, f: true, cat: "Comida rápida" },
  { n: "Hot dog", e: "🌭", k: 300, c: 24, p: 11, g: 18, f: true, cat: "Comida rápida" },
  { n: "Gaseosa 500 ml", e: "🥤", k: 210, c: 53, p: 0, g: 0, f: true, cat: "Bebidas" },
  { n: "Pollo frito (2 piezas)", e: "🍗", k: 420, c: 18, p: 32, g: 26, f: true, cat: "Comida rápida" },
  { n: "Ensalada mixta", e: "🥗", k: 120, c: 12, p: 4, g: 6, v: true, cat: "Frutas y verduras" },
  { n: "Jugo natural", e: "🍹", k: 110, c: 26, p: 1, g: 0, v: true, cat: "Bebidas" },
  { n: "Manzana", e: "🍎", k: 95, c: 25, p: 0, g: 0, v: true, cat: "Frutas y verduras" },
  { n: "Plátano", e: "🍌", k: 105, c: 27, p: 1, g: 0, v: true, cat: "Frutas y verduras" },
  { n: "Brócoli al vapor", e: "🥦", k: 55, c: 11, p: 4, g: 1, v: true, cat: "Frutas y verduras" },
  { n: "Arroz con pollo", e: "🍛", k: 450, c: 55, p: 28, g: 12, cat: "Platos caseros" },
  { n: "Huevo cocido", e: "🥚", k: 78, c: 1, p: 6, g: 5, cat: "Proteínas" },
  { n: "Avena con leche", e: "🥣", k: 250, c: 38, p: 10, g: 6, cat: "Desayunos" },
  { n: "Pescado a la plancha", e: "🐟", k: 220, c: 0, p: 30, g: 10, cat: "Proteínas" },
  { n: "Sopa de verduras", e: "🍲", k: 90, c: 14, p: 4, g: 2, v: true, cat: "Platos caseros" }
];