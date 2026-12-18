import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST /api/blend", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1913", porta: port });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as
      { blend: string };
    assert.equal(demo.blend, "garam_masala");
    const res = await fetch("http://127.0.0.1:" + port + "/api/blend", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ blend: "zaatar", total_g: 55, heat: 3 }),
    });
    const body = await res.json() as { ingredients: Record<string, number> };
    assert.equal(body.ingredients.thyme, 20);
  } finally {
    server.close();
  }
});
