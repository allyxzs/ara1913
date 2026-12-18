import { test } from "node:test";
import assert from "node:assert/strict";
import { buildBlend, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo garam masala 60 g heat 3", () => {
  const r = buildBlend(demoInput());
  assert.equal(r.ingredients.cumin, 15);
  assert.equal(r.ingredients.black_pepper, 5);
  assert.equal(r.ingredients.cloves, 2.5);
  const sum = Object.values(r.ingredients).reduce((s, v) => s + v, 0);
  assert.ok(Math.abs(sum - 60) < 0.001);
  assert.deepEqual(r.warnings, ["toast"]);
});

test("heat scales the hot ingredient", () => {
  const mild = buildBlend({ blend: "cajun", total_g: 120, heat: 1 });
  const hot = buildBlend({ blend: "cajun", total_g: 120, heat: 5 });
  assert.ok(hot.ingredients.cayenne > mild.ingredients.cayenne * 4);
  assert.ok(hot.heat_score > mild.heat_score);
  assert.ok(hot.warnings.includes("very_hot"));
  assert.equal(hot.tsp_per_dish, 1);
});

test("zaatar has no heat", () => {
  const r = buildBlend({ blend: "zaatar", total_g: 55, heat: 5 });
  assert.equal(r.heat_score, 0);
  assert.ok(r.warnings.includes("no_heat"));
  assert.equal(r.ingredients.thyme, 20);
});

test("validation", () => {
  assert.throws(() => buildBlend({ blend: "curry", total_g: 60, heat: 3 }));
  assert.throws(() => buildBlend({ blend: "cajun", total_g: 0, heat: 3 }));
  assert.throws(() => buildBlend({ blend: "cajun", total_g: 60, heat: 6 }));
  assert.throws(() => buildBlend({ blend: "cajun", total_g: 60, heat: 2.5 }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
