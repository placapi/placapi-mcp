export interface JsonSchemaObject {
  type: "object";
  properties?: Record<string, unknown>;
  required?: string[];
  [key: string]: unknown;
}

/** Una herramienta MCP = un endpoint POST de la API pública de PlacApi. */
export interface ToolDef {
  name: string;
  title: string;
  description: string;
  /** Ruta relativa a la base de la API, p. ej. `/multas`. */
  path: string;
  inputSchema: JsonSchemaObject;
}
