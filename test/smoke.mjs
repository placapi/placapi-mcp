// Prueba de humo: arranca dist/index.js por stdio con el cliente oficial del SDK.
//
//   npm test                 sin red: lista, sin key, y contra un servidor HTTP local de prueba
//   SMOKE_LIVE=1 npm test    además llama a placapi.com con una key inválida (espera 401, no gasta)

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import assert from "node:assert/strict";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const SERVER = fileURLToPath(new URL("../dist/index.js", import.meta.url));
const README = fileURLToPath(new URL("../README.md", import.meta.url));
const FAKE_KEY = "pk_test_SMOKE_no_es_una_key_real";
const FORBIDDEN = /gratis|free tier|\bfree\b|convenio/i;

let failures = 0;
async function check(name, fn) {
  try {
    await fn();
    console.log(`ok   ${name}`);
  } catch (err) {
    failures++;
    console.log(`FAIL ${name}\n     ${err?.message ?? err}`);
  }
}

async function connect(env) {
  const transport = new StdioClientTransport({ command: process.execPath, args: [SERVER], env, stderr: "pipe" });
  let stderr = "";
  transport.stderr?.on("data", (d) => (stderr += d));
  const client = new Client({ name: "placapi-mcp-smoke", version: "0.0.0" });
  await client.connect(transport);
  return { client, stderr: () => stderr };
}

const text = (res) => res.content.map((c) => c.text).join("\n");

// ---------------------------------------------------------------------------------------------
// 1. Sin key: el listado funciona y las llamadas explican cómo conseguirla.

const noKey = await connect({});
const { tools } = await noKey.client.listTools();

await check(`tools/list devuelve ${tools.length} herramientas`, () => {
  assert.ok(tools.length >= 80, `solo ${tools.length}`);
});
await check("nombres snake_case, únicos, <= 64 y con prefijo de país", () => {
  const seen = new Set();
  for (const t of tools) {
    assert.match(t.name, /^(colombia|peru|chile|mexico|ecuador|brasil|internacional)_[a-z0-9_]+$/, t.name);
    assert.ok(t.name.length <= 64, t.name);
    assert.ok(!seen.has(t.name), `repetido: ${t.name}`);
    seen.add(t.name);
  }
});
await check("cada herramienta trae inputSchema de objeto y su costo en créditos", () => {
  for (const t of tools) {
    assert.equal(t.inputSchema.type, "object", t.name);
    assert.match(t.description, /Cuesta \d+ cr[ée]ditos? por consulta con datos\.$/, t.name);
    assert.match(t.description, /^PlacApi: \S/, t.name);
    assert.equal(t.annotations?.readOnlyHint, true, t.name);
  }
});
await check("INTERPOL expone la referencia REST y admite uno o ambos campos de nombre", () => {
  const t = tools.find((tool) => tool.name === "internacional_notificaciones_rojas_interpol");
  assert.ok(t?.description.includes("https://placapi.com/docs/notificaciones-internacionales"));
  assert.deepEqual(t.inputSchema.anyOf, [{ required: ["nombres"] }, { required: ["apellidos"] }]);
});
await check("ningún texto dice gratis, free tier ni convenio (descripciones, parámetros y README)", async () => {
  const all = JSON.stringify(tools);
  assert.doesNotMatch(all, FORBIDDEN, all.match(FORBIDDEN)?.[0]);
  const readme = await readFile(README, "utf8");
  assert.doesNotMatch(readme, FORBIDDEN, readme.match(FORBIDDEN)?.[0]);
});
await check("sin PLACAPI_API_KEY la herramienta responde un error claro", async () => {
  const res = await noKey.client.callTool({ name: "colombia_multas_simit", arguments: { placa: "ABC123" } });
  assert.equal(res.isError, true);
  assert.match(text(res), /PLACAPI_API_KEY/);
  assert.match(text(res), /https:\/\/placapi\.com\/integracion/);
});
await check("una herramienta inexistente es un error de protocolo", async () => {
  await assert.rejects(noKey.client.callTool({ name: "no_existe", arguments: {} }), /desconocida/);
});
await noKey.client.close();

// ---------------------------------------------------------------------------------------------
// 2. Contra un servidor HTTP local: la petición sale bien formada y la respuesta vuelve intacta.

const requests = [];
const BODY_200 = '{"status":"ok","data":{"placa":"ABC123","multas":[]},"mode":"live"}';
const BODY_402 = '{"error":"Sin créditos suficientes.","code":"no_credits","costo":1,"saldo":0,"comprar":"https://placapi.com/comprar"}';
const BODY_429 = '{"error":"Demasiadas consultas.","code":"rate_limited"}';
const mock = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (c) => (raw += c));
  req.on("end", () => {
    requests.push({ method: req.method, url: req.url, headers: req.headers, body: raw });
    const reply = (status, body, headers = {}) => {
      res.writeHead(status, { "content-type": "application/json", ...headers });
      res.end(body);
    };
    if (req.url === "/api/multas") return reply(200, BODY_200);
    if (req.url === "/api/consulta-placa") return reply(402, BODY_402);
    if (req.url === "/api/pico-y-placa") return reply(429, BODY_429, { "retry-after": "7" });
    reply(404, '{"error":"no encontrado"}');
  });
});
await new Promise((r) => mock.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${mock.address().port}/api`;

const withKey = await connect({ PLACAPI_API_KEY: FAKE_KEY, PLACAPI_BASE_URL: base });

await check("200: POST JSON con x-api-key y el JSON de la API devuelto tal cual", async () => {
  const args = { placa: "ABC123", docType: "CC", docNumber: "1020304050" };
  const res = await withKey.client.callTool({ name: "colombia_multas_simit", arguments: args });
  assert.notEqual(res.isError, true);
  assert.equal(text(res), BODY_200);
  const r = requests.at(-1);
  assert.equal(r.method, "POST");
  assert.equal(r.url, "/api/multas");
  assert.equal(r.headers["x-api-key"], FAKE_KEY);
  assert.equal(r.headers["content-type"], "application/json");
  assert.match(r.headers["user-agent"], /^placapi-mcp\//);
  assert.deepEqual(JSON.parse(r.body), args);
});
await check("402: status y cuerpo intacto (costo, saldo, comprar)", async () => {
  const res = await withKey.client.callTool({ name: "colombia_ficha_runt_soat_tecnomecanica_por_placa", arguments: { placa: "ABC123" } });
  assert.equal(res.isError, true);
  assert.equal(text(res), `HTTP 402\n${BODY_402}`);
});
await check("429: status con Retry-After y cuerpo", async () => {
  const res = await withKey.client.callTool({ name: "colombia_pico_y_placa", arguments: { ciudad: "Bogotá" } });
  assert.equal(res.isError, true);
  assert.equal(text(res), `HTTP 429 (Retry-After: 7)\n${BODY_429}`);
});
await check("la key nunca aparece en stderr", () => {
  assert.ok(!withKey.stderr().includes(FAKE_KEY));
});
await withKey.client.close();
mock.close();

// ---------------------------------------------------------------------------------------------
// 3. PLACAPI_TOOLS filtra el listado.

const onlyPeru = await connect({ PLACAPI_TOOLS: "peru" });
await check("PLACAPI_TOOLS=peru deja solo las de Perú", async () => {
  const { tools: list } = await onlyPeru.client.listTools();
  assert.ok(list.length > 0 && list.every((t) => t.name.startsWith("peru_")), list.map((t) => t.name).join(","));
});
await onlyPeru.client.close();

// ---------------------------------------------------------------------------------------------
// 4. Opcional, contra producción con una key inválida: debe volver el 401 de la API.

if (process.env.SMOKE_LIVE === "1") {
  const live = await connect({ PLACAPI_API_KEY: FAKE_KEY });
  await check("producción con key inválida responde 401 con el cuerpo de la API", async () => {
    const res = await live.client.callTool({ name: "colombia_pico_y_placa", arguments: { ciudad: "Bogotá" } });
    assert.equal(res.isError, true);
    assert.match(text(res), /^HTTP 401\n\{.*"code":"unauthorized".*\}$/s);
    console.log(`     ${text(res).replace(/\n/g, " ")}`);
  });
  await live.client.close();
}

console.log(failures ? `\n${failures} prueba(s) fallaron` : "\ntodo bien");
process.exit(failures ? 1 : 0);
