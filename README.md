# PlacApi MCP: RUNT, SIMIT, SOAT y FASECOLDA de Colombia para agentes de IA

[![placapi/placapi-mcp MCP server](https://glama.ai/mcp/servers/placapi/placapi-mcp/badges/score.svg)](https://glama.ai/mcp/servers/placapi/placapi-mcp)

Servidor MCP oficial de **[PlacApi](https://placapi.com)**. Le da a Claude, Cursor, VS Code y a
cualquier cliente compatible con el Model Context Protocol <!-- TOTAL -->92<!-- /TOTAL --> herramientas para consultar
registros oficiales de **Colombia** y recibir la respuesta en JSON:

- **Vehículo por placa**: la ficha del **RUNT**, el **SOAT** y la **revisión tecnomecánica** con
  su histórico, prendas, aptitud para traspaso, pérdida total, reporte de hurto y accidentes.
- **Multas y comparendos del SIMIT** por placa o por cédula, estado de cuenta, acuerdos de pago,
  paz y salvo y suspensión de licencia.
- **Avalúo FASECOLDA** por placa, VIN o código, avalúo base gravable, **impuesto vehicular** de
  27 departamentos y **pico y placa** por ciudad.
- **Personas por documento**: licencias de conducción, antecedentes disciplinarios, fiscales y
  judiciales, medidas correctivas, Sisbén, seguridad social (RUAF, EPS), tarjetas profesionales y
  listas restrictivas (OFAC, ONU).
- **Empresas**: registro mercantil del **RUES**, estados financieros, contratos del **SECOP II**,
  procesos judiciales e INVIMA.

Además cubre Perú, Chile, México, Ecuador y Brasil con la misma API key.

Es un cliente delgado sobre la API REST pública de PlacApi: cada herramienta es un endpoint de
<https://placapi.com/openapi.json> y devuelve su respuesta tal cual.

## Qué le puedes pedir

- «¿La placa ABC123 tiene multas en el SIMIT?»
- «Dame la ficha del RUNT, el SOAT y la tecnomecánica de la placa ABC123; el propietario es la CC
  1020304050.»
- «¿Cuánto vale ese carro según FASECOLDA?»
- «¿La placa ABC123 tiene pico y placa hoy en Bogotá?»
- «Antes de contratar al conductor, revisa sus antecedentes disciplinarios, fiscales y judiciales y el estado de su licencia.»
- «¿Este proveedor (te paso su NIT) está activo en el RUES y ha contratado con el Estado?»

## Pruébalo en Glama

El servidor está listado en [Glama](https://glama.ai/mcp/servers/placapi/placapi-mcp). Ahí puedes:

- ver todas las herramientas y su puntaje de calidad;
- probar el servidor en línea con el [MCP Inspector](https://glama.ai/mcp/inspector) antes de instalarlo.

[![placapi/placapi-mcp MCP server](https://glama.ai/mcp/servers/placapi/placapi-mcp/badges/card.svg)](https://glama.ai/mcp/servers/placapi/placapi-mcp)

## Instalación

El paquete oficial en npm es [`@placapi/mcp`](https://www.npmjs.com/package/@placapi/mcp). Requiere Node.js 18 o superior.

### 1. La API key

Crea la cuenta en <https://placapi.com> y genera la key en <https://placapi.com/integracion>. El
servidor la lee de la variable de entorno `PLACAPI_API_KEY` y nunca la escribe en logs.

### 2. El cliente

**Claude Desktop**: en `claude_desktop_config.json` (Configuración > Desarrollador > Editar
configuración).

```json
{
  "mcpServers": {
    "placapi": {
      "command": "npx",
      "args": ["-y", "@placapi/mcp"],
      "env": { "PLACAPI_API_KEY": "tu_api_key" }
    }
  }
}
```

**Claude Code**:

```bash
claude mcp add placapi -e PLACAPI_API_KEY=tu_api_key -- npx -y @placapi/mcp
```

**Cursor**: el mismo bloque `mcpServers` de Claude Desktop, en `~/.cursor/mcp.json` (o en
`.cursor/mcp.json` dentro del proyecto).

**VS Code**: en `.vscode/mcp.json`. La key se pide una vez y VS Code la guarda cifrada.

```json
{
  "inputs": [
    { "type": "promptString", "id": "placapi-key", "description": "API key de PlacApi", "password": true }
  ],
  "servers": {
    "placapi": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@placapi/mcp"],
      "env": { "PLACAPI_API_KEY": "${input:placapi-key}" }
    }
  }
}
```

**Docker**:

```bash
docker build -t placapi-mcp https://github.com/placapi/placapi-mcp.git
```

```json
{
  "mcpServers": {
    "placapi": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "PLACAPI_API_KEY", "placapi-mcp"],
      "env": { "PLACAPI_API_KEY": "tu_api_key" }
    }
  }
}
```

### Variables de entorno

| Variable | ¿Obligatoria? | Para qué |
|---|---|---|
| `PLACAPI_API_KEY` | Sí | La API key de tu cuenta. |
| `PLACAPI_TOOLS` | No | Carga solo algunas herramientas: prefijos separados por coma, como `colombia`, `peru` o `colombia_multas,colombia_avaluo`. Ocupa menos contexto en el agente. |
| `PLACAPI_BASE_URL` | No | Base de la API. Por defecto `https://placapi.com/api`. Con `https://sandbox.placapi.com/api` responde solo [datos de prueba](https://placapi.com/docs/sandbox) y no cobra. |

## Cobro

La [tarifa por crédito](https://placapi.com/comprar) depende de cuántos compres a la vez.
Cada herramienta indica cuántos créditos consume una respuesta con datos. Los créditos no
vencen y no hay mensualidad. Una falla de la fuente oficial (`502`) no se cobra.

Para revisar el SOAT y la tecnomecánica de 100 vehículos en Colombia, compara las dos
[opciones de consulta por placa](https://placapi.com/api-consulta-masiva-placas-colombia).
Con el documento del propietario actual, usa `colombia_consulta_vehicular_runt`. Con la placa
sola, usa `colombia_ficha_runt_soat_tecnomecanica_por_placa`. Cada opción tiene un costo distinto.

## INTERPOL Red Notices API · Notificaciones rojas por nombre

`internacional_notificaciones_rojas_interpol` corresponde a
[`POST /api/notificaciones-internacionales`](https://placapi.com/docs/notificaciones-internacionales).
Acepta `nombres` (given names) o `apellidos` (family names), preferiblemente ambos en campos separados.
No recibe una cédula. Pide al agente que distinga una coincidencia de nombre de una identidad confirmada.

[Coverage and pricing](https://placapi.com/api-interpol-colombia) · Public Red Notices only.
A new search costs one credit even with zero matches. A source error gives no verdict.
Review potential matches manually. PlacApi is an independent provider.

## Respuestas y errores

Una consulta exitosa devuelve el JSON de la API sin tocar. Un error devuelve `HTTP <código>` en la
primera línea y, debajo, el cuerpo de la API intacto. El tiempo de espera es de 120 segundos:
algunas fuentes oficiales tardan 30 a 60.

| Código | Qué significa |
|---|---|
| `400` | Faltan datos o tienen mal formato; el cuerpo dice cuál. |
| `401` | Falta la API key o no es válida. |
| `402` | Sin créditos: el cuerpo trae `costo`, `saldo` y el enlace `comprar`. |
| `404` | Sin registro. El cobro depende del servicio y del código. Consulta la [guía de errores](https://placapi.com/docs/errores). |
| `429` | Límite de consultas por minuto: esperar lo que indica `Retry-After`. |
| `502` | La fuente oficial falló; reintentar suele funcionar. |

## Herramientas

Agrupadas por país y tema. El nombre empieza por el país; el costo es en créditos por consulta con
datos.

<!-- HERRAMIENTAS:INICIO -->
<!-- Generado por scripts/generate.mjs: no editar a mano. -->

### Colombia (59)

#### Consulta solo con la placa

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_ficha_runt_soat_tecnomecanica_por_placa` | Ficha técnica, SOAT y tecnomecánica por placa | 10 |

#### Reporte completo

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_informe_vehicular_completo` | Consulta full (todo en uno) | 4 |

#### Vehículo (RUNT)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_consulta_vehicular_runt` | Consulta vehicular (RUNT) | 1 |
| `colombia_consulta_vehicular_por_vin` | Consulta vehicular por VIN | 1 |
| `colombia_apto_para_traspaso` | Apto para traspaso | 1 |
| `colombia_vehiculo_basico_runt` | Vehículo básico (liviano) | 1 |
| `colombia_perdida_total_siniestros` | Pérdida total / siniestros | 2 |
| `colombia_accidentes_transito_bogota` | Accidentes de tránsito en Bogotá | 1 |
| `colombia_reporte_hurto_vehiculo` | Reporte de hurto del vehículo | 1 |
| `colombia_prendas_garantias_mobiliarias` | Prendas / garantías mobiliarias | 1 |
| `colombia_taxi_bogota_por_tarjeta_control` | Taxi de Bogotá por tarjeta de control | 1 |
| `colombia_taxi_bogota_por_placa` | Taxi de Bogotá por placa | 1 |

#### Multas y comparendos (SIMIT)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_multas_simit` | Multas SIMIT | 1 |
| `colombia_comparendos_por_cedula` | Comparendos por cédula | 1 |
| `colombia_detalle_comparendo` | Detalle de comparendo | 1 |
| `colombia_acuerdos_de_pago_simit` | Acuerdos de pago | 1 |
| `colombia_resoluciones_transito_simit` | Resoluciones de tránsito | 1 |
| `colombia_estado_de_cuenta_transito` | Estado de cuenta de tránsito | 2 |
| `colombia_paz_y_salvo_transito` | Paz y salvo de tránsito | 1 |

#### Licencias de conducción

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_suspension_licencia_conduccion` | Suspensión de licencia | 1 |
| `colombia_licencia_de_conduccion` | Licencias de conducción | 1 |

#### Avalúos (FASECOLDA y base gravable)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_avaluo_fasecolda` | Avalúo FASECOLDA | 1 |
| `colombia_avaluo_fasecolda_por_codigo` | Avalúo FASECOLDA por código | 1 |
| `colombia_avaluo_fasecolda_por_vin` | Avalúo FASECOLDA por VIN | 1 |
| `colombia_avaluo_base_gravable_mintransporte` | Avalúo base gravable (Ministerio de Transporte) | 1 |
| `colombia_catalogo_fasecolda_marcas_modelos` | Catálogo de marcas, modelos y versiones | 1 |

#### Impuestos y movilidad

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_impuesto_vehicular` | Impuesto vehicular | 2 |
| `colombia_derechos_transito_barranquilla` | Derechos de tránsito de Barranquilla | 1 |
| `colombia_pico_y_placa` | Pico y placa | 1 |

#### Antecedentes de personas

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_antecedentes_disciplinarios_procuraduria` | Antecedentes disciplinarios | 1 |
| `colombia_antecedentes_fiscales_contraloria` | Antecedentes fiscales | 1 |
| `colombia_antecedentes_judiciales_policia` | Antecedentes judiciales | 2 |
| `colombia_medidas_correctivas_rnmc` | Medidas correctivas (RNMC) | 1 |
| `colombia_nombre_por_cedula` | Nombre por documento | 1 |
| `colombia_sisben` | Clasificación social (Sisbén y RUI) | 1 |
| `colombia_registro_universal_ingresos_rui` | Registro Universal de Ingresos (RUI) | 1 |
| `colombia_puesto_de_votacion` | Puesto de votación | 1 |
| `colombia_afiliaciones_seguridad_social_ruaf` | Afiliaciones a seguridad social | 2 |
| `colombia_afiliacion_eps_adres` | Afiliación en salud (ADRES) | 1 |
| `colombia_afiliacion_arl_sura` | Afiliación a ARL SURA (riesgos laborales) | 1 |
| `colombia_fecha_creacion_linea_movil` | Fecha de creación probable de una línea móvil | 1 |
| `colombia_registro_talento_humano_salud_rethus` | Registro de talento humano en salud (RETHUS) | 1 |
| `colombia_situacion_militar_libreta` | Situación militar (libreta militar) | 1 |
| `colombia_tarjeta_profesional_contador` | Tarjeta profesional de contador público | 1 |
| `colombia_tarjeta_profesional_abogado` | Tarjeta profesional de abogado | 1 |
| `colombia_matricula_profesional_ingeniero` | Matrícula profesional de ingeniero | 1 |
| `colombia_matricula_ingeniero_por_numero` | Matrícula profesional de ingeniero (por matrícula) | 1 |
| `colombia_certificados_sena` | Certificados de formación (SENA) | 1 |

#### Certificados en PDF

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_certificados_antecedentes_pdf` | Certificados de antecedentes en PDF | 8 |
| `colombia_certificado_tecnomecanica_pdf` | Certificado de tecnomecánica en PDF | 2 |

#### Empresas y Estado

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `colombia_deudores_morosos_bogota` | Deudores morosos de Bogotá (distrital) | 1 |
| `colombia_verificacion_sarlaft_listas_pep_antecedentes` | Verificación SARLAFT | 7 |
| `colombia_contratos_estatales_secop` | Contratación estatal (SECOP II) | 1 |
| `colombia_procesos_judiciales` | Procesos judiciales | 1 |
| `colombia_procesos_judiciales_por_juzgado` | Procesos judiciales por juzgado/ponente | 1 |
| `colombia_declaracion_bienes_rentas_sigep` | Declaraciones de bienes y rentas | 1 |
| `colombia_registro_mercantil_rues` | Registro mercantil | 1 |
| `colombia_registros_sanitarios_invima` | Registros sanitarios (INVIMA) | 1 |
| `colombia_estados_financieros_supersociedades` | Estados financieros por NIT | 1 |

### Perú (8)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `peru_identidad_dni` | Identidad Perú (DNI/CE) | 1 |
| `peru_empresa_sunarp` | Empresa Perú (SUNARP) | 1 |
| `peru_empresa_ruc_sunat` | Empresa Perú por RUC (SUNAT) | 1 |
| `peru_consulta_vehicular` | Vehículo Perú | 1 |
| `peru_revision_tecnica` | Revisión técnica Perú | 1 |
| `peru_soat` | SOAT Perú | 1 |
| `peru_papeletas_transito` | Papeletas Perú | 1 |
| `peru_licencia_de_conducir` | Licencia Perú | 1 |

### Chile (9)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `chile_contribuyente_rut` | Contribuyente Chile (RUT) | 1 |
| `chile_registro_nacional_transporte` | Registro Nacional de Transporte (Chile) | 1 |
| `chile_consulta_vehicular` | Consulta vehicular Chile | 1 |
| `chile_revision_tecnica` | Revisión técnica Chile | 1 |
| `chile_soap` | SOAP Chile | 1 |
| `chile_multas` | Multas Chile | 1 |
| `chile_encargo_por_robo` | Encargo por robo Chile | 1 |
| `chile_recalls` | Recalls Chile | 1 |
| `chile_tasacion_permiso_circulacion` | Tasación y permiso de circulación Chile | 1 |

### México (8)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `mexico_identidad_curp` | Identidad México (CURP) | 2 |
| `mexico_cedula_profesional_sep` | Cédula profesional México (SEP) | 1 |
| `mexico_validacion_ine` | Validación INE México (Finanzas CDMX) | 1 |
| `mexico_vehiculo_por_placa` | Vehículo México | 1 |
| `mexico_multas_cdmx` | Multas México (CDMX) | 1 |
| `mexico_verificacion_vehicular_cdmx` | Verificación México (CDMX) | 1 |
| `mexico_licencia_de_conducir` | Licencia México (CDMX, GRO, MIC, PUE y BCN) | 1 |
| `mexico_reporte_de_robo_por_vin` | Reporte de robo México (VIN) | 1 |

### Ecuador (2)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `ecuador_consulta_vehicular` | Consulta vehicular Ecuador | 1 |
| `ecuador_multas` | Multas Ecuador | 1 |

### Brasil (1)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `brasil_identidad_cpf` | Identidad Brasil (CPF) | 1 |

### Internacional (5)

| Herramienta | Qué consulta | Créditos |
|---|---|---|
| `internacional_decodificar_vin` | Decodificar VIN | 1 |
| `internacional_lista_clinton_ofac` | Listas restrictivas (OFAC) | 1 |
| `internacional_listas_sanciones_ofac_onu_fbi_dea` | Listas internacionales (OFAC + ONU + FBI + DEA + Europol) | 2 |
| `internacional_notificaciones_rojas_interpol` | Notificaciones rojas (INTERPOL) | 1 |
| `internacional_fecha_creacion_correo` | Fecha de creación probable de un correo | 1 |

<!-- HERRAMIENTAS:FIN -->

## Desarrollo

Las herramientas se generan desde `openapi.json`, la copia versionada del OpenAPI de producción.
Los nombres viven en `scripts/tool-names.mjs`; `src/tools.generated.ts` y la tabla de este README
los escribe el script, no se editan a mano.

```bash
npm install
npm run build            # genera las herramientas desde openapi.json y compila a dist/
npm test                 # prueba de humo por stdio, sin red ni key
npm run update-openapi   # descarga el OpenAPI vigente de placapi.com y regenera
```

`dist/` va en el repositorio para que `npx -y github:placapi/placapi-mcp` arranque sin compilar.

## Enlaces

- PlacApi: <https://placapi.com>
- Documentación de la API: <https://placapi.com/docs>
- Especificación OpenAPI: <https://placapi.com/openapi.json>
- Cliente para Node.js y TypeScript: [placapi-node](https://github.com/placapi/placapi-node)
- OpenAPI y colección de Postman: [placapi-openapi](https://github.com/placapi/placapi-openapi)

PlacApi no es una entidad oficial del Gobierno colombiano.

## English

Official MCP server for **[PlacApi](https://placapi.com)**, a REST API over Colombian public
records. It gives Claude, Cursor, VS Code and any MCP client tools to look up a vehicle by plate in
the **RUNT** registry (technical data, **SOAT** insurance and technical inspection history),
**SIMIT** traffic fines, **FASECOLDA** valuation, vehicle tax, pico y placa driving restrictions,
driver licenses, background checks (disciplinary, fiscal, judicial, OFAC and UN lists), social
security affiliations and the **RUES** company registry. It also covers Peru, Chile, Mexico,
Ecuador and Brazil with the same key.

Get an API key at <https://placapi.com/integracion> and add the server to your client:

```bash
claude mcp add placapi -e PLACAPI_API_KEY=your_api_key -- npx -y @placapi/mcp
```

For Claude Desktop, Cursor and VS Code, use the JSON blocks above. Each tool lists its cost in
credits. See [pricing](https://placapi.com/comprar) and [billing for empty results](https://placapi.com/docs/errores).
The server returns the original JSON response. Errors include `HTTP <status>` followed by the
response body. See the [API reference](https://placapi.com/docs).

## Licencia

MIT. El servicio que consume tiene sus propios [términos](https://placapi.com/terminos).
