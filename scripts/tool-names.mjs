// Nombres de las herramientas MCP, uno por operationId del OpenAPI de PlacApi.
//
// Regla: snake_case, en español, con el país de prefijo, y que se lean como la consulta que
// alguien haría («colombia_multas_simit», «peru_soat»). Máximo 64 caracteres y únicos.
// El prefijo decide el país en el README. «internacional» es para las fuentes que no son de
// un país (listas de sanciones, INTERPOL, VIN de cualquier país, correo electrónico).
//
// Si el OpenAPI trae un operationId que no está aquí, generate.mjs deriva el nombre solo
// (país por el sufijo -pe, -cl, -mx, -ec, -br; sin sufijo, Colombia) y avisa para que se
// agregue a mano.

export const TOOL_NAMES = {
  // Colombia: vehículo
  "consulta-full": "colombia_informe_vehicular_completo",
  "consulta": "colombia_consulta_vehicular_runt",
  "consulta-placa": "colombia_ficha_runt_soat_tecnomecanica_por_placa",
  "consulta-por-vin": "colombia_consulta_vehicular_por_vin",
  "apto-traspaso": "colombia_apto_para_traspaso",
  "vehiculo-basico": "colombia_vehiculo_basico_runt",
  "perdida-total": "colombia_perdida_total_siniestros",
  "accidentes-bogota": "colombia_accidentes_transito_bogota",
  "reporte-hurto": "colombia_reporte_hurto_vehiculo",
  "garantias-rgm": "colombia_prendas_garantias_mobiliarias",
  "taxi-bogota-card": "colombia_taxi_bogota_por_tarjeta_control",
  "taxi-bogota-plate": "colombia_taxi_bogota_por_placa",
  "certificado-tecnomecanica": "colombia_certificado_tecnomecanica_pdf",

  // Colombia: multas y licencias
  "multas": "colombia_multas_simit",
  "comparendos": "colombia_comparendos_por_cedula",
  "comparendo": "colombia_detalle_comparendo",
  "acuerdos-pago": "colombia_acuerdos_de_pago_simit",
  "resoluciones": "colombia_resoluciones_transito_simit",
  "estado-cuenta-transito": "colombia_estado_de_cuenta_transito",
  "paz-salvo": "colombia_paz_y_salvo_transito",
  "suspension-licencia": "colombia_suspension_licencia_conduccion",
  "licencia": "colombia_licencia_de_conduccion",

  // Colombia: impuestos, avalúos y movilidad
  "impuestos": "colombia_impuesto_vehicular",
  "derechos-transito-barranquilla": "colombia_derechos_transito_barranquilla",
  "pico-y-placa": "colombia_pico_y_placa",
  "avaluo": "colombia_avaluo_fasecolda",
  "avaluo-por-codigo": "colombia_avaluo_fasecolda_por_codigo",
  "avaluo-por-vin": "colombia_avaluo_fasecolda_por_vin",
  "avaluo-base-gravable": "colombia_avaluo_base_gravable_mintransporte",
  "catalogo": "colombia_catalogo_fasecolda_marcas_modelos",

  // Colombia: personas
  "cedula": "colombia_nombre_por_cedula",
  "antecedentes-disciplinarios": "colombia_antecedentes_disciplinarios_procuraduria",
  "antecedentes-fiscales": "colombia_antecedentes_fiscales_contraloria",
  "antecedentes-judiciales": "colombia_antecedentes_judiciales_policia",
  "antecedentes-rnmc": "colombia_medidas_correctivas_rnmc",
  "certificado-antecedentes": "colombia_certificados_antecedentes_pdf",
  "sisben": "colombia_sisben",
  "rui": "colombia_registro_universal_ingresos_rui",
  "puesto-votacion": "colombia_puesto_de_votacion",
  "ruaf": "colombia_afiliaciones_seguridad_social_ruaf",
  "eps": "colombia_afiliacion_eps_adres",
  "arl-sura": "colombia_afiliacion_arl_sura",
  "rethus": "colombia_registro_talento_humano_salud_rethus",
  "situacion-militar": "colombia_situacion_militar_libreta",
  "tarjeta-profesional-contador": "colombia_tarjeta_profesional_contador",
  "tarjeta-profesional-abogado": "colombia_tarjeta_profesional_abogado",
  "tarjeta-profesional-ingeniero": "colombia_matricula_profesional_ingeniero",
  "copnia-matricula": "colombia_matricula_ingeniero_por_numero",
  "sena-certificados": "colombia_certificados_sena",
  "telefono": "colombia_fecha_creacion_linea_movil",

  // Colombia: empresas y Estado
  "sarlaft": "colombia_verificacion_sarlaft_listas_pep_antecedentes",
  "rues": "colombia_registro_mercantil_rues",
  "estados-financieros": "colombia_estados_financieros_supersociedades",
  "secop": "colombia_contratos_estatales_secop",
  "rama-judicial": "colombia_procesos_judiciales",
  "rama-juzgado": "colombia_procesos_judiciales_por_juzgado",
  "sigep": "colombia_declaracion_bienes_rentas_sigep",
  "invima": "colombia_registros_sanitarios_invima",
  "deudores-morosos": "colombia_deudores_morosos_bogota",

  // Internacional (no son de un país)
  "listas-restrictivas": "internacional_lista_clinton_ofac",
  "listas-internacionales": "internacional_listas_sanciones_ofac_onu_fbi_dea",
  "notificaciones-internacionales": "internacional_notificaciones_rojas_interpol",
  "decodificar-vin": "internacional_decodificar_vin",
  "correo": "internacional_fecha_creacion_correo",

  // Perú
  "identidad-pe": "peru_identidad_dni",
  "empresa-pe": "peru_empresa_sunarp",
  "company-pe": "peru_empresa_ruc_sunat",
  "vehiculo-pe": "peru_consulta_vehicular",
  "revision-tecnica-pe": "peru_revision_tecnica",
  "soat-pe": "peru_soat",
  "multas-pe": "peru_papeletas_transito",
  "licencia-pe": "peru_licencia_de_conducir",

  // Chile
  "contribuyente-cl": "chile_contribuyente_rut",
  "vehiculo-cl": "chile_consulta_vehicular",
  "revision-tecnica-cl": "chile_revision_tecnica",
  "soap-cl": "chile_soap",
  "multas-cl": "chile_multas",
  "encargo-robo-cl": "chile_encargo_por_robo",
  "recall-cl": "chile_recalls",
  "tasacion-cl": "chile_tasacion_permiso_circulacion",
  "rnt-cl": "chile_registro_nacional_transporte",

  // México
  "identidad-mx": "mexico_identidad_curp",
  "cedula-profesional-mx": "mexico_cedula_profesional_sep",
  "ine-mx": "mexico_validacion_ine",
  "vehiculo-mx": "mexico_vehiculo_por_placa",
  "soat-mx": "mexico_reporte_de_robo_por_vin",
  "multas-mx": "mexico_multas_cdmx",
  "verificacion-mx": "mexico_verificacion_vehicular_cdmx",
  "licencia-mx": "mexico_licencia_de_conducir",

  // Ecuador
  "vehiculo-ec": "ecuador_consulta_vehicular",
  "multas-ec": "ecuador_multas",

  // Brasil
  "identidad-br": "brasil_identidad_cpf",
};

// Grupo en el README para las operaciones de Colombia que el OpenAPI deja sin tag.
export const GROUP_OVERRIDES = {
  "garantias-rgm": "Vehículo (RUNT)",
  "taxi-bogota-card": "Vehículo (RUNT)",
  "taxi-bogota-plate": "Vehículo (RUNT)",
  "telefono": "Antecedentes de personas",
  "copnia-matricula": "Antecedentes de personas",
  "sena-certificados": "Antecedentes de personas",
  "deudores-morosos": "Empresas y Estado",
  "rama-juzgado": "Empresas y Estado",
};

export const COUNTRY_BY_SUFFIX = { pe: "peru", cl: "chile", mx: "mexico", ec: "ecuador", br: "brasil" };

// Orden en el README: Colombia primero, es el mercado principal.
export const COUNTRIES = {
  colombia: "Colombia",
  peru: "Perú",
  chile: "Chile",
  mexico: "México",
  ecuador: "Ecuador",
  brasil: "Brasil",
  internacional: "Internacional",
};
