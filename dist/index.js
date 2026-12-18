#!/usr/bin/env node
// Servidor MCP de PlacApi (https://placapi.com) por stdio.
//
// Cliente delgado: cada herramienta es un endpoint POST de la API pública, con el mismo cuerpo
// JSON que documenta https://placapi.com/openapi.json. La respuesta de la API vuelve tal cual.
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ErrorCode, ListToolsRequestSchema, McpError, } from "@modelcontextprotocol/sdk/types.js";
import { PACKAGE_VERSION, TOOLS } from "./tools.generated.js";
const DEFAULT_BASE_URL = "https://placapi.com/api";
const KEY_URL = "https://placapi.com/integracion";
// Algunas fuentes oficiales tardan 30 a 60 s; con margen para reintentos del lado de la API.
const TIMEOUT_MS = 120_000;
const BASE_URL = (process.env.PLACAPI_BASE_URL?.trim() || DEFAULT_BASE_URL).replace(/\/+$/, "");
const MISSING_KEY = "Falta la API key de PlacApi. Configura la variable de entorno PLACAPI_API_KEY en el cliente MCP " +
    `(Claude, Cursor, VS Code…) y reinícialo. La key se genera en ${KEY_URL}, después de crear la cuenta.`;
const INSTRUCTIONS = "PlacApi consulta registros oficiales de Colombia por API: RUNT (ficha del vehículo, SOAT y " +
    "tecnomecánica), multas y comparendos del SIMIT, avalúo FASECOLDA, impuesto vehicular, pico y placa, " +
    "licencias de conducción, antecedentes, seguridad social, RUES, SECOP y procesos judiciales. Además " +
    "cubre Perú, Chile, México, Ecuador y Brasil (prefijo del país en el nombre de cada herramienta). " +
    "La ficha del RUNT por placa pide el documento del propietario activo; con la placa sola está " +
    "colombia_ficha_runt_soat_tecnomecanica_por_placa. Cada consulta descuenta créditos de la cuenta " +
    "(la cantidad está en la descripción de cada herramienta). La respuesta es el JSON de la API tal cual; " +
    "un error trae el código HTTP y el cuerpo (402 = sin créditos, con el enlace para comprar).";
function selectTools(all) {
    // PLACAPI_TOOLS=colombia,peru_soat -> solo las herramientas cuyo nombre empieza por alguno.
    const filter = (process.env.PLACAPI_TOOLS ?? "")
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    if (!filter.length)
        return all;
    return all.filter((t) => filter.some((f) => t.name.startsWith(f)));
}
const tools = selectTools(TOOLS);
const byName = new Map(tools.map((t) => [t.name, t]));
function errorResult(text) {
    return { isError: true, content: [{ type: "text", text }] };
}
async function callApi(tool, args, cancel) {
    const apiKey = process.env.PLACAPI_API_KEY?.trim();
    if (!apiKey)
        return errorResult(MISSING_KEY);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error("timeout")), TIMEOUT_MS);
    const onCancel = () => controller.abort(new Error("cancelled"));
    cancel?.addEventListener("abort", onCancel, { once: true });
    try {
        const res = await fetch(`${BASE_URL}${tool.path}`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                accept: "application/json",
                "x-api-key": apiKey,
                "user-agent": `placapi-mcp/${PACKAGE_VERSION}`,
            },
            body: JSON.stringify(args),
            signal: controller.signal,
        });
        const body = await res.text();
        if (res.ok)
            return { content: [{ type: "text", text: body }] };
        // El cuerpo va intacto: el 402 trae costo, saldo y comprar; el 429 y el 503, Retry-After.
        const retryAfter = res.headers.get("retry-after");
        const status = `HTTP ${res.status}${retryAfter ? ` (Retry-After: ${retryAfter})` : ""}`;
        return errorResult(`${status}\n${body}`);
    }
    catch (err) {
        if (controller.signal.aborted && !cancel?.aborted) {
            return errorResult(`PlacApi no respondió en ${TIMEOUT_MS / 1000} s. La fuente oficial puede estar lenta: reintenta en un momento.`);
        }
        if (cancel?.aborted)
            return errorResult("Consulta cancelada.");
        const reason = err instanceof Error ? (err.cause instanceof Error ? err.cause.message : err.message) : String(err);
        return errorResult(`No se pudo conectar con PlacApi (${BASE_URL}): ${reason}`);
    }
    finally {
        clearTimeout(timer);
        cancel?.removeEventListener("abort", onCancel);
    }
}
const server = new Server({ name: "placapi", title: "PlacApi", version: PACKAGE_VERSION, websiteUrl: "https://placapi.com" }, { capabilities: { tools: {} }, instructions: INSTRUCTIONS });
server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: tools.map((t) => ({
        name: t.name,
        title: t.title,
        description: t.description,
        inputSchema: t.inputSchema,
        annotations: {
            title: t.title,
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: true,
        },
    })),
}));
server.setRequestHandler(CallToolRequestSchema, async (request, extra) => {
    const tool = byName.get(request.params.name);
    if (!tool)
        throw new McpError(ErrorCode.InvalidParams, `Herramienta desconocida: ${request.params.name}`);
    return callApi(tool, request.params.arguments ?? {}, extra.signal);
});
async function main() {
    await server.connect(new StdioServerTransport());
    if (!process.env.PLACAPI_API_KEY?.trim()) {
        // stderr: stdout es del protocolo. Nunca se imprime la key.
        console.error(`placapi-mcp: PLACAPI_API_KEY no está definida; las herramientas responderán con error hasta configurarla (${KEY_URL}).`);
    }
}
main().catch((err) => {
    console.error("placapi-mcp:", err);
    process.exit(1);
});
