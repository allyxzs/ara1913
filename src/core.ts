// Spice Blend Builder core: blends by cuisine, heat and aroma balance.
export interface BlendInput { blend: string; total_g: number; heat: number }
export interface BlendResult {
  blend: string; total_g: number; ingredients: Record<string, number>;
  heat_score: number; aroma_score: number; tsp_per_dish: number;
  storage_months: number; warnings: string[];
}

interface BlendSpec {
  parts: Record<string, number>; hot: string | null; storage: number; toast: boolean;
}

const BLENDS: Record<string, BlendSpec> = {
  garam_masala: { hot: "black_pepper", storage: 6, toast: true, parts: {
    cumin: 3, coriander: 3, cardamom: 2, cinnamon: 2, black_pepper: 1, cloves: 0.5, nutmeg: 0.5 } },
  ras_el_hanout: { hot: "black_pepper", storage: 6, toast: true, parts: {
    cumin: 2, coriander: 2, cinnamon: 2, ginger: 2, turmeric: 1, cardamom: 1, black_pepper: 1, nutmeg: 0.5 } },
  cajun: { hot: "cayenne", storage: 6, toast: false, parts: {
    paprika: 4, garlic: 2, onion: 2, oregano: 1, thyme: 1, black_pepper: 1, cayenne: 1 } },
  shichimi: { hot: "chili", storage: 4, toast: false, parts: {
    chili: 3, sansho: 2, orange_peel: 2, sesame: 2, ginger: 1, nori: 1, poppy: 1 } },
  berbere: { hot: "chili", storage: 6, toast: true, parts: {
    chili: 4, paprika: 3, fenugreek: 1, coriander: 1, cumin: 1, cardamom: 1, cloves: 0.5, cinnamon: 0.5 } },
  zaatar: { hot: null, storage: 6, toast: false, parts: {
    thyme: 4, sesame: 3, sumac: 3, salt: 1 } },
};

const HEAT_FACTOR = [0.25, 0.5, 1, 1.75, 2.5];

export function demoInput(): BlendInput {
  return { blend: "garam_masala", total_g: 60, heat: 3 };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function buildBlend(input: BlendInput): BlendResult {
  const spec = BLENDS[input.blend];
  if (!spec) throw new Error("unknown blend: " + input.blend);
  if (!(input.total_g > 0) || input.total_g > 5000) throw new Error("total_g must be in (0, 5000]");
  if (!Number.isInteger(input.heat) || input.heat < 1 || input.heat > 5)
    throw new Error("heat must be an integer in [1, 5]");
  const parts: Record<string, number> = { ...spec.parts };
  if (spec.hot) parts[spec.hot] = parts[spec.hot] * HEAT_FACTOR[input.heat - 1];
  const totalParts = Object.values(parts).reduce((s, v) => s + v, 0);
  const ingredients: Record<string, number> = {};
  let assigned = 0;
  for (const [name, p] of Object.entries(parts)) {
    ingredients[name] = round1(input.total_g * p / totalParts);
    assigned += ingredients[name];
  }
  // Fix rounding drift on the largest ingredient so the jar sums exactly.
  const largest = Object.keys(ingredients).reduce((m, k) =>
    ingredients[k] > ingredients[m] ? k : m, Object.keys(ingredients)[0]);
  ingredients[largest] = round1(ingredients[largest] + (input.total_g - assigned));
  const hotShare = spec.hot ? ingredients[spec.hot] / input.total_g : 0;
  const heatScore = spec.hot ? round1(Math.min(10, hotShare * 40 * (input.heat / 3))) : 0;
  let aroma = Math.min(9.8, Object.keys(parts).length * 1.05);
  if (input.heat >= 5 && spec.hot) aroma -= 0.5;
  const warnings: string[] = [];
  if (input.heat >= 5 && spec.hot) warnings.push("very_hot");
  if (!spec.hot) warnings.push("no_heat");
  if (spec.toast) warnings.push("toast");
  return {
    blend: input.blend, total_g: input.total_g, ingredients,
    heat_score: heatScore, aroma_score: round1(aroma),
    tsp_per_dish: !spec.hot ? 3 : input.heat >= 4 ? 1 : 2,
    storage_months: spec.storage, warnings,
  };
}
