#!/usr/bin/env node
// Genera las herramientas MCP a partir del OpenAPI público de PlacApi.
//
//   node scripts/generate.mjs           usa el openapi.json versionado (sin red)
//   node scripts/generate.mjs --fetch   descarga https://placapi.com/openapi.json antes
//
// Escribe src/tools.generated.ts (lo que sirve el servidor) y la tabla de herramientas del
// README. Sin dependencias: solo Node >= 18.

import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TOOL_NAMES, GROUP_OVERRIDES, COUNTRY_BY_SUFFIX, COUNTRIES } from "./tool-names.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OPENAPI_URL = "https://placapi.com/openapi.json";
const OPENAPI_FILE = path.join(ROOT, "openapi.json");
const OUT_FILE = path.join(ROOT, "src", "tools.generated.ts");
const README_FILE = path.join(ROOT, "README.md");
const PACKAGE_FILE = path.join(ROOT, "package.json");

// Largo de las descripciones. El OpenAPI trae ~150.000 caracteres de texto entre operaciones y
// parámetros; entero, se comería el contexto del agente. Se toman las primeras frases completas.
const DESC_MAX = 750;
const DESC_MIN = 240;
const PROP_MAX = 260;

// Frases del OpenAPI que no pasan a un texto público del MCP.
const DROP_SENTENCE = [
  /gratis/i,
  /\bfree\b/i,
  /convenio/i,
  /salidas? de red/i,
  /sandbox/i,
  /captcha/i,
  /\b\d+\.\d+\.\d+\b/, // versiones internas de la API que no se pudieron limpiar
  // El costo en créditos se agrega una sola vez, al final, desde x-credits.
  /^Costo:/i,
  /^Cuesta \d+ cr[ée]ditos?\.$/i,
  /^Cuesta \d+ cr[ée]ditos? por consulta con datos/i,
];

const ABBREVIATIONS = new Set(["p", "ej", "etc", "núm", "nro", "art", "aprox", "vs", "ee", "uu", "sr", "sra", "dr", "min"]);

function fail(msg) {
  console.error(`generate: ${msg}`);
  process.exit(1);
}

async function loadSpec() {
  if (process.argv.includes("--fetch")) {
    const res = await fetch(OPENAPI_URL, { headers: { accept: "application/json" } });
    if (!res.ok) fail(`${OPENAPI_URL} respondió ${res.status}`);
    const spec = await res.json();
    if (typeof spec.openapi !== "string" || !spec.paths) fail("lo descargado no parece un OpenAPI");
    await writeFile(OPENAPI_FILE, JSON.stringify(spec, null, 2) + "\n");
    console.log(`openapi.json actualizado desde ${OPENAPI_URL}`);
    return spec;
  }
  return JSON.parse(await readFile(OPENAPI_FILE, "utf8"));
}

// ---------------------------------------------------------------------------------------------
// Texto

function splitSentences(text) {
  const out = [];
  const re = /[.!?](?=\s+[A-ZÁÉÍÓÚÑ¿¡«"`(\[])/gu;
  let start = 0;
  let m;
  while ((m = re.exec(text))) {
    const chunk = text.slice(start, m.index);
    const lastWord = (chunk.match(/([\p{L}]+)$/u)?.[1] ?? "").toLowerCase();
    if (ABBREVIATIONS.has(lastWord)) continue;
    const opened = (chunk.match(/[(\[]/g) ?? []).length - (chunk.match(/[)\]]/g) ?? []).length;
    if (opened > 0) continue; // no cortar dentro de un paréntesis
    out.push(text.slice(start, m.index + 1).trim());
    start = m.index + 1;
  }
  out.push(text.slice(start).trim());
  return out.filter(Boolean);
}

function makeCleaner(pathToTool) {
  return (text) =>
    String(text ?? "")
      .replace(/\*\*/g, "")
      .replace(/\bde regalo\b/g, "además")
      // «Desde 0.80.0 trae…» -> «Trae…»: la versión interna no le dice nada al agente.
      .replace(/\bDesde (?:la )?\d+\.\d+\.\d+,?\s+(\p{L})/gu, (_, c) => c.toUpperCase())
      .replace(/[⚠ℹ]\uFE0F?\s*/gu, "")
      // Una referencia a otro endpoint se vuelve el nombre de la herramienta que lo cubre.
      .replace(/`?\/api(\/[a-z0-9][a-z0-9\-\/]*[a-z0-9])`?/g, (all, p) =>
        pathToTool.has(p) ? `\`${pathToTool.get(p)}\`` : all,
      )
      .replace(/(^|[\s(])\/docs\//g, "$1https://placapi.com/docs/")
      .replace(/\s+/g, " ")
      .trim();
}

function summarize(text, clean, max, min) {
  const sentences = splitSentences(clean(text)).filter((s) => !DROP_SENTENCE.some((r) => r.test(s)));
  const out = [];
  let len = 0;
  for (const s of sentences) {
    if (out.length === 0 || len < min || len + 1 + s.length <= max) {
      out.push(s);
      len += s.length + 1;
    } else break;
  }
  return out.join(" ");
}

function stripAccents(s) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function credits(n) {
  if (typeof n !== "number") return "";
  return `Cuesta ${n} ${n === 1 ? "crédito" : "créditos"} por consulta con datos.`;
}

// ---------------------------------------------------------------------------------------------
// Esquemas

function resolveRef(spec, ref) {
  if (!ref.startsWith("#/")) fail(`$ref externo no soportado: ${ref}`);
  let node = spec;
  for (const part of ref.slice(2).split("/")) {
    node = node?.[part.replace(/~1/g, "/").replace(/~0/g, "~")];
    if (node === undefined) fail(`$ref sin destino: ${ref}`);
  }
  return node;
}

function convertSchema(spec, schema, clean, seen = []) {
  if (!schema || typeof schema !== "object") return schema;
  if (schema.$ref) {
    if (seen.includes(schema.$ref)) fail(`$ref circular: ${schema.$ref}`);
    const { $ref, ...rest } = schema;
    return convertSchema(spec, { ...resolveRef(spec, $ref), ...rest }, clean, [...seen, $ref]);
  }
  const out = {};
  for (const [k, v] of Object.entries(schema)) {
    if (k === "example") out.examples = [v];
    else if (k === "description") out.description = summarize(v, clean, PROP_MAX, 60);
    else if (k === "properties")
      out.properties = Object.fromEntries(Object.entries(v).map(([pk, pv]) => [pk, convertSchema(spec, pv, clean, seen)]));
    else if ((k === "items" || k === "additionalProperties") && typeof v === "object")
      out[k] = convertSchema(spec, v, clean, seen);
    else if (["allOf", "anyOf", "oneOf"].includes(k)) out[k] = v.map((x) => convertSchema(spec, x, clean, seen));
    else if (k === "required" && Array.isArray(v) && v.length === 0) continue;
    else if (k === "nullable" || k === "xml" || k === "externalDocs" || k.startsWith("x-")) continue;
    else out[k] = v;
  }
  return out;
}

// ---------------------------------------------------------------------------------------------

function deriveName(operationId) {
  const m = operationId.match(/^(.*)-(pe|cl|mx|ec|br)$/);
  const country = m ? COUNTRY_BY_SUFFIX[m[2]] : "colombia";
  const base = (m ? m[1] : operationId).replace(/[^a-z0-9]+/gi, "_").toLowerCase();
  return `${country}_${base}`.slice(0, 64);
}

async function main() {
  const spec = await loadSpec();
  const pkg = JSON.parse(await readFile(PACKAGE_FILE, "utf8"));
  const tagOrder = (spec.tags ?? []).map((t) => t.name);

  const ops = [];
  for (const [p, item] of Object.entries(spec.paths)) {
    for (const [method, op] of Object.entries(item)) {
      if (!["get", "post", "put", "patch", "delete"].includes(method)) continue;
      if (method !== "post") fail(`${method.toUpperCase()} ${p}: el servidor solo sabe llamar POST`);
      if (!op.operationId) fail(`POST ${p} sin operationId`);
      ops.push({ path: p, op });
    }
  }

  const pathToTool = new Map();
  const warnings = [];
  for (const { path: p, op } of ops) {
    let name = TOOL_NAMES[op.operationId];
    if (!name) {
      name = deriveName(op.operationId);
      warnings.push(`${op.operationId} no está en scripts/tool-names.mjs; nombre derivado: ${name}`);
    }
    pathToTool.set(p, name);
  }
  const clean = makeCleaner(pathToTool);

  const names = new Set();
  const tools = [];
  for (const { path: p, op } of ops) {
    const name = pathToTool.get(p);
    if (!/^[a-z0-9_]{1,64}$/.test(name)) fail(`nombre inválido: ${name}`);
    if (names.has(name)) fail(`nombre repetido: ${name}`);
    names.add(name);

    const country = name.split("_")[0];
    const countryLabel = COUNTRIES[country];
    if (!countryLabel) fail(`${name}: prefijo de país desconocido`);

    const summary = String(op.summary ?? op.operationId).trim();
    const hasCountry = country === "internacional" || stripAccents(summary).includes(stripAccents(countryLabel));
    const title = hasCountry ? summary : `${countryLabel}: ${summary}`;
    const body = summarize(op.description ?? "", clean, DESC_MAX, DESC_MIN);
    // Abre con lo que resuelve y el país, salvo que el texto ya empiece por el mismo título.
    const lead = stripAccents(body).startsWith(stripAccents(summary))
      ? ""
      : hasCountry
        ? `${summary}.`
        : / en /.test(summary.replace(/\([^)]*\)/g, ""))
          ? `${summary} (${countryLabel}).`
          : `${summary} en ${countryLabel}.`;
    // La marca va primero: los directorios de MCP muestran la descripción sola, fuera del servidor.
    const docs = op.externalDocs?.url;
    const reference = docs?.startsWith("https://placapi.com/docs/") ? `REST: ${docs}` : "";
    const description = `PlacApi: ${[lead, body, reference, credits(op["x-credits"])].filter(Boolean).join(" ")}`;

    const media = op.requestBody?.content?.["application/json"];
    const raw = media?.schema ? convertSchema(spec, media.schema, clean) : { type: "object", properties: {} };
    const inputSchema = { type: "object", ...raw };
    if (inputSchema.type !== "object") fail(`${name}: el requestBody no es un objeto`);
    if (media?.example && !inputSchema.examples) inputSchema.examples = [media.example];

    const group = country === "colombia" ? (op.tags?.[0] ?? GROUP_OVERRIDES[op.operationId] ?? "Otras") : countryLabel;
    tools.push({ name, title, summary, description, path: p, credits: op["x-credits"] ?? null, country, group, inputSchema });
  }

  // Orden estable: por país (Colombia primero), luego por grupo del OpenAPI, luego como vienen.
  const countryOrder = Object.keys(COUNTRIES);
  const groupIndex = (g) => (tagOrder.includes(g) ? tagOrder.indexOf(g) : tagOrder.length);
  const original = new Map(tools.map((t, i) => [t.name, i]));
  tools.sort(
    (a, b) =>
      countryOrder.indexOf(a.country) - countryOrder.indexOf(b.country) ||
      groupIndex(a.group) - groupIndex(b.group) ||
      original.get(a.name) - original.get(b.name),
  );

  const runtime = tools.map(({ name, title, description, path: p, inputSchema }) => ({ name, title, description, path: p, inputSchema }));
  const ts =
    `// GENERADO por scripts/generate.mjs desde openapi.json (${spec.info?.title ?? "PlacApi"} ${spec.info?.version ?? ""}).\n` +
    `// No editar a mano: cambiar el OpenAPI o scripts/tool-names.mjs y correr \`npm run build\`.\n\n` +
    `import type { ToolDef } from "./types.js";\n\n` +
    `export const PACKAGE_VERSION = ${JSON.stringify(pkg.version)};\n\n` +
    `export const TOOLS: ToolDef[] = ${JSON.stringify(runtime, null, 2)};\n`;
  await writeFile(OUT_FILE, ts);

  if (existsSync(README_FILE)) await updateReadme(tools, tagOrder);

  for (const w of warnings) console.warn(`AVISO: ${w}`);
  const byCountry = countryOrder.map((c) => `${COUNTRIES[c]} ${tools.filter((t) => t.country === c).length}`).join(", ");
  console.log(`${tools.length} herramientas generadas (${byCountry}) -> src/tools.generated.ts`);
}

async function updateReadme(tools, tagOrder) {
  const START = "<!-- HERRAMIENTAS:INICIO -->";
  const END = "<!-- HERRAMIENTAS:FIN -->";
  let readme = await readFile(README_FILE, "utf8");
  const a = readme.indexOf(START);
  const b = readme.indexOf(END);
  if (a === -1 || b === -1 || b < a) {
    console.warn("AVISO: README.md sin marcadores de la tabla de herramientas; no se tocó");
    return;
  }

  const row = (t) => `| \`${t.name}\` | ${t.summary.replace(/\|/g, "\\|")} | ${t.credits ?? "—"} |`;
  const table = (list) => ["| Herramienta | Qué consulta | Créditos |", "|---|---|---|", ...list.map(row)].join("\n");

  const parts = [];
  for (const [country, label] of Object.entries(COUNTRIES)) {
    const list = tools.filter((t) => t.country === country);
    if (!list.length) continue;
    parts.push(`### ${label} (${list.length})`);
    if (country === "colombia") {
      const groups = [...new Set(list.map((t) => t.group))].sort(
        (x, y) => (tagOrder.indexOf(x) + 1 || 999) - (tagOrder.indexOf(y) + 1 || 999),
      );
      for (const g of groups) {
        parts.push(`#### ${g}`);
        parts.push(table(list.filter((t) => t.group === g)));
      }
    } else {
      parts.push(table(list));
    }
  }

  const block = `${START}\n<!-- Generado por scripts/generate.mjs: no editar a mano. -->\n\n${parts.join("\n\n")}\n\n${END}`;
  readme = readme.slice(0, a) + block + readme.slice(b + END.length);
  readme = readme.replace(/<!-- TOTAL -->\d*<!-- \/TOTAL -->/g, `<!-- TOTAL -->${tools.length}<!-- /TOTAL -->`);
  await writeFile(README_FILE, readme);
}

main().catch((e) => fail(e?.stack ?? String(e)));
