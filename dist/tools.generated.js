// GENERADO por scripts/generate.mjs desde openapi.json (PlacApi API 1.0.0).
// No editar a mano: cambiar el OpenAPI o scripts/tool-names.mjs y correr `npm run build`.
export const PACKAGE_VERSION = "0.1.4";
export const TOOLS = [
    {
        "name": "colombia_ficha_runt_soat_tecnomecanica_por_placa",
        "title": "Colombia: Ficha técnica, SOAT y tecnomecánica por placa",
        "description": "PlacApi: Ficha técnica, SOAT y tecnomecánica por placa en Colombia. Consulta vehicular del RUNT (Registro Único Nacional de Tránsito) por placa SOLA, sin el documento del propietario, con la MISMA respuesta que `colombia_consulta_vehicular_runt`: el mismo JSON (`data`, `mode`, `fetchedAt`) y la misma ficha del registro —`informacionGeneral` con sus ≈48 campos (marca, línea, modelo, clase, carrocería, color, cilindraje, combustible, servicio, motor, chasis, VIN, licencia de tránsito, estado, organismo, fecha de matrícula, ejes, pasajeros, peso, puertas…), `datosTecnicos`, el histórico de SOAT y de tecnomecánica, pólizas de responsabilidad civil, tarjeta de operación, blindaje, solicitudes, garantías mobiliarias, limitaciones a la propiedad, normalización y los acordeones de cola larga (desintegración, póliza de caución, registro inicial, DIJIN, GPS, repotenciado, permisos PCR)—. REST: https://placapi.com/docs/consulta-placa Cuesta 10 créditos por consulta con datos.",
        "path": "/consulta-placa",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos. Los guiones y espacios se ignoran."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "colombia_informe_vehicular_completo",
        "title": "Colombia: Consulta full (todo en uno)",
        "description": "PlacApi: Consulta full (todo en uno) en Colombia. Todo el conjunto de fuentes en UNA sola llamada, por placa y documento del propietario ACTIVO: bundle vehicular completo (RUNT —Registro Único Nacional de Tránsito—, SOAT, tecnomecánica, antecedentes, multas SIMIT, impuesto, avalúo FASECOLDA —con `fichaTecnica` de 38 campos y `origen`— y pico y placa) MÁS el historial de reclamaciones del vehículo ante aseguradoras —bloque `siniestros`: pérdidas totales y reparaciones indemnizadas, con la misma forma que devuelve `colombia_perdida_total_siniestros`— y la licencia de conducción del propietario (por la misma cédula). REST: https://placapi.com/docs/consulta-full Cuesta 4 créditos por consulta con datos.",
        "path": "/consulta-full",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa",
                "docType",
                "docNumber"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario (CC, CE, NIT, PA, TI, CD, PPT, RC; PAS se normaliza a PA y P.P.T./P.P. a PPT). Con NIT no se consulta licencia: `licencia` viene null.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                },
                "primerApellido": {
                    "type": "string",
                    "examples": [
                        "PÉREZ"
                    ],
                    "description": "Primer apellido del propietario. Solo afecta al bloque `licencia`: la fuente oficial lo exige desde el 6-ago-2026 y sin él ese bloque llega con `code: \"apellido_requerido\"`. El bundle vehicular no lo necesita y se entrega igual."
                },
                "ciudad": {
                    "type": "string",
                    "examples": [
                        "Bogotá"
                    ],
                    "description": "Filtra el pico y placa a esta ciudad (ej. Bogotá)."
                },
                "lat": {
                    "type": "number",
                    "examples": [
                        4.65
                    ],
                    "description": "Latitud; requiere lng. Geolocaliza la ciudad del pico y placa y manda sobre `ciudad`."
                },
                "lng": {
                    "type": "number",
                    "examples": [
                        -74.1
                    ],
                    "description": "Longitud; requiere lat."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050",
                    "primerApellido": "PÉREZ",
                    "ciudad": "Bogotá"
                }
            ]
        }
    },
    {
        "name": "colombia_consulta_vehicular_runt",
        "title": "Colombia: Consulta vehicular (RUNT)",
        "description": "PlacApi: Consulta vehicular (RUNT) en Colombia. Ficha completa del RUNT (Registro Único Nacional de Tránsito) por placa y documento del propietario ACTIVO: informacionGeneral (≈40 campos del vehículo), datosTecnicos, histórico completo de SOAT y de tecnomecánica (todas las vigencias, no solo la última), pólizas de responsabilidad civil, tarjeta de operación, blindaje, solicitudes, garantías mobiliarias, limitaciones a la propiedad y normalización. REST: https://placapi.com/docs/consulta-vehicular Cuesta 1 crédito por consulta con datos.",
        "path": "/consulta",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa",
                "docType",
                "docNumber"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. —como lo abrevia la tarjeta de propiedad— se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                },
                "format": {
                    "type": "string",
                    "examples": [
                        "complete"
                    ],
                    "description": "`complete` (default) incluye `data.plate`; `vehicle-by-plate` lo omite para dejar el shape RUNT puro."
                },
                "indeterminadoPorPlaca": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Para vehículos traspasados a persona indeterminada. Si el registro rechaza el documento y el propietario ACTIVO del vehículo es persona indeterminada, la ficha se resuelve con la placa sola —el mismo `data`, con `docNumber` como lo mandaste— y la respuesta trae `resueltoPorPlaca: true`."
                },
                "estadoTecnoMecanica": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Agrega a la respuesta, fuera de `data`, el objeto `estadoTecnoMecanica`, que distingue lo que `tecnoMecanica: []` no distingue."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_consulta_vehicular_por_vin",
        "title": "Colombia: Consulta vehicular por VIN",
        "description": "PlacApi: Consulta vehicular por VIN en Colombia. La MISMA ficha del RUNT que `colombia_consulta_vehicular_runt` —informacionGeneral, datosTecnicos, histórico completo de SOAT y tecnomecánica, pólizas, solicitudes, garantías, limitaciones y normalización— pero entrando por VIN en vez de placa, y sin documento del propietario. Úsalo cuando tengas el VIN (o el número de chasis) pero no la cédula del dueño: la consulta por placa exige que el documento sea el del propietario ACTIVO y falla si no coincide. La respuesta trae la placa en `data.plate`, así que también sirve de puente VIN → placa. Único campo que cambia frente a `colombia_consulta_vehicular_runt`: `data.documentNumber` viene vacío, porque no se pidió. REST: https://placapi.com/docs/consulta-por-vin Cuesta 1 crédito por consulta con datos.",
        "path": "/consulta-por-vin",
        "inputSchema": {
            "type": "object",
            "required": [
                "vin"
            ],
            "properties": {
                "vin": {
                    "type": "string",
                    "examples": [
                        "9GAJC6915FB040270"
                    ],
                    "description": "VIN del vehículo (11–17 caracteres, sin I, O ni Q). Alias aceptado: `chasis` — en la mayoría de vehículos el RUNT registra el mismo valor en VIN y número de chasis."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                },
                "estadoTecnoMecanica": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Agrega a la respuesta, fuera de `data`, el objeto `estadoTecnoMecanica`, que distingue lo que `tecnoMecanica: []` no distingue."
                }
            },
            "examples": [
                {
                    "vin": "9GAJC6915FB040270"
                }
            ]
        }
    },
    {
        "name": "colombia_apto_para_traspaso",
        "title": "Colombia: Apto para traspaso",
        "description": "PlacApi: Apto para traspaso en Colombia. Semáforo SÍ/NO de si un vehículo está apto para traspaso, derivado de la ficha del RUNT (Registro Único Nacional de Tránsito) por placa y documento del propietario ACTIVO: sin gravámenes, prendas, limitaciones a la propiedad (embargos) ni garantías mobiliarias, y con el registro activo. Devuelve el flag y la lista de bloqueos concretos en texto listo para mostrar. `status` es ok si está apto, danger si el bloqueo es un gravamen/prenda/limitación y warn si solo el estado no es ACTIVO. No mira multas, impuesto, SOAT ni tecnomecánica, y no dice quién es el acreedor de una prenda: eso está en `colombia_prendas_garantias_mobiliarias`. REST: https://placapi.com/docs/apto-traspaso Cuesta 1 crédito por consulta con datos.",
        "path": "/apto-traspaso",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa",
                "docType",
                "docNumber"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. —como lo abrevia la tarjeta de propiedad— se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_vehiculo_basico_runt",
        "title": "Colombia: Vehículo básico (liviano)",
        "description": "PlacApi: Vehículo básico (liviano) en Colombia. Proyección liviana de la ficha del RUNT (Registro Único Nacional de Tránsito) por placa y documento del propietario ACTIVO: exactamente 12 campos — placa, marca, línea, modelo, cilindraje, color, clase, servicio, combustible, estado, fecha de matrícula y organismo de tránsito. Todos texto (`fechaMatricula` puede venir null). Respuesta mínima para apps que solo necesitan lo esencial; `status` siempre es info porque describe el vehículo sin calificarlo. Sin SOAT, tecnomecánica ni limitaciones: para eso está `colombia_consulta_vehicular_runt`. REST: https://placapi.com/docs/vehiculo-basico Cuesta 1 crédito por consulta con datos.",
        "path": "/vehiculo-basico",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa",
                "docType",
                "docNumber"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. —como lo abrevia la tarjeta de propiedad— se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_perdida_total_siniestros",
        "title": "Colombia: Pérdida total / siniestros",
        "description": "PlacApi: Pérdida total / siniestros en Colombia. Historial de siniestros de un vehículo asegurado que publica FASECOLDA (Federación de Aseguradores Colombianos), desde 2008: fecha, amparo y `severidad` de cada registro. Solo pide la placa. La fuente se define como el historial de pérdidas de mayor cuantía por colisión y advierte que no es exhaustivo: trae también algunas de menor cuantía, pero una reparación pagada por la aseguradora puede no figurar, y los hurtos no están (para eso, `colombia_reporte_hurto_vehiculo`). `severidad: \"mayor\"` = la aseguradora indemnizó el vehículo completo (pérdida total); `\"menor\"` = indemnizó una reparación; `\"desconocida\"` = amparo que la fuente no cataloga. REST: https://placapi.com/docs/perdida-total Cuesta 2 créditos por consulta con datos.",
        "path": "/perdida-total",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "colombia_accidentes_transito_bogota",
        "title": "Colombia: Accidentes de tránsito en Bogotá",
        "description": "PlacApi: Accidentes de tránsito en Bogotá (Colombia). Accidentes de tránsito registrados por la autoridad de movilidad de Bogotá (informes IPAT) de un vehículo, por placa: fecha, gravedad (`SOLO DAÑOS`, `CON HERIDOS`, `CON MUERTOS`), número de formulario y código del informe, más recientes primero, con `gravedadMaxima` como resumen. Cada accidente trae además `tipoAccidente` (choque, atropello, volcamiento…), `direccion`, `barrio`, `localidad`, `latitud`, `longitud` y `vehiculosInvolucrados` (clase, servicio, modalidad y si se fue del lugar, sin placas); lo que el registro no tiene llega en `null`, y `detalleDisponible: false` avisa que ese detalle no se pudo consultar completo. REST: https://placapi.com/docs/accidentes-bogota Cuesta 1 crédito por consulta con datos.",
        "path": "/accidentes-bogota",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "colombia_reporte_hurto_vehiculo",
        "title": "Colombia: Reporte de hurto del vehículo",
        "description": "PlacApi: Reporte de hurto del vehículo en Colombia. Denuncias de hurto y demás procesos penales en los que quedó vinculado un carro o una moto de Colombia, solo con la placa: noticias criminales y procesos de extinción de dominio. Cada registro dice el papel del vehículo en el caso (`categoria`: `hurto`, `receptacion` —vehículo robado decomisado a quien lo tenía—, `abuso_de_confianza`, `incautacion`, `accidente`, `usado_en_delito`, `otro`), el tipo de vinculación literal, la fecha, el número de noticia criminal, el delito, el estado del caso (`ACTIVO` o `INACTIVO` con su motivo de archivo) y los datos del vehículo tal como quedaron en el caso, para cotejarlos con la ficha (una placa mal digitada en una denuncia cae sobre otra placa). REST: https://placapi.com/docs/reporte-hurto Cuesta 1 crédito por consulta con datos.",
        "path": "/reporte-hurto",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "colombia_prendas_garantias_mobiliarias",
        "title": "Colombia: Prendas / garantías mobiliarias",
        "description": "PlacApi: Prendas / garantías mobiliarias en Colombia. Prendas inscritas sobre un vehículo en el Registro de Garantías Mobiliarias (RGM) de Confecámaras, solo con la placa. Da el detalle que el RUNT a veces no entrega cuando solo marca la bandera: acreedor(es), deudor/garante (nombre y documento), folio electrónico, fecha de inscripción (formato del registro, dd/mm/aaaa hh:mm:ss) y última operación (inscripción, modificación, ejecución). Sin folios responde `tienePrenda: false` con `garantias: []`, que significa «sin folio en ese registro», no «sin prenda»: la bandera de prenda y los embargos salen del RUNT con el documento del propietario (`colombia_apto_para_traspaso`, `colombia_consulta_vehicular_runt`). Registro sin responder: 502 `source_error`, sin cobro. REST: https://placapi.com/docs/prendas-y-garantias Cuesta 1 crédito por consulta con datos.",
        "path": "/garantias-rgm",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "colombia_taxi_bogota_por_tarjeta_control",
        "title": "Colombia: Taxi de Bogotá por tarjeta de control",
        "description": "PlacApi: Taxi de Bogotá por tarjeta de control: para plataformas de movilidad, aseguradoras y empresas de taxi que verifican que el taxi esté al día. Devuelve la tarjeta, placa, empresa/NIT, número de tarjeta de operación y vencimientos de SOAT/RTM/TO. No publica nombre, documento, foto, sangre ni género del conductor. Una tarjeta inexistente se devuelve como `encontrado: false` (cobra). REST: https://placapi.com/docs/taxi-bogota-tarjeta Cuesta 1 crédito por consulta con datos.",
        "path": "/taxi-bogota/card",
        "inputSchema": {
            "type": "object",
            "required": [
                "tarjeta"
            ],
            "properties": {
                "tarjeta": {
                    "type": "string",
                    "examples": [
                        "TST123456789"
                    ],
                    "description": "Número de tarjeta de control, de 6 a 20 letras o números. Alias: `tarjetaControl`, `card`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "tarjeta": "TST123456789"
                }
            ]
        }
    },
    {
        "name": "colombia_taxi_bogota_por_placa",
        "title": "Colombia: Taxi de Bogotá por placa",
        "description": "PlacApi: Taxi de Bogotá por placa: dice si la placa es de un taxi de Bogotá y devuelve las tarjetas de control asociadas, con empresa/NIT, número de tarjeta de operación y vencimientos de SOAT/RTM/TO. No publica nombre, documento, foto, sangre ni género. Una placa sin taxi responde 200 con `conductores: []` y `encontrado: false` (cobra). REST: https://placapi.com/docs/taxi-bogota-placa Cuesta 1 crédito por consulta con datos.",
        "path": "/taxi-bogota/plate",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "TST123"
                    ],
                    "description": "Placa de 6 letras o números; se normaliza a mayúsculas y sin espacios/guiones. Alias: `plate`, `patente`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "TST123"
                }
            ]
        }
    },
    {
        "name": "colombia_multas_simit",
        "title": "Colombia: Multas SIMIT",
        "description": "PlacApi: Multas SIMIT en Colombia. Multas y comparendos del SIMIT (Sistema Integrado de Información sobre Multas y Sanciones por Infracciones de Tránsito) por placa, con la placa sola o con el documento del propietario, al mismo precio. Con `docType` + `docNumber` une las multas del vehículo con las de esa persona (también las de sus otras placas, que le bloquean trámites como el traspaso), sin repetir ninguna. Sin `docNumber` devuelve la deuda del vehículo —todas las multas asociadas a la placa, sean de su dueño actual, de un dueño anterior o de otro conductor—; no trae las multas de una persona en otras placas, `asociadaDocumento` llega en null y `suspendida`, `cancelada` y `cursos` (que son de la licencia de una persona) llegan en null. REST: https://placapi.com/docs/multas Cuesta 1 crédito por consulta con datos.",
        "path": "/multas",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. —como lo abrevia la tarjeta de propiedad— se normalizan a PPT. Obligatorio si mandas `docNumber`.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_comparendos_por_cedula",
        "title": "Colombia: Comparendos por cédula",
        "description": "PlacApi: Comparendos por cédula en Colombia. Comparendos de una persona por cédula u otro documento (fuente SIMIT, Sistema Integrado de Información sobre Multas y Sanciones por Infracciones de Tránsito): lista tipada con fecha, organismo, infracción, código, estado, valor, departamento y `tipo` de cada comparendo, más `totalComparendos` y `totalDeuda`. A diferencia de Multas SIMIT (`colombia_multas_simit`, por placa), este responde por la persona: un conductor multado en un vehículo ajeno aparece aquí. Una persona sin comparendos también es una consulta con datos y se cobra. Para toda su deuda —comparendos, multas en firme y acuerdos de pago en una respuesta— está `colombia_estado_de_cuenta_transito`. REST: https://placapi.com/docs/comparendos-por-cedula Cuesta 1 crédito por consulta con datos.",
        "path": "/comparendos",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_detalle_comparendo",
        "title": "Colombia: Detalle de comparendo",
        "description": "PlacApi: Detalle de comparendo en Colombia. Detalle de un comparendo puntual: se busca por su número dentro de los comparendos de la persona (cédula) y se devuelve el item completo (fecha, organismo, infracción, código, estado, valor, departamento) o `encontrado: false` con `comparendo: null` si no figura. Ese caso también cobra: la consulta al SIMIT se hizo y la respuesta —que no aparece— es información. `status`: info si no se encontró, ok si está pagada, warn si no. REST: https://placapi.com/docs/detalle-de-comparendo Cuesta 1 crédito por consulta con datos.",
        "path": "/comparendo",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber",
                "numeroComparendo"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                },
                "numeroComparendo": {
                    "type": "string",
                    "examples": [
                        "11001000000012345678"
                    ],
                    "description": "Número del comparendo a buscar dentro de los de la persona. Alias aceptado: `comparendo`."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050",
                    "numeroComparendo": "11001000000012345678"
                }
            ]
        }
    },
    {
        "name": "colombia_acuerdos_de_pago_simit",
        "title": "Colombia: Acuerdos de pago",
        "description": "PlacApi: Acuerdos de pago de comparendos de una persona por cédula (fuente SIMIT): resolución, fecha, estado, valor del acuerdo, saldo pendiente, secretaría y departamento de cada uno, más el total pendiente. Dice si alguien está pagando a plazos una multa, que en la lista de comparendos sigue figurando como deuda. El SIMIT no publica el departamento del acuerdo, así que `departamento` viene `\"\"`. `status`: ok sin acuerdos, warn con al menos uno. Este bloque también viene, con comparendos y resoluciones, en `colombia_estado_de_cuenta_transito` (2 créditos los tres). REST: https://placapi.com/docs/acuerdos-de-pago Cuesta 1 crédito por consulta con datos.",
        "path": "/acuerdos-pago",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_resoluciones_transito_simit",
        "title": "Colombia: Resoluciones de tránsito",
        "description": "PlacApi: Resoluciones de tránsito en Colombia. Resoluciones sancionatorias asociadas a una persona por cédula (fuente SIMIT): las multas en firme, que ya tienen número de resolución tras el proceso contravencional, con fecha, organismo, infracción, código, estado, valor y departamento, más el total adeudado. Este bloque también viene, con comparendos y acuerdos de pago, en `colombia_estado_de_cuenta_transito` (2 créditos los tres). REST: https://placapi.com/docs/resoluciones-de-transito Cuesta 1 crédito por consulta con datos.",
        "path": "/resoluciones",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_estado_de_cuenta_transito",
        "title": "Colombia: Estado de cuenta de tránsito",
        "description": "PlacApi: Estado de cuenta de tránsito en Colombia. Toda la deuda de tránsito de una persona por cédula (fuente SIMIT) en una sola respuesta: sus comparendos, sus resoluciones sancionatorias —las multas en firme— y sus acuerdos de pago, cada bloque con su conteo, su subtotal y el detalle de cada ítem en la misma forma que entregan `colombia_comparendos_por_cedula`, `colombia_resoluciones_transito_simit` y `colombia_acuerdos_de_pago_simit`. Cuesta 2 créditos: pedir los tres por separado cuesta 3. `totalDeuda` es el total del estado de cuenta de la persona, la cifra con la que hay que comparar; no sumes los subtotales, porque una misma infracción puede figurar en dos bloques. `pazSalvo` es `true` solo si ese total es 0. REST: https://placapi.com/docs/estado-de-cuenta-de-transito Cuesta 2 créditos por consulta con datos.",
        "path": "/estado-cuenta-transito",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_paz_y_salvo_transito",
        "title": "Colombia: Paz y salvo de tránsito",
        "description": "PlacApi: Paz y salvo de tránsito de una persona por cédula (fuente SIMIT): indica en `pazSalvo` si está a paz y salvo (sin comparendos ni deuda pendiente), el total adeudado y la cantidad de comparendos. `status` es ok a paz y salvo, warn si no. Es la decisión en un solo campo, para flujos de trámite que solo necesitan seguir o parar; el desglose de la deuda está en `colombia_estado_de_cuenta_transito`. No sustituye el certificado oficial del organismo de tránsito. REST: https://placapi.com/docs/paz-y-salvo Cuesta 1 crédito por consulta con datos.",
        "path": "/paz-salvo",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_suspension_licencia_conduccion",
        "title": "Colombia: Suspensión de licencia",
        "description": "PlacApi: Suspensión de licencia en Colombia. Si la licencia de conducción de una persona está suspendida o cancelada, por cédula u otro documento (fuente SIMIT): banderas `suspendida`/`cancelada` y, cuando aplica, la vigencia de la medida (`fechaDesde`, `fechaHasta` en AAAA-MM-DD y `organismo` de tránsito); sin medida los tres campos vienen null. `status` es danger si está suspendida o cancelada, ok si no; un conductor sin medida también es una consulta con datos y se cobra. Complementa a `colombia_licencia_de_conduccion` (RUNT: categorías, estado y vencimiento): una licencia puede figurar vigente en el RUNT y estar suspendida por una medida del organismo de tránsito. Lo usan flotas, empresas de transporte, plataformas de movilidad y agencias de licencias. REST: https://placapi.com/docs/suspension-de-licencia Cuesta 1 crédito por consulta con datos.",
        "path": "/suspension-licencia",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_licencia_de_conduccion",
        "title": "Colombia: Licencias de conducción",
        "description": "PlacApi: Licencias de conducción por cédula (RUNT ciudadano): datos del conductor (nombre, estado de conductor y de ciudadano, número y fecha de inscripción), el arreglo `licenses` con una entrada por categoría —categoría, estado, número, organismo que expide, expedición, vencimiento, restricciones y, si aplica, resolución y fechas de suspensión— y los bloques de infracciones, solicitudes, certificados de aptitud y médicos, trámites SICOV, pagos ANSV, validaciones de identidad e impuestos de tránsito. Los bloques que el RUNT devuelve vacíos para la mayoría de documentos llegan como arreglos vacíos, no como null. Desde el 6-ago-2026 la fuente oficial exige el `primerApellido` del titular y devuelve el nombre ENMASCARADO (`JN P*Z`). REST: https://placapi.com/docs/licencias-conduccion Cuesta 1 crédito por consulta con datos.",
        "path": "/licencia",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "primerApellido": {
                    "type": "string",
                    "examples": [
                        "PÉREZ"
                    ],
                    "description": "Primer apellido del titular del documento. La fuente oficial lo exige desde el 6-ago-2026, pero acá es OPCIONAL: 1 crédito si envías el apellido, 2 si no lo mandas (lo averiguamos por ti)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050",
                    "primerApellido": "PÉREZ"
                }
            ]
        }
    },
    {
        "name": "colombia_avaluo_fasecolda",
        "title": "Colombia: Avalúo FASECOLDA",
        "description": "PlacApi: Avalúo FASECOLDA en Colombia. Valor comercial de la guía de valores FASECOLDA (Federación de Aseguradores Colombianos) por placa: código FASECOLDA, marca, línea, modelo (año), valor comercial en pesos, clase y la ficha técnica completa en `fichaTecnica` (38 campos: motor, dimensiones, capacidades, seguridad, equipamiento y clasificación — los mismos de `colombia_avaluo_fasecolda_por_codigo`). Pide la placa y el documento del propietario, porque el VIN y el modelo se resuelven primero en el RUNT: no hace falta conocer el VIN ni el código. Sin el documento, `colombia_ficha_runt_soat_tecnomecanica_por_placa` devuelve la ficha con el VIN y `colombia_avaluo_fasecolda_por_vin` lo valora. REST: https://placapi.com/docs/avaluo Cuesta 1 crédito por consulta con datos.",
        "path": "/avaluo",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa",
                "docType",
                "docNumber"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. —como lo abrevia la tarjeta de propiedad— se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_avaluo_fasecolda_por_codigo",
        "title": "Colombia: Avalúo FASECOLDA por código",
        "description": "PlacApi: Avalúo FASECOLDA por código en Colombia. Valor comercial FASECOLDA directo por código, sin resolver placa→código. Para aseguradoras y peritos que ya tienen el código FASECOLDA. Acepta `codeFasecolda` y opcionalmente `modelo` (año) para desambiguar el valor. Un código es una sola versión, así que `rangoMercado` llega igual a `valorComercial`; la curva entre años de esa versión viaja en `valoresPorAnio`. REST: https://placapi.com/docs/avaluo-por-codigo Cuesta 1 crédito por consulta con datos.",
        "path": "/avaluo-por-codigo",
        "inputSchema": {
            "type": "object",
            "required": [
                "codeFasecolda"
            ],
            "properties": {
                "codeFasecolda": {
                    "type": "string",
                    "examples": [
                        "05636023"
                    ],
                    "description": "Código FASECOLDA del vehículo (numérico). Alias aceptado: `codigo`."
                },
                "modelo": {
                    "type": "number",
                    "examples": [
                        2023
                    ],
                    "description": "Año del modelo; ajusta el valor comercial al año indicado."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "codeFasecolda": "05636023"
                }
            ]
        }
    },
    {
        "name": "colombia_avaluo_fasecolda_por_vin",
        "title": "Colombia: Avalúo FASECOLDA por VIN",
        "description": "PlacApi: Avalúo FASECOLDA por VIN en Colombia. Valor comercial FASECOLDA y ficha técnica completa por VIN (número de chasis), sin placa ni documento del propietario. Misma respuesta que `colombia_avaluo_fasecolda` —código FASECOLDA, marca, línea, modelo (año), valor comercial en pesos, clase, `fichaTecnica` con sus 38 campos, `valoresPorAnio` y `codigoFoto`— pero entrando directo: FASECOLDA siempre se consultó por VIN, y en la versión por placa el documento del propietario existe solo para que el registro nacional devuelva ese número. Quien ya lo tiene a la vista se ahorra ese paso, su espera y su modo de falla más común (el documento que no corresponde al propietario activo). REST: https://placapi.com/docs/avaluo-por-vin Cuesta 1 crédito por consulta con datos.",
        "path": "/avaluo-por-vin",
        "inputSchema": {
            "type": "object",
            "required": [
                "vin"
            ],
            "properties": {
                "vin": {
                    "type": "string",
                    "examples": [
                        "9GAJC6915FB040270"
                    ],
                    "description": "VIN o número de chasis: 11 a 17 caracteres, sin las letras I, O ni Q (el estándar las excluye para no confundirlas con 1 y 0). El rango llega hasta 11 porque las motos y los vehículos viejos traen series más cortas que el VIN moderno de 17."
                },
                "marca": {
                    "type": "string",
                    "examples": [
                        "MAZDA"
                    ],
                    "description": "Marca del vehículo. Solo se usa si FASECOLDA no decodifica el VIN; entonces es obligatoria de hecho para que el respaldo por catálogo encuentre algo."
                },
                "linea": {
                    "type": "string",
                    "examples": [
                        "CX-30"
                    ],
                    "description": "Línea o referencia tal como la nombra la tarjeta de propiedad (`CX-30`, `NS 200`). Sin línea el respaldo no adivina: una marca y un año enteros no son un avalúo."
                },
                "modelo": {
                    "type": "number",
                    "examples": [
                        2026
                    ],
                    "description": "Año del modelo. En el catálogo vehicular colombiano «modelo» es el año, no la línea. Con el camino por VIN ajusta el valor al año pedido."
                },
                "cilindraje": {
                    "type": "number",
                    "examples": [
                        2000
                    ],
                    "description": "Cilindraje en centímetros cúbicos. Acota el grupo de versiones cuando el respaldo por catálogo tiene que elegir."
                },
                "clase": {
                    "type": "string",
                    "examples": [
                        "CAMIONETA"
                    ],
                    "description": "Clase del vehículo (`AUTOMOVIL`, `CAMIONETA`, `MOTOCICLETA`…). Orienta la categoría del catálogo, que en la fuente está separada por tipo."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "vin": "9GAJC6915FB040270"
                }
            ]
        }
    },
    {
        "name": "colombia_avaluo_base_gravable_mintransporte",
        "title": "Colombia: Avalúo base gravable (Ministerio de Transporte)",
        "description": "PlacApi: Avalúo base gravable (Ministerio de Transporte) en Colombia. Devuelve el avalúo base gravable de un vehículo colombiano: el valor que el Ministerio de Transporte fija cada año por resolución, publicado en SIBGA, y sobre el que los departamentos liquidan el impuesto vehicular. Se consulta por placa o por marca, línea y modelo. No es el valor FASECOLDA de `colombia_avaluo_fasecolda`: ese es la referencia de mercado de las aseguradoras, y las dos cifras no tienen por qué coincidir. Dos entradas: por placa (`placa` + `docType` + `docNumber`; la ficha del registro nacional pone marca, línea, modelo, cilindraje, clase y combustible) o por características (`marca` + `linea` + `modelo`, y si los tienes `cilindraje`, `clase` y `combustible`). Si llega `placa`, manda la placa. REST: https://placapi.com/docs/avaluo-base-gravable Cuesta 1 crédito por consulta con datos.",
        "path": "/avaluo-base-gravable",
        "inputSchema": {
            "type": "object",
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo, para la entrada por placa (con `docType` y `docNumber`). 5 a 7 caracteres alfanuméricos; guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario, con `placa` (CC, CE, NIT, PA, TI, CD, PPT, RC).",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Con `placa`. Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                },
                "marca": {
                    "type": "string",
                    "examples": [
                        "MAZDA"
                    ],
                    "description": "Entrada por características (sin `placa`): marca del vehículo tal como la trae la tarjeta de propiedad."
                },
                "linea": {
                    "type": "string",
                    "examples": [
                        "CX-30"
                    ],
                    "description": "Entrada por características: línea tal como la trae la tarjeta de propiedad (`CX-30`, `SAIL`, `CB190R`). Con la versión (`DUSTER DYNAMIQUE 4X4`) el avalúo sale exacto más seguido; con el nombre comercial solo, puede salir `aproximado`."
                },
                "modelo": {
                    "type": "number",
                    "examples": [
                        2023
                    ],
                    "description": "Entrada por características: año del modelo (en Colombia «modelo» es el año)."
                },
                "cilindraje": {
                    "type": "number",
                    "examples": [
                        2488
                    ],
                    "description": "Entrada por características: cilindraje en cc. Opcional, pero separa versiones del mismo nombre con otro motor; sin él, salen todas como alternativas."
                },
                "clase": {
                    "type": "string",
                    "examples": [
                        "CAMIONETA"
                    ],
                    "description": "Entrada por características: clase del vehículo (`AUTOMOVIL`, `CAMIONETA`, `CAMPERO`, `MOTOCICLETA`, `CAMION`, `BUS`, `BUSETA`, `MICROBUS`, `VOLQUETA`…). Sin ella se busca en automóviles, camionetas y motos."
                },
                "combustible": {
                    "type": "string",
                    "examples": [
                        "GASOLINA"
                    ],
                    "description": "Entrada por características: `ELECTRICO`, o el de un híbrido (`GASO ELEC`, `DIES ELEC`), que el Ministerio avalúa en tablas aparte. Con gasolina o diésel no hace falta."
                },
                "periodo": {
                    "type": "number",
                    "examples": [
                        2026
                    ],
                    "description": "Año gravable del avalúo (se publican del 2016 en adelante). Sin él, el último publicado."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_catalogo_fasecolda_marcas_modelos",
        "title": "Colombia: Catálogo de marcas, modelos y versiones",
        "description": "PlacApi: Catálogo de marcas, modelos y versiones en Colombia. Catálogo de la guía de valores FASECOLDA: marcas, modelos (años), referencias y versiones de vehículos en Colombia, en cascada para poblar un selector: sin filtros trae las marcas y los años; con `marca`, sus referencias; con `marca` + `modelo` (o + `referencia`), las versiones. Cada versión trae su código FASECOLDA —el mismo que acepta `colombia_avaluo_fasecolda_por_codigo`—, el valor de mercado (`valorUsado`), el precio 0km (`valorNuevo`, solo en años que aún se venden nuevos) y la ficha técnica: los campos planos de siempre (cilindraje, potencia, airbags, puertas, tracción) más `fichaTecnica`, con los 38 campos completos de la guía y sus valores normalizados, y `codigoFoto` con los identificadores de su imagen (vacío si no hay). REST: https://placapi.com/docs/catalogo-vehicular Cuesta 1 crédito por consulta con datos.",
        "path": "/catalogo",
        "inputSchema": {
            "type": "object",
            "properties": {
                "categoria": {
                    "type": "string",
                    "examples": [
                        "automovil"
                    ],
                    "description": "Tipo de vehículo: `automovil` (default, incluye las SUV de pasajeros), `camioneta` (pickup y camioneta de carga), `moto` (incluye motocarro), `carga` (pesado de carga), `bus` (bus, buseta y microbús) o `remolque`."
                },
                "soloConPrecio": {
                    "type": "boolean",
                    "examples": [
                        true
                    ],
                    "description": "`true` por defecto: solo devuelve las versiones con valor publicado para el año pedido. En `false` aparecen también las que existen sin precio para ese año (Toyota 2024 pasa de 44 a 401 versiones, casi todas en 0)."
                },
                "marca": {
                    "type": "string",
                    "examples": [
                        "Toyota"
                    ],
                    "description": "Marca por nombre (`Toyota`) o por id del catálogo (`178`). Sin tildes ni mayúsculas importa."
                },
                "modelo": {
                    "type": "string",
                    "examples": [
                        "2024"
                    ],
                    "description": "Año del modelo (`2024`). En el catálogo vehicular colombiano «modelo» es el año, no la línea."
                },
                "referencia": {
                    "type": "string",
                    "examples": [
                        "Corolla"
                    ],
                    "description": "Referencia/línea por nombre o id, resuelta dentro de la marca elegida. Admite prefijo: `Corolla` encuentra `COROLLA [12] [FL]`."
                },
                "listas": {
                    "type": "string",
                    "examples": [
                        "todas"
                    ],
                    "description": "`todas` devuelve `marcas`, `modelos` y `referencias` aunque su filtro ya esté decidido. Útil para repintar los tres selectores de un formulario con una sola llamada; por defecto cada lista se omite cuando ya elegiste ese filtro."
                },
                "pagina": {
                    "type": "number",
                    "examples": [
                        1
                    ],
                    "description": "Página de versiones (default 1). Pedir una página más allá de `paginacion.paginas` responde 404 `consulta_sin_resultado`, con un mensaje que dice cuántas versiones y páginas hay: el recorrido termina en `paginas`."
                },
                "porPagina": {
                    "type": "number",
                    "examples": [
                        50
                    ],
                    "description": "Versiones por página (default 50, máximo 200). Con `soloConPrecio` el filtro se aplica ANTES de paginar: cada página viene llena, `paginacion.total` y `paginacion.paginas` cuentan solo las versiones con precio y `paginacion.descartadasSinPrecio` dice cuántas se quitaron del resultado completo."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "marca": "Toyota",
                    "modelo": "2026"
                }
            ]
        }
    },
    {
        "name": "colombia_impuesto_vehicular",
        "title": "Colombia: Impuesto vehicular",
        "description": "PlacApi: Impuesto vehicular en Colombia. Estado del impuesto vehicular por departamento. El departamento se resuelve desde el organismo de tránsito del RUNT por placa. Si el vehículo cambió de dueño después del 1 de enero, el impuesto del año sigue a nombre del anterior, que era el responsable ese día: el RUNT ya no acepta su documento (`propietario_no_coincide`) y la secretaría de hacienda no reconoce el del actual («a nombre de otro contribuyente»). Manda el del propietario actual en `docNumber` y el del anterior en `oldDocNumber`: la hacienda se consulta primero con el actual y, solo si la fuente contesta que ese documento no es el contribuyente, se reintenta con el anterior. El tipo del anterior se detecta solo (NIT o el `docType` de la petición). REST: https://placapi.com/docs/impuesto-vehicular Cuesta 2 créditos por consulta con datos.",
        "path": "/impuestos",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa",
                "docType",
                "docNumber"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. —como lo abrevia la tarjeta de propiedad— se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                },
                "oldDocNumber": {
                    "type": "string",
                    "examples": [
                        "1020304060"
                    ],
                    "description": "Opcional. Documento del propietario ANTERIOR, como FALLBACK: la secretaría de hacienda se consulta primero con `docNumber` (el propietario actual, que ubica el departamento en el RUNT) y, solo si la fuente contesta que ese documento no es el contribuyente del impuesto —pasa cuando el vehículo cambió de dueño después del 1 de enero y el impuesto del año se liquida al dueño anterior—, se reintenta con `oldDocNumber`."
                },
                "departamento": {
                    "type": "string",
                    "examples": [
                        "Bogotá"
                    ],
                    "description": "Opcional. Departamento donde está matriculado el vehículo (`Bogotá`, `Antioquia`, `Valle del Cauca`, `Norte de Santander`…; con o sin tildes, y se aceptan nombres comunes como `Valle` o `Bogotá D.C.`)."
                },
                "ownerName": {
                    "type": "string",
                    "examples": [
                        "ANA LUCIA TORRES MEJIA"
                    ],
                    "description": "Opcional. Nombre completo del titular del documento que se consulta en la secretaría de hacienda: el de `docNumber` (para un NIT, la razón social) y, si la fuente rechazó al actual y se reintentó con `oldDocNumber`, el de ese."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_derechos_transito_barranquilla",
        "title": "Colombia: Derechos de tránsito de Barranquilla",
        "description": "PlacApi: Derechos de tránsito de Barranquilla en Colombia. Deuda de la tasa anual de derechos de tránsito de Barranquilla, solo con la placa: el cobro distrital que pagan los vehículos matriculados en la ciudad, aparte del impuesto vehicular (ese lo cobra la Gobernación del Atlántico y sale de `colombia_impuesto_vehicular`). Devuelve `alDia`, `totalPendiente` y cada vigencia con su capital, intereses, costas y total, más la ficha del vehículo (marca, línea, modelo, clase, carrocería, fecha de matrícula y servicio) cuando hay deuda. Los valores van sin el descuento por pronto pago y con los intereses al día de la consulta. Una vigencia en acuerdo de pago sale con `estado: \"acuerdo_de_pago\"` y montos en null: el saldo va en el acuerdo, no se suma a `totalPendiente` y `alDia` queda en false. REST: https://placapi.com/docs/derechos-de-transito-barranquilla Cuesta 1 crédito por consulta con datos.",
        "path": "/derechos-transito-barranquilla",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "colombia_pico_y_placa",
        "title": "Colombia: Pico y placa",
        "description": "PlacApi: Pico y placa en Colombia. Restricción de pico y placa por ubicación y tipo de vehículo. Filtra por `ciudad` o por `lat`/`lng` (geolocaliza la ciudad; manda sobre `ciudad`). `tipoVehiculo` = carro (default) o moto. Qué dígito de la placa se evalúa lo fija el decreto de cada ciudad y viene en `digitoPlaca`: por defecto el último para carro y el primero para moto, pero no en todas: varias ciudades restringen también la moto por el último, así que hay que leer `digitoPlaca` en vez de asumir la regla. La `placa` es opcional: con placa indica si aplica hoy/mañana; sin placa devuelve qué dígitos restringen. Sin ubicación devuelve todas las ciudades monitoreadas. REST: https://placapi.com/docs/pico-y-placa Cuesta 1 crédito por consulta con datos.",
        "path": "/pico-y-placa",
        "inputSchema": {
            "type": "object",
            "properties": {
                "ciudad": {
                    "type": "string",
                    "examples": [
                        "Bogotá"
                    ],
                    "description": "Ciudad a consultar (ej. Bogotá)."
                },
                "lat": {
                    "type": "number",
                    "examples": [
                        4.65
                    ],
                    "description": "Latitud; requiere lng. Geolocaliza la ciudad y manda sobre `ciudad`."
                },
                "lng": {
                    "type": "number",
                    "examples": [
                        -74.1
                    ],
                    "description": "Longitud; requiere lat."
                },
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa; agrega hoyAplica/manianaAplica."
                },
                "tipoVehiculo": {
                    "type": "string",
                    "examples": [
                        "carro"
                    ],
                    "description": "carro | moto | taxi | publico. El dígito que se evalúa lo decide cada ciudad y se devuelve en `digitoPlaca`. taxi y publico (placa blanca) no tienen reglas cargadas en ninguna ciudad: devuelven tienePicoYPlaca:false con el motivo en `nota`."
                },
                "servicio": {
                    "type": "string",
                    "examples": [
                        "Público"
                    ],
                    "description": "Servicio del RUNT (Particular | Público | Oficial | Diplomático). Con Público el vehículo se evalúa como placa blanca. Este endpoint no consulta el RUNT, así que es la única forma de decírselo."
                },
                "clase": {
                    "type": "string",
                    "examples": [
                        "AUTOMOVIL"
                    ],
                    "description": "Clase del RUNT (AUTOMOVIL, BUS, MOTOCICLETA…). Junto con `servicio` decide el tipo: en servicio público, AUTOMOVIL/CAMIONETA/CAMPERO son taxi y el resto publico."
                }
            },
            "examples": [
                {
                    "ciudad": "Bogotá",
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "colombia_antecedentes_disciplinarios_procuraduria",
        "title": "Colombia: Antecedentes disciplinarios",
        "description": "PlacApi: Antecedentes disciplinarios de una persona por documento (CC, CE, NIT, PPT o PEP), del sistema SIRI de la Procuraduría General de la Nación: si registra sanciones o inhabilidades vigentes, con el nombre completo del titular y el número del certificado para verificarlo ante la entidad. Cuando hay anotaciones vienen ESTRUCTURADAS —sanción, término, clase, delitos, providencia (autoridad y fechas) e inhabilidades con su vigencia—, no como bloque de texto. `inhabilitadoHasta` resume la fecha más lejana de todas: es lo que responde \"¿puedo vincular a esta persona hoy?\" sin recorrer el resto (un certificado real trajo 323 anotaciones, y `anotaciones` viene topada en 50 con el conteo real en `totalAnotaciones`). REST: https://placapi.com/docs/antecedentes-disciplinarios Cuesta 1 crédito por consulta con datos.",
        "path": "/antecedentes-disciplinarios",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Esta fuente maneja CC, CE, NIT, PPT y PEP; con PA, TI, CD o RC responde 400 `tipo_documento_no_soportado`.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "primerNombre": {
                    "type": "string",
                    "examples": [
                        "JUAN"
                    ],
                    "description": "Primer nombre del titular. OPCIONAL y no lo exige la fuente: puede agilizar la consulta. No cambia el resultado ni la caché."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_antecedentes_fiscales_contraloria",
        "title": "Colombia: Antecedentes fiscales",
        "description": "PlacApi: Antecedentes fiscales de una persona natural por documento (CC, CE, TI, PA, PPT o PEP), del Boletín de Responsables Fiscales (SIBOR) de la Contraloría General de la República: si está reportada como responsable fiscal, con la leyenda del certificado y el código con el que se comprueba su autenticidad ante la entidad. Es el requisito para contratar con el Estado y para posesionarse en cargos públicos. Una respuesta «no reportado» COBRA: es el dato que se vino a comprobar. La Contraloría certifica «no reportado» también para documentos que no existen, y su respuesta no trae el nombre del titular: para confirmar que el documento tiene titular está `colombia_nombre_por_cedula`. REST: https://placapi.com/docs/antecedentes-fiscales Cuesta 1 crédito por consulta con datos.",
        "path": "/antecedentes-fiscales",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Esta fuente maneja CC, CE, TI, PA, PPT y PEP (personas naturales). Con NIT, CD o RC responde 400 `tipo_documento_no_soportado`: las personas jurídicas se certifican por otra vía.",
                    "enum": [
                        "CC",
                        "CE",
                        "TI",
                        "PA",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_antecedentes_judiciales_policia",
        "title": "Colombia: Antecedentes judiciales",
        "description": "PlacApi: Antecedentes judiciales de una persona por documento (CC, CE, PA o CD), del registro de la Policía Nacional: si tiene asuntos pendientes con las autoridades judiciales HOY. Por la Sentencia SU-458 de 2012 la consulta de terceros no revela condenas ya cumplidas o prescritas, así que no es un historial penal. `descripcion` trae la leyenda textual del registro, que tiene dos formas para el caso sin asuntos pendientes y no son intercambiables: conviene leerla, no solo la bandera. Devuelve además el nombre del titular en orden apellidos-nombres. `nombre` vacío es una señal, no un hueco: el registro omite esa línea cuando el documento no figura en la Registraduría. REST: https://placapi.com/docs/antecedentes-judiciales Cuesta 2 créditos por consulta con datos.",
        "path": "/antecedentes-judiciales",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Esta fuente maneja CC, CE, PA y CD (documento de país de origen). Con NIT, TI, PPT, RC o PEP responde 400 `tipo_documento_no_soportado`.",
                    "enum": [
                        "CC",
                        "CE",
                        "PA",
                        "CD"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_medidas_correctivas_rnmc",
        "title": "Colombia: Medidas correctivas (RNMC)",
        "description": "PlacApi: Medidas correctivas (RNMC) en Colombia. Antecedentes de medidas correctivas de la Policía Nacional por documento: si la persona tiene medidas correctivas pendientes por cumplir en el Registro Nacional de Medidas Correctivas (RNMC), creado por la Ley 1801 de 2016, el Código Nacional de Seguridad y Convivencia Ciudadana. Son las sanciones por comportamientos contrarios a la convivencia —riñas, consumo en espacio público, porte de armas blancas, ruido— y quedan pendientes hasta que la persona paga la multa o cumple la medida pedagógica. REST: https://placapi.com/docs/medidas-correctivas Cuesta 1 crédito por consulta con datos.",
        "path": "/antecedentes-rnmc",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Si no se manda, `CC`. Con `CC` la fecha de expedición es obligatoria y el registro la valida contra la Registraduría; con `CE`, `TI`, `PA`, `PPT` y `PEP` no la pide.",
                    "enum": [
                        "CC",
                        "CE",
                        "TI",
                        "PA",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptados: `doc`, `documento`."
                },
                "fechaExpedicion": {
                    "type": "string",
                    "examples": [
                        "05/10/2018"
                    ],
                    "description": "Obligatoria con `CC`; con los demás tipos el registro no la pide y se ignora. Fecha de expedición del documento en formato DD/MM/AAAA. Se aceptan guiones y puntos como separador y se normalizan."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050",
                    "fechaExpedicion": "05/10/2018"
                }
            ]
        }
    },
    {
        "name": "colombia_nombre_por_cedula",
        "title": "Colombia: Nombre por documento",
        "description": "PlacApi: Nombre por documento en Colombia. Nombre completo del titular de un documento de identidad colombiano (CC, CE, TI, RC, PA, NIT, PPT o PEP), del registro social del DNP o, si la persona no figura ahí, del certificado de la Procuraduría General de la Nación. Devuelve además ese nombre dividido en palabras en `partes`, en el orden nombres-apellidos del registro. Los dos registros van en cascada: primero el registro social del DNP —el más rápido, y además trae `sexo`, `edad`, `municipio` y `departamento`—, y si la persona no figura ahí cae al certificado de la Procuraduría, que cubre a cualquiera con documento colombiano pero tarda más. `origen` dice cuál respondió, así se sabe por qué unos campos vienen vacíos. REST: https://placapi.com/docs/nombre-por-cedula Cuesta 1 crédito por consulta con datos.",
        "path": "/cedula",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. La cobertura depende de cuál de los dos registros responda: el social maneja RC, TI, CC, CE, PA, PEP y PPT; el certificado maneja CC, CE, NIT, PPT y PEP. Un tipo que ninguno acepta responde 400 `tipo_documento_no_soportado` sin cobrar.",
                    "enum": [
                        "CC",
                        "CE",
                        "TI",
                        "RC",
                        "PA",
                        "NIT",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "primerNombre": {
                    "type": "string",
                    "examples": [
                        "JUAN"
                    ],
                    "description": "Primer nombre del titular. OPCIONAL: solo se usa si la consulta cae al certificado, donde puede agilizarla. No cambia el resultado ni la caché."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_sisben",
        "title": "Colombia: Clasificación social (Sisbén y RUI)",
        "description": "PlacApi: Clasificación social (Sisbén y RUI) en Colombia. Clasificación socioeconómica de una persona por documento, de la Ventanilla Social del DNP. Devuelve el grupo del Sisbén IV (A pobreza extrema · B pobreza moderada · C vulnerable · D no pobre/no vulnerable) con su subgrupo y descripción, el grupo del RUI —el Registro Universal de Ingresos, la escala que reemplazó al Sisbén como criterio de focalización— y los datos básicos de la persona: nombre, sexo, edad, municipio y departamento. Sirve para verificar elegibilidad a subsidios y programas sociales. Una persona no registrada responde 404 y NO cobra. REST: https://placapi.com/docs/sisben Cuesta 1 crédito por consulta con datos.",
        "path": "/sisben",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Es un registro de PERSONAS naturales: con NIT o carné diplomático responde 400 `tipo_documento_no_soportado` sin cobrar.",
                    "enum": [
                        "CC",
                        "CE",
                        "TI",
                        "RC",
                        "PA",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_registro_universal_ingresos_rui",
        "title": "Colombia: Registro Universal de Ingresos (RUI)",
        "description": "PlacApi: Registro Universal de Ingresos (RUI) en Colombia. Grupo del Registro Universal de Ingresos (RUI) de una persona por documento, de la Ventanilla Social del DNP: el nivel y el grupo de ingresos con los que hoy se decide el acceso a programas sociales. Es el mismo endpoint que `colombia_sisben` y devuelve el mismo objeto —la fuente entrega las dos escalas juntas y aquí se entregan las dos—, así que da igual cuál se llame; existe con nombre propio porque el RUI reemplazó al Sisbén como criterio de focalización y quien trae una regla escrita en grupos del RUI no puede traducirla a grupos del Sisbén. Junto al RUI vienen el grupo del Sisbén IV y los datos básicos de la persona; el detalle de esa escala está en `colombia_sisben`. Una persona no registrada responde 404 y NO cobra. REST: https://placapi.com/docs/rui Cuesta 1 crédito por consulta con datos.",
        "path": "/rui",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Es un registro de PERSONAS naturales: con NIT o carné diplomático responde 400 `tipo_documento_no_soportado` sin cobrar.",
                    "enum": [
                        "CC",
                        "CE",
                        "TI",
                        "RC",
                        "PA",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_puesto_de_votacion",
        "title": "Colombia: Puesto de votación",
        "description": "PlacApi: Puesto de votación en Colombia. Dónde le toca votar a una persona, por cédula, del censo electoral de la Registraduría. Devuelve el puesto con su nombre oficial, la dirección, el número de mesa, el municipio y departamento, el código DIVIPOL del puesto —el mismo con el que la Registraduría publica logística y resultados— y las coordenadas del sitio con enlace de navegación, cuando la fuente lo tiene georreferenciado. Trae además `fechaInscripcion`, que es desde cuándo la persona figura en ese puesto: eso delata a quien acaba de trasladarse. No es estacional: consulta el lugar de votación vigente y responde también fuera de calendario electoral. REST: https://placapi.com/docs/puesto-de-votacion Cuesta 1 crédito por consulta con datos.",
        "path": "/puesto-votacion",
        "inputSchema": {
            "type": "object",
            "required": [
                "docType",
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. El censo electoral es de ciudadanos colombianos y solo maneja cédula de ciudadanía: cualquier otro valor responde 400 `tipo_documento_no_soportado` sin cobrar y sin consultar a la fuente.",
                    "enum": [
                        "CC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de cédula. Alias aceptado: `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_afiliaciones_seguridad_social_ruaf",
        "title": "Colombia: Afiliaciones a seguridad social",
        "description": "PlacApi: Afiliaciones a seguridad social en Colombia. Todas las afiliaciones de una persona al sistema de seguridad social, del RUAF del Ministerio de Salud, en UNA llamada: salud (EPS, régimen, tipo de afiliado y estado), pensiones (fondo y régimen), riesgos laborales (ARL), caja de compensación, cesantías, si está pensionada y a qué programas de asistencia social está vinculada. Responde \"¿esta persona está cotizando hoy, dónde y por qué régimen?\" — la pregunta de una vinculación laboral o un estudio de seguridad. Requiere la fecha de expedición del documento: la exige la fuente para autenticar, no nosotros. `fechaCorte` dice hasta cuándo están actualizados los datos, que NO es la fecha de la consulta: el Ministerio consolida con rezago. REST: https://placapi.com/docs/ruaf Cuesta 2 créditos por consulta con datos.",
        "path": "/ruaf",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber",
                "fechaExpedicion"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Por defecto `CC`. Con NIT responde 400 `tipo_documento_no_soportado`: el RUAF es un registro de personas naturales.",
                    "enum": [
                        "CC",
                        "CE",
                        "TI",
                        "RC",
                        "PA",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptados: `doc`, `documento`."
                },
                "fechaExpedicion": {
                    "type": "string",
                    "examples": [
                        "05/10/2018"
                    ],
                    "description": "Fecha de expedición del documento en formato DD/MM/AAAA. Se aceptan guiones y puntos como separador y se normalizan. NO se acepta AAAA-MM-DD: la fuente lo leería al revés y respondería \"no coincide\" sin explicar por qué."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050",
                    "fechaExpedicion": "05/10/2018"
                }
            ]
        }
    },
    {
        "name": "colombia_afiliacion_eps_adres",
        "title": "Colombia: Afiliación en salud (ADRES)",
        "description": "PlacApi: Afiliación en salud (ADRES) (Colombia). La afiliación en salud de una persona por documento, de la Base de Datos Única de Afiliados (BDUA) que administra la ADRES: la EPS, el régimen (contributivo o subsidiado), el estado (activo/retirado), el tipo de afiliado (cotizante, beneficiario, cabeza de familia) y las fechas de afiliación y finalización, junto con los datos básicos de la persona y su ciudad. Responde en segundos y no pide fecha de expedición del documento. `afiliaciones` trae el historial completo —una fila por traslado de EPS o cambio de régimen— y la fila ACTIVA es la afiliación vigente. REST: https://placapi.com/docs/eps Cuesta 1 crédito por consulta con datos.",
        "path": "/eps",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Por defecto `CC`. Son los códigos del registro de salud: PE = Permiso Especial de Permanencia, PT = Permiso por Protección Temporal, PC = PEP-Tutor, NU = NUIP.",
                    "enum": [
                        "CC",
                        "TI",
                        "CE",
                        "PA",
                        "RC",
                        "NU",
                        "AS",
                        "MS",
                        "CD",
                        "CN",
                        "SC",
                        "PE",
                        "PT",
                        "PC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento: de 1 a 14 dígitos, o de 8 a 10 caracteres alfanuméricos para pasaportes (es la forma que acepta el registro). Un PEP lleva exactamente 15 dígitos; un PPT, un PEP-Tutor o un salvoconducto, máximo 9. Alias aceptados: `doc`, `documento`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_afiliacion_arl_sura",
        "title": "Colombia: Afiliación a ARL SURA (riesgos laborales)",
        "description": "PlacApi: Afiliación a ARL SURA (riesgos laborales) en Colombia. La afiliación a riesgos laborales de una persona en la ARL SURA —la administradora más grande del país— por documento, sin fecha de expedición. Devuelve el veredicto `afiliado`, el estado de la afiliación, el nombre del afiliado, la `fechaCertificacion` y el `codigoValidacion` del certificado que expide la ARL (válido por un mes). Responde en segundos. Sirve para verificar la cobertura de un trabajador o contratista antes de iniciar un contrato o de dejarlo entrar a una obra. Es la sección `riesgosLaborales` de `colombia_afiliaciones_seguridad_social_ruaf` en versión puntual para una ARL: aquella exige la fecha de expedición y cuesta 2 créditos con unos 10 segundos de espera; esta responde \"¿está afiliado a ARL SURA?\" por 1. REST: https://placapi.com/docs/arl-sura Cuesta 1 crédito por consulta con datos.",
        "path": "/arl-sura",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Por defecto `CC`. Es el universo de personas del portal de ARL SURA: PEP = Permiso Especial de Permanencia, PPT = Permiso por Protección Temporal.",
                    "enum": [
                        "CC",
                        "CE",
                        "TI",
                        "RC",
                        "PA",
                        "CD",
                        "SC",
                        "PEP",
                        "PPT"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento: de 3 a 16 caracteres, letras mayúsculas o dígitos (el pasaporte lleva letras; el rango es el que valida el portal). Alias aceptados: `doc`, `documento`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_fecha_creacion_linea_movil",
        "title": "Colombia: Fecha de creación probable de una línea móvil",
        "description": "PlacApi: Fecha de creación probable de una línea móvil en Colombia. La fecha probable de creación de una línea móvil colombiana, por número de 9 a 11 dígitos, sin documento ni titular. Responde en segundos con dos campos: el número y `fechaCreacionProbable`. Es una fecha PROBABLE y una cota inferior: la línea existía en esa fecha o antes, y puede ser bastante más antigua. Por eso sirve para acreditar una antigüedad mínima —una fecha de hace años prueba que la línea existe al menos desde entonces—, pero una fecha reciente no prueba que la línea sea nueva. No todas las líneas tienen fecha: entonces `fechaCreacionProbable` llega en `null` y la consulta cobra igual —es una respuesta válida—. No devuelve el titular ni otros datos de la persona. REST: https://placapi.com/docs/telefono Cuesta 1 crédito por consulta con datos.",
        "path": "/telefono",
        "inputSchema": {
            "type": "object",
            "required": [
                "numero"
            ],
            "properties": {
                "numero": {
                    "type": "string",
                    "examples": [
                        "3001234567"
                    ],
                    "description": "Número de línea móvil colombiana, de 9 a 11 dígitos, sin espacios ni signos. Alias aceptado: `celular`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "numero": "3001234567"
                }
            ]
        }
    },
    {
        "name": "colombia_registro_talento_humano_salud_rethus",
        "title": "Colombia: Registro de talento humano en salud (RETHUS)",
        "description": "PlacApi: Registro de talento humano en salud (RETHUS) (Colombia). La inscripción de una persona en el Registro Único Nacional del Talento Humano en Salud (RETHUS) de MinSalud, por documento, sin fecha de expedición. Responde la pregunta puntual \"¿está inscrito como profesional de la salud?\" con los datos de la persona, su estado de identificación, las PROFESIONES registradas (título, acto administrativo, entidad reportadora) y las prestaciones de servicios de salud declaradas (lugar, modalidad, fechas). Responde en segundos y es el complemento del registro del profesional frente a la afiliación al sistema de `colombia_afiliacion_eps_adres`: una dice dónde está asegurada la persona, la otra si ejerce una profesión de la salud registrada. REST: https://placapi.com/docs/rethus Cuesta 1 crédito por consulta con datos.",
        "path": "/rethus",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Por defecto `CC`. Es el universo del registro: CE = Cédula de Extranjería, PT = Permiso por Protección Temporal (acepta `PPT` como alias), TI = Tarjeta de Identidad. No hay pasaporte ni registro civil en este registro.",
                    "enum": [
                        "CC",
                        "CE",
                        "PT",
                        "TI"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento: de 1 a 12 caracteres, letras mayúsculas o dígitos (es el máximo que acepta el registro). Alias aceptados: `doc`, `documento`."
                },
                "primerNombre": {
                    "type": "string",
                    "examples": [
                        "MARIA"
                    ],
                    "description": "Opcional. Primer nombre, tal como aparece en el documento. El registro no lo exige hoy y se reenvía tal cual; sirve de blinda por si el registro empieza a pedirlo. Máximo 12 caracteres. Alias: `nombre`."
                },
                "primerApellido": {
                    "type": "string",
                    "examples": [
                        "GOMEZ"
                    ],
                    "description": "Opcional. Primer apellido, tal como aparece en el documento. Máximo 12 caracteres. Alias: `apellido`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_situacion_militar_libreta",
        "title": "Colombia: Situación militar (libreta militar)",
        "description": "PlacApi: Situación militar (libreta militar) en Colombia. La situación militar de una persona por cédula o tarjeta de identidad, según el registro del Comando de Reclutamiento y Control Reservas del Ejército Nacional: si está inscrita, si su situación está definida y el nombre del titular. No hace falta el número de la libreta militar. La respuesta trae `inscrito`, el estado de la tarjeta militar (`estado`, tal cual lo escribe el certificado: «INSCRIPCIÓN», «CITADO - 2DO EXAMEN», una situación definida…), `definida` (true cuando el registro reporta la situación como definida, es decir, tarjeta expedida; false si sigue en trámite; null si el estado no se reconoce o no es concluyente, p. ej. «EXENTO»), el nombre del titular y la fecha del certificado. Responde en ~1 s. REST: https://placapi.com/docs/situacion-militar Cuesta 1 crédito por consulta con datos.",
        "path": "/situacion-militar",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Por defecto `CC`. El registro solo maneja cédula y tarjeta de identidad; con otro valor responde 400 `bad_request` sin cobrar.",
                    "enum": [
                        "CC",
                        "TI"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento, de 1 a 11 dígitos (se aceptan puntos y espacios). Alias aceptados: `doc`, `documento`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_tarjeta_profesional_contador",
        "title": "Colombia: Tarjeta profesional de contador público",
        "description": "PlacApi: Tarjeta profesional de contador público en Colombia. Si una persona está inscrita como contador público ante la Junta Central de Contadores (JCC), por documento: número de tarjeta profesional, nombre y estado de la inscripción (`estado`, p. ej. «ACTIVO»; `vigente` es el estado INFORMATIVO de la inscripción, true/false cuando el estado lo dice, null si no se reconoce, y no equivale al certificado de vigencia). Responde en ~1 s. El estado es el que publica el registro de forma informativa: la habilitación formal se acredita con el certificado de vigencia, que no se expide aquí. Un documento sin inscripción responde 200 con `inscrito: false` y COBRA. Sirve para verificar a un revisor fiscal, a un contador externo o al firmante de unos estados financieros. Solo `CC`, `CE` y `PPT`. REST: https://placapi.com/docs/tarjeta-profesional-contador Cuesta 1 crédito por consulta con datos.",
        "path": "/tarjeta-profesional-contador",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Por defecto `CC`. Es el universo del registro; con otro valor responde 400 `bad_request` sin cobrar.",
                    "enum": [
                        "CC",
                        "CE",
                        "PPT"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento, de 1 a 12 dígitos (se aceptan puntos y espacios). Alias aceptados: `doc`, `documento`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_tarjeta_profesional_abogado",
        "title": "Colombia: Tarjeta profesional de abogado",
        "description": "PlacApi: Tarjeta profesional de abogado en Colombia. Si una persona está inscrita como abogado en el Registro Nacional de Abogados (SIRNA) de la Rama Judicial, por documento: número de tarjeta profesional, fecha de inscripción, estado (`estado`, p. ej. «VIGENTE»; `vigente` true/false cuando el estado lo dice, null si no se reconoce o si el certificado trae observaciones) y el número y código de verificación del certificado de vigencia que se expide en la consulta (también en el negativo, que deja constancia de cuándo se verificó). Responde en ~7 s y se guarda 7 días en caché, también el negativo. Un documento sin inscripción responde 200 con `inscrito: false` y COBRA. Solo `CC`, `CE` y `PPT`, hasta 10 dígitos. REST: https://placapi.com/docs/tarjeta-profesional-abogado Cuesta 1 crédito por consulta con datos.",
        "path": "/tarjeta-profesional-abogado",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Por defecto `CC`. Con otro valor responde 400 `bad_request` sin cobrar.",
                    "enum": [
                        "CC",
                        "CE",
                        "PPT"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento, de 1 a 10 dígitos (es el tope del registro; se aceptan puntos y espacios). Alias aceptados: `doc`, `documento`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_matricula_profesional_ingeniero",
        "title": "Colombia: Matrícula profesional de ingeniero",
        "description": "PlacApi: Matrícula profesional de ingeniero en Colombia. Si una persona tiene matrícula profesional ante el Consejo Profesional Nacional de Ingeniería (COPNIA) —el registro general de ingeniería y sus profesiones auxiliares y afines—, por documento: número de matrícula, profesión, fecha de la resolución y estado (`estado`, p. ej. «VIGENTE»; `vigente` true/false cuando el estado lo dice, null si no se reconoce). Con varias matrículas, `profesionDetalle` las lista todas y el número, estado y fecha son de la primera. Responde en ~1 s. Un documento sin matrículas responde 200 con `inscrito: false` y COBRA. REST: https://placapi.com/docs/tarjeta-profesional-ingeniero Cuesta 1 crédito por consulta con datos.",
        "path": "/tarjeta-profesional-ingeniero",
        "inputSchema": {
            "type": "object",
            "required": [
                "docNumber"
            ],
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Por defecto `CC`. Con otro valor (p. ej. NIT) responde 400 `bad_request` sin cobrar.",
                    "enum": [
                        "CC",
                        "CE",
                        "PEP",
                        "PA",
                        "TI",
                        "PPT"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento: de 1 a 20 caracteres, letras o dígitos (pasaporte y permisos son alfanuméricos). Alias aceptados: `doc`, `documento`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_matricula_ingeniero_por_numero",
        "title": "Colombia: Matrícula profesional de ingeniero (por matrícula)",
        "description": "PlacApi: Matrícula profesional de ingeniero (por matrícula) en Colombia. Consulta una matrícula profesional de ingeniería por su NÚMERO de matrícula en el Consejo Profesional Nacional de Ingeniería (COPNIA): el mismo registro que usa `colombia_matricula_profesional_ingeniero`, que consulta por documento. Sirve cuando se tiene el número que trae una propuesta, un plano o una hoja de vida. Devuelve si la matrícula figura, su estado (`estado`, p. ej. «VIGENTE» o «SUSPENDIDA»; `vigente` true/false cuando el estado lo dice, null si no se reconoce), el nombre del titular, la profesión, el tipo de matrícula, la fecha de la resolución nacional y su número. No publica la cédula: el cliente no la aportó y no hace falta para verificar la matrícula. Una matrícula que no figura responde 200 con `inscrito: false` y COBRA. REST: https://placapi.com/docs/matricula-copnia Cuesta 1 crédito por consulta con datos.",
        "path": "/copnia-matricula",
        "inputSchema": {
            "type": "object",
            "required": [
                "matricula"
            ],
            "properties": {
                "matricula": {
                    "type": "string",
                    "examples": [
                        "00000-00000"
                    ],
                    "description": "Número de matrícula COPNIA, de 3 a 30 caracteres: letras, números, espacio y guion. Se aceptan los formatos `00000-00000` y `TEST-00001`. Alias aceptados: `numeroMatricula`, `registro`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "matricula": "00000-00000"
                }
            ]
        }
    },
    {
        "name": "colombia_certificados_sena",
        "title": "Colombia: Certificados de formación (SENA)",
        "description": "PlacApi: Certificados de formación (SENA) en Colombia. Certificados de formación del SENA (Servicio Nacional de Aprendizaje) por documento o por el número de registro que aparece en el certificado. Devuelve, por cada certificado, el registro completo, título, tipo, programa, fecha de certificación y fecha de firma. Sirve para verificar la formación del SENA que declara un candidato antes de contratarlo. No publica el enlace de descarga: el enlace del certificado vence en 10 minutos. «No se encontraron certificados» responde 200 con `encontrado: false` y COBRA: es el hallazgo. REST: https://placapi.com/docs/certificados-sena Cuesta 1 crédito por consulta con datos.",
        "path": "/sena-certificados",
        "inputSchema": {
            "type": "object",
            "properties": {
                "tipoDocumento": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del `<select>` del SENA. Por defecto `CC`. Se ignora cuando se consulta por `registro`.",
                    "enum": [
                        "CC",
                        "CE",
                        "DNI",
                        "NCS",
                        "NIS",
                        "NIT",
                        "PAS",
                        "PEP",
                        "PEPT",
                        "PP",
                        "PPT",
                        "PR",
                        "PS",
                        "RC",
                        "RUI",
                        "SC2",
                        "SCP",
                        "TI"
                    ]
                },
                "documento": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento, de 1 a 20 caracteres (letras, números, espacio, punto o guion). Manda uno de `documento` o `registro`, no los dos. Alias: `documentNumber`, `docNumber`, `numeroDocumento`."
                },
                "registro": {
                    "type": "string",
                    "examples": [
                        "0000000000000CC0000000000N"
                    ],
                    "description": "Número de registro completo del certificado (3 a 50 caracteres), p. ej. el código que trae el PDF. Alias: `numeroRegistro`, `registration`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "tipoDocumento": "CC",
                    "documento": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_certificados_antecedentes_pdf",
        "title": "Colombia: Certificados de antecedentes en PDF",
        "description": "PlacApi: Certificados de antecedentes en PDF (Colombia). Las cinco verificaciones de antecedentes de una persona por cédula en una sola llamada, cada una con su PDF para ver o descargar: disciplinarios (Procuraduría), fiscales (Contraloría), judiciales (Policía Nacional) y las listas de sanciones de OFAC y de la ONU. Procuraduría y Contraloría entregan el certificado original que expide la entidad (`pdf.tipo: \"oficial\"`), con su número o código de verificación. La Policía, OFAC y la ONU no expiden documento: para ellas el PDF es una constancia de consulta que emite PlacApi (`pdf.tipo: \"constancia\"`) y dice que no reemplaza un certificado de la entidad. REST: https://placapi.com/docs/certificado-antecedentes Cuesta 8 créditos por consulta con datos.",
        "path": "/certificado-antecedentes",
        "inputSchema": {
            "type": "object",
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Obligatorio si pides alguna de `disciplinario`, `fiscal` o `judicial` (lo son por defecto).",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. Alias aceptado: `doc`."
                },
                "nombre": {
                    "type": "string",
                    "examples": [
                        "JUAN PEREZ GOMEZ"
                    ],
                    "description": "Nombre completo para OFAC y ONU, en alfabeto latino. OPCIONAL si mandas el documento: sin él se toma el del registro. Obligatorio si solo pides `ofac` u `onu`."
                },
                "consultas": {
                    "type": "array",
                    "examples": [
                        [
                            "disciplinario",
                            "fiscal",
                            "judicial",
                            "ofac",
                            "onu"
                        ]
                    ],
                    "description": "Qué consultar: cualquier combinación de `disciplinario`, `fiscal`, `judicial`, `ofac`, `onu` (arreglo en JSON o separadas por coma en GET). Por defecto, las cinco. Solo se reservan los créditos de las pedidas.",
                    "items": {
                        "type": "string",
                        "enum": [
                            "disciplinario",
                            "fiscal",
                            "judicial",
                            "ofac",
                            "onu"
                        ]
                    }
                },
                "primerNombre": {
                    "type": "string",
                    "examples": [
                        "JUAN"
                    ],
                    "description": "Primer nombre del titular. OPCIONAL: solo agiliza la consulta disciplinaria. No cambia el resultado."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_certificado_tecnomecanica_pdf",
        "title": "Colombia: Certificado de tecnomecánica en PDF",
        "description": "PlacApi: Certificado de tecnomecánica en PDF (Colombia). El certificado de la revisión técnico-mecánica y de emisiones contaminantes en PDF, el original que expide el CDA (Centro de Diagnóstico Automotor) y queda en el RUNT, con la placa y el documento del propietario. Es el documento de la última revisión del vehículo: llega con sus datos en `tecnoMecanica` (los mismos campos que en Consulta vehicular) y el archivo en `pdf`, de dos formas a la vez: `pdf.base64` dentro del JSON y `pdf.url`, un enlace de 72 horas. Los dos son los mismos bytes que entregó el registro, sin regenerar ni recomprimir; `pdf.sha256` permite comprobarlo. 2 créditos, y solo si llega el PDF. REST: https://placapi.com/docs/certificado-tecnomecanica Cuesta 2 créditos por consulta con datos.",
        "path": "/certificado-tecnomecanica",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa",
                "docType",
                "docNumber"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa del vehículo. 5 a 7 caracteres alfanuméricos: cubre AAA000, AAA00A y los formatos menos comunes (AAA00, AAAA00). Los guiones y espacios se ignoran."
                },
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento del propietario (CC, CE, NIT, PA, TI, CD, PPT, RC). Se aceptan alias comunes: PAS y PASAPORTE se normalizan a PA, y P.P.T. y P.P. —como lo abrevia la tarjeta de propiedad— se normalizan a PPT.",
                    "enum": [
                        "CC",
                        "CE",
                        "NIT",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "RC"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del propietario. Alias aceptado: `doc`. Un NIT va con sus 9 dígitos, sin el dígito de verificación (`900123456`, no `9001234567`). Si el vehículo tiene traspaso a persona indeterminada, manda `docNumber` 1111111111."
                }
            },
            "examples": [
                {
                    "placa": "ABC123",
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_deudores_morosos_bogota",
        "title": "Colombia: Deudores morosos de Bogotá (distrital)",
        "description": "PlacApi: Deudores morosos de Bogotá (distrital) en Colombia. ¿Figura una persona o empresa como deudor moroso del Distrito Capital (Bogotá)? Consulta por CC o NIT contra el boletín distrital. Devuelve `encontrado`, `cantidad` de obligaciones y el detalle público cuando hay reporte. Es el boletín distrital, no el BDME nacional de la Contaduría: `encontrado:false` significa «no figura como deudor moroso del Distrito», no «no debe al Estado». Reportado = hallazgo (cobra); no reportado = ok y también cobra. REST: https://placapi.com/docs/deudores-morosos-bogota Cuesta 1 crédito por consulta con datos.",
        "path": "/deudores-morosos",
        "inputSchema": {
            "type": "object",
            "required": [
                "tipoDocumento",
                "documento"
            ],
            "properties": {
                "tipoDocumento": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "`CC` o `NIT`. Alias: `tipo`, `tipoDoc`."
                },
                "documento": {
                    "type": "string",
                    "examples": [
                        "0000000000"
                    ],
                    "description": "Cédula (6-10 dígitos) o NIT (9-10 dígitos, sin dígito de verificación). Alias: `numero`, `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "tipoDocumento": "CC",
                    "documento": "0000000000"
                }
            ]
        }
    },
    {
        "name": "colombia_verificacion_sarlaft_listas_pep_antecedentes",
        "title": "Colombia: Verificación SARLAFT",
        "description": "PlacApi: Verificación SARLAFT en Colombia. Debida diligencia de una contraparte, persona o empresa, en una sola llamada: listas de sanciones y buscados (ONU, Unión Europea, OFAC, Reino Unido, FBI, DEA y Europol), registro nacional de Personas Expuestas Políticamente (PEP) y antecedentes disciplinarios, fiscales y judiciales. Devuelve un `resultado` (`sin_hallazgos`, `revisar`, `alerta` o `incompleto`), los `hallazgos` con su motivo y una constancia en PDF con la fecha de cada lista, para el soporte que exige el SARLAFT o el SAGRILAFT. Cada coincidencia dice si viene de una lista vinculante para Colombia y si se confirmó por documento (`identidad`), que es lo que separa a un sancionado de un homónimo. REST: https://placapi.com/docs/sarlaft Cuesta 7 créditos por consulta con datos.",
        "path": "/sarlaft",
        "inputSchema": {
            "type": "object",
            "properties": {
                "docType": {
                    "type": "string",
                    "examples": [
                        "CC"
                    ],
                    "description": "Tipo de documento. Obligatorio salvo que envíes solo `nombre`.",
                    "enum": [
                        "CC",
                        "NIT",
                        "CE",
                        "PA",
                        "TI",
                        "CD",
                        "PPT",
                        "PEP"
                    ]
                },
                "docNumber": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento. El NIT va con o sin dígito de verificación. Alias aceptado: `doc`."
                },
                "nombre": {
                    "type": "string",
                    "examples": [
                        "JUAN PEREZ GOMEZ"
                    ],
                    "description": "Nombre completo o razón social. OPCIONAL con documento: se busca con el nombre del registro y, si lo envías, también con este. Va en alfabeto latino, como en el documento. Sin documento es obligatorio, y solo se consultan `listas` y `pep`."
                },
                "consultas": {
                    "type": "array",
                    "examples": [
                        [
                            "listas",
                            "pep",
                            "disciplinario",
                            "fiscal",
                            "judicial"
                        ]
                    ],
                    "description": "Qué consultar: cualquier combinación de `listas`, `pep`, `disciplinario`, `fiscal`, `judicial` (arreglo en JSON o separadas por coma en GET). Por defecto, todas las que admite lo enviado. Solo se reservan los créditos de las pedidas.",
                    "items": {
                        "type": "string",
                        "enum": [
                            "listas",
                            "pep",
                            "disciplinario",
                            "fiscal",
                            "judicial"
                        ]
                    }
                },
                "primerNombre": {
                    "type": "string",
                    "examples": [
                        "JUAN"
                    ],
                    "description": "Primer nombre del titular. OPCIONAL: solo agiliza la consulta disciplinaria. No cambia el resultado."
                }
            },
            "examples": [
                {
                    "docType": "CC",
                    "docNumber": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_contratos_estatales_secop",
        "title": "Colombia: Contratación estatal (SECOP II)",
        "description": "PlacApi: Contratación estatal (SECOP II) en Colombia. Contratos de una persona o una empresa con el Estado colombiano, del SECOP II (Sistema Electrónico de Contratación Pública) de Colombia Compra Eficiente. Se busca por `documento` (NIT o cédula, solo dígitos) o por `nombre` del proveedor; el documento manda si llegan los dos. Devuelve un resumen agregado sobre el histórico completo —total de contratos, valor contratado, valor pagado, entidades distintas y conteo por estado— y una página de hasta 50 contratos, del más reciente al más antiguo, con entidad, objeto, modalidad, valores, fechas y enlace al proceso. Es la respuesta a \"¿este proveedor ya le ha contratado al Estado, a quién y por cuánto?\", el dato que se pide en la debida diligencia de un proveedor (KYB). REST: https://placapi.com/docs/contratacion-estatal Cuesta 1 crédito por consulta con datos.",
        "path": "/secop",
        "inputSchema": {
            "type": "object",
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "900123456"
                    ],
                    "description": "NIT o cédula del proveedor, solo dígitos y sin el dígito de verificación. Se requiere `documento` o `nombre`; si llegan los dos manda este, que identifica sin ambigüedad. Alias aceptados: `doc` y `nit`."
                },
                "nombre": {
                    "type": "string",
                    "examples": [
                        "ECOPETROL"
                    ],
                    "description": "Nombre o razón social del proveedor, o parte de ella (búsqueda parcial, sin distinguir mayúsculas). Útil cuando no se tiene el NIT. Mínimo 3 caracteres."
                },
                "estado": {
                    "type": "string",
                    "examples": [
                        "En ejecución"
                    ],
                    "description": "Filtra por el estado del contrato, el mismo texto que llega en `contratos[].estado`: `En ejecución`, `Terminado`, `Cerrado`, `Cancelado`, `Modificado`. No distingue mayúsculas de minúsculas (`terminado` y `Terminado` traen lo mismo); las tildes sí cuentan."
                },
                "offset": {
                    "type": "number",
                    "examples": [
                        0
                    ],
                    "description": "Paginación en filas, no en número de página (0, 50, 100…). Cada página trae hasta 50 contratos; `paginacion.hayMas` dice si vale la pena pedir la siguiente."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "900123456"
                }
            ]
        }
    },
    {
        "name": "colombia_procesos_judiciales",
        "title": "Colombia: Procesos judiciales",
        "description": "PlacApi: Procesos judiciales de la Rama Judicial de Colombia, de su Consulta de Procesos Nacional Unificada. Se busca por `radicado` (23 dígitos) o por `nombre` de una de las partes, indicando si es persona natural o jurídica. Devuelve despacho, departamento, fechas y las partes procesales ya separadas por rol (la fuente las entrega en un solo texto plano). Consultando por radicado agrega además el detalle (ponente, tipo y clase de proceso, ubicación del expediente) y las últimas actuaciones con su anotación, que es lo que responde \"en qué va el proceso\" y no solo \"existe\". `status` es siempre `info` cuando hay procesos, nunca `danger`: la lista incluye tutelas, casos cerrados y procesos donde la persona es la DEMANDANTE. REST: https://placapi.com/docs/procesos-judiciales Cuesta 1 crédito por consulta con datos.",
        "path": "/rama-judicial",
        "inputSchema": {
            "type": "object",
            "properties": {
                "radicado": {
                    "type": "string",
                    "examples": [
                        "11001310300320210012300"
                    ],
                    "description": "Número de radicado, exactamente 23 dígitos (CCCJJJSSAAAA00000000D: ciudad, juzgado, especialidad, año, consecutivo y dígito de verificación). Los guiones y espacios se ignoran. Se requiere `radicado` o `nombre`. Alias aceptado: `numero`."
                },
                "nombre": {
                    "type": "string",
                    "examples": [
                        "CONSTRUCTORA LAS GALIAS S. A."
                    ],
                    "description": "Nombre o razón social de una de las partes. Mínimo 3 caracteres. Si la búsqueda arroja más de mil procesos la fuente la rechaza con 400 `consulta_invalida`: hay que acotarla. Alias aceptado: `razonSocial`."
                },
                "tipoPersona": {
                    "type": "string",
                    "examples": [
                        "jur"
                    ],
                    "description": "Solo aplica con `nombre`: `nat` (natural) o `jur` (jurídica). Por defecto `nat`. La fuente NO busca en las dos a la vez — pedir una empresa como `nat` devuelve vacío en silencio, que se lee como \"no tiene procesos\".",
                    "enum": [
                        "nat",
                        "jur"
                    ]
                },
                "soloActivos": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "`true` deja solo los procesos activos. Por defecto vienen todos, incluidos los terminados: un proceso cerrado hace dos años sigue siendo información para quien verifica."
                },
                "pagina": {
                    "type": "number",
                    "examples": [
                        1
                    ],
                    "description": "Página de resultados, empezando en 1. La fuente devuelve 20 procesos por página; `paginacion.cantidadPaginas` dice cuántas hay."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "radicado": "11001310300320210012300"
                }
            ]
        }
    },
    {
        "name": "colombia_procesos_judiciales_por_juzgado",
        "title": "Colombia: Procesos judiciales por juzgado/ponente",
        "description": "PlacApi: Procesos judiciales por juzgado/ponente en Colombia. Procesos judiciales de la Rama Judicial de Colombia filtrados por ponente (juez o magistrado) y clase de proceso, con código de despacho opcional para acotar: la vista de un despacho, no la de una persona. Complementa a `colombia_procesos_judiciales`, que busca por radicado o por nombre de una parte, y sale de la misma Consulta de Procesos Nacional Unificada. Devuelve los procesos con despacho, departamento, fechas y las partes separadas por rol, 20 por página. Cero procesos es una respuesta válida (ese ponente y esa clase no tienen procesos publicados) y COBRA. Caché de 6 horas; un hit no cobra. REST: https://placapi.com/docs/procesos-por-juzgado Cuesta 1 crédito por consulta con datos.",
        "path": "/rama-juzgado",
        "inputSchema": {
            "type": "object",
            "required": [
                "ponente",
                "claseProceso"
            ],
            "properties": {
                "ponente": {
                    "type": "string",
                    "examples": [
                        "PONENTE DE PRUEBA"
                    ],
                    "description": "Nombre del ponente/juez, mínimo 3 caracteres. Alias: `juez`, `juzgado`."
                },
                "claseProceso": {
                    "type": "string",
                    "examples": [
                        "CLASE DE PRUEBA"
                    ],
                    "description": "Clase de proceso, mínimo 3 caracteres. Alias: `clase`."
                },
                "codificacionDespacho": {
                    "type": "string",
                    "examples": [
                        "000000000000"
                    ],
                    "description": "Código de despacho o parte del código (solo dígitos, hasta 20). Alias: `despacho`, `codigoDespacho`."
                },
                "pagina": {
                    "type": "number",
                    "examples": [
                        1
                    ],
                    "description": "Página de resultados, empezando en 1. La fuente devuelve 20 por página."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "ponente": "PONENTE DE PRUEBA",
                    "claseProceso": "CLASE DE PRUEBA"
                }
            ]
        }
    },
    {
        "name": "colombia_declaracion_bienes_rentas_sigep",
        "title": "Colombia: Declaraciones de bienes y rentas",
        "description": "PlacApi: Declaraciones de bienes y rentas y conflicto de interés (Ley 2013 de 2019) de servidores públicos y contratistas del Estado, publicadas por el Departamento Administrativo de la Función Pública (lo que se busca como \"SIGEP bienes y rentas\"). Se busca por `documento` o por `nombre`. Devuelve cada declaración con la entidad, el cargo, el motivo (ingreso, periódico o retiro), el número, la fecha de publicación y su estado, más un resumen con las entidades donde ha declarado. Responde \"¿esta persona de verdad trabaja o contrata con el Estado, dónde y desde cuándo?\", un insumo para revisar PEP y contratistas en una debida diligencia; no determina si alguien es PEP. REST: https://placapi.com/docs/bienes-y-rentas Cuesta 1 crédito por consulta con datos.",
        "path": "/sigep",
        "inputSchema": {
            "type": "object",
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "1020304050"
                    ],
                    "description": "Número de documento del declarante. Se requiere `documento` o `nombre`. Alias aceptados: `doc` y `cedula`."
                },
                "nombre": {
                    "type": "string",
                    "examples": [
                        "MARIA FERNANDA GOMEZ"
                    ],
                    "description": "Nombre del declarante, o parte de él (búsqueda parcial). Mínimo 3 caracteres."
                },
                "tipoPersona": {
                    "type": "string",
                    "examples": [
                        "nat"
                    ],
                    "description": "`nat` (natural, por defecto) o `jur` (jurídica). La fuente consulta las dos por separado y NO busca en ambas a la vez.",
                    "enum": [
                        "nat",
                        "jur"
                    ]
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "1020304050"
                }
            ]
        }
    },
    {
        "name": "colombia_registro_mercantil_rues",
        "title": "Colombia: Registro mercantil",
        "description": "PlacApi: Registro mercantil en Colombia. Empresas y comerciantes inscritos en las Cámaras de Comercio (Confecámaras): el registro mercantil que el público consulta como RUES (Registro Único Empresarial y Social). Es el primer paso de la verificación de una empresa (KYB): con el NIT y el documento del representante legal se encadenan estados financieros, SECOP, procesos judiciales y antecedentes. Se busca por `documento` (NIT o cédula, vía exacta y recomendada) o por `nombre`. Devuelve razón social, matrícula, cámara, estado de la matrícula, tipo de sociedad, organización jurídica, códigos CIIU principal y secundario, fechas de matrícula, renovación, vigencia y cancelación, el último año renovado, si está inscrita como proponente y el representante legal con su documento. REST: https://placapi.com/docs/registro-mercantil Cuesta 1 crédito por consulta con datos.",
        "path": "/rues",
        "inputSchema": {
            "type": "object",
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "899999068"
                    ],
                    "description": "NIT o cédula del inscrito. Se acepta con puntos y con el dígito de verificación (`900123456-7`): se normaliza y el dígito se descarta, porque el registro lo guarda en una columna aparte y buscarlo pegado no encuentra nada. Alias aceptados: `doc`, `nit`."
                },
                "nombre": {
                    "type": "string",
                    "examples": [
                        "ECOPETROL"
                    ],
                    "description": "Razón social o cualquier parte de ella: es búsqueda de texto completo, no por prefijo. Mínimo 3 caracteres. Alias aceptado: `razonSocial`."
                },
                "termino": {
                    "type": "string",
                    "examples": [
                        "ECOPETROL"
                    ],
                    "description": "Campo único que acepta NIT o razón social; se enruta según su contenido (solo dígitos = documento). Existe para migrar desde proveedores que usan un solo campo de búsqueda."
                },
                "offset": {
                    "type": "number",
                    "examples": [
                        0
                    ],
                    "description": "Paginación en filas (0, 50, 100…). Cada página trae hasta 50 registros."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "899999068"
                }
            ]
        }
    },
    {
        "name": "colombia_registros_sanitarios_invima",
        "title": "Colombia: Registros sanitarios (INVIMA)",
        "description": "PlacApi: Registros sanitarios (INVIMA) en Colombia. Registros sanitarios del INVIMA (Instituto Nacional de Vigilancia de Medicamentos y Alimentos) —medicamentos, alimentos y bebidas, cosméticos, productos de aseo y dispositivos médicos— por número de registro (incluidas notificaciones NSO y permisos), por expediente o por texto libre (producto o titular). Devuelve producto, titular, estado del registro («Vigente», «Vencido», «En tramite renov»…), fechas de expedición y vencimiento, categoría, grupo y, en dispositivos, marca y clase de riesgo. Páginas de 20 con `offset`. REST: https://placapi.com/docs/registro-sanitario Cuesta 1 crédito por consulta con datos.",
        "path": "/invima",
        "inputSchema": {
            "type": "object",
            "properties": {
                "registro": {
                    "type": "string",
                    "examples": [
                        "INVIMA 2099M-0000001-R1"
                    ],
                    "description": "Número de registro sanitario, notificación o permiso, con o sin el prefijo «INVIMA». Alias: `registroSanitario`. Manda sobre `expediente` y `texto`."
                },
                "expediente": {
                    "type": "string",
                    "examples": [
                        "20000001"
                    ],
                    "description": "Número de expediente, solo dígitos. Manda sobre `texto`."
                },
                "texto": {
                    "type": "string",
                    "examples": [
                        "acetaminofen"
                    ],
                    "description": "Texto libre, mínimo 3 caracteres: nombre del producto o del titular. Alias: `q`, `producto`, `titular`."
                },
                "categoria": {
                    "type": "string",
                    "examples": [
                        "medicamentos"
                    ],
                    "description": "Opcional: limita la búsqueda a un grupo de productos. Sin ella se busca en todos.",
                    "enum": [
                        "medicamentos",
                        "alimentos-cosmeticos-aseo",
                        "dispositivos"
                    ]
                },
                "offset": {
                    "type": "integer",
                    "examples": [
                        0
                    ],
                    "description": "Paginación de 20 en 20 (hasta 500)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "registro": "INVIMA 2099M-0000001-R1"
                }
            ]
        }
    },
    {
        "name": "colombia_estados_financieros_supersociedades",
        "title": "Colombia: Estados financieros por NIT",
        "description": "PlacApi: Estados financieros por NIT en Colombia. Los estados financieros que una sociedad reportó a la Superintendencia de Sociedades (Supersociedades), por NIT (con o sin dígito de verificación): en sus 5 cortes más recientes, un `resumen` con activos, pasivos, patrimonio, ingresos de actividades ordinarias y ganancia (pérdida) del periodo, y el detalle de cada concepto del estado de situación financiera y del estado de resultados. Las cifras están en MILES de pesos (`unidad: \"miles\"`). Puede haber cortes intermedios (30-jun) además de los anuales; con `anio` se filtran, y si la sociedad reporta pero no ese año responde `reporta: true`, `cortes: []` y `sinInformeEnElAnio: true`. REST: https://placapi.com/docs/estados-financieros Cuesta 1 crédito por consulta con datos.",
        "path": "/estados-financieros",
        "inputSchema": {
            "type": "object",
            "required": [
                "nit"
            ],
            "properties": {
                "nit": {
                    "type": "string",
                    "examples": [
                        "900123456"
                    ],
                    "description": "Alias: `documento`, `nitEmpresa`."
                },
                "anio": {
                    "type": "integer",
                    "examples": [
                        2025
                    ],
                    "description": "Opcional: solo los cortes de ese año (anual e intermedios)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "nit": "900123456"
                }
            ]
        }
    },
    {
        "name": "peru_identidad_dni",
        "title": "Identidad Perú (DNI/CE)",
        "description": "PlacApi: Identidad Perú (DNI/CE). Nombres y apellidos de una persona peruana a partir del DNI o del carné de extranjería (CE), contra el registro de personas del Portal Único del Conductor del MTC (Ministerio de Transportes y Comunicaciones). El DNI se valida localmente —8 dígitos exactos— y el CE de 9 a 12; un documento imposible responde 400 sin cobrar. El registro del MTC no tiene a todos los peruanos: un documento que no figura responde 404 `no_encontrado` y reembolsa. Si la fuente no responde, el endpoint devuelve 502 `source_error` sin cobrar y no se sustituye por un padrón alternativo. El registro solo publica nombres y apellidos: fecha de nacimiento, sexo e `isAlive` llegan en `null` y viajan en `cobertura.noPublicados`. REST: https://placapi.com/docs/identidad-pe Cuesta 1 crédito por consulta con datos.",
        "path": "/identidad-pe",
        "inputSchema": {
            "type": "object",
            "required": [
                "documento"
            ],
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "00000000"
                    ],
                    "description": "DNI peruano de 8 dígitos o CE de 9 a 12, sin puntos ni espacios. Un largo distinto para el tipo elegido responde 400 sin cobrar. Alias aceptados: `dni`, `doc`."
                },
                "tipoDocumento": {
                    "type": "string",
                    "examples": [
                        "DNI"
                    ],
                    "description": "`DNI` (default) o `CE` (carné de extranjería). Cualquier otro tipo responde 400 sin cobrar. Alias aceptados: `tipo`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "00000000",
                    "tipoDocumento": "DNI"
                }
            ]
        }
    },
    {
        "name": "peru_empresa_sunarp",
        "title": "Empresa Perú (SUNARP)",
        "description": "PlacApi: Empresa Perú (SUNARP). Busca personas jurídicas inscritas en el índice nacional de SUNARP por razón social o por siglas. Devuelve, por cada coincidencia, el número de partida, la razón social, las siglas y la oficina registral. La búsqueda exige al menos 3 caracteres en el campo que se use; un término imposible responde 400 sin cobrar. Es el índice/directorio, no la ficha registral: no entrega RUC, representantes, capital ni domicilio —eso exige consultar la partida en el SPRL—. Un criterio sin coincidencias es una respuesta válida (el directorio no la tiene) y cobra. REST: https://placapi.com/docs/empresa-peru Cuesta 1 crédito por consulta con datos.",
        "path": "/empresa-pe",
        "inputSchema": {
            "type": "object",
            "properties": {
                "razonSocial": {
                    "type": "string",
                    "examples": [
                        "BANCO INTERNACIONAL DEL PERU"
                    ],
                    "description": "Razón o denominación social, mínimo 3 caracteres. Se compara en mayúsculas. Alias aceptados: `razon`, `nombre`, `empresa`."
                },
                "siglas": {
                    "type": "string",
                    "examples": [
                        "INTERBANK"
                    ],
                    "description": "Siglas de la empresa, mínimo 3 caracteres (ej. `INTERBANK`). Alias aceptado: `sigla`. Se puede mandar sola o junto con la razón social."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "razonSocial": "BANCO INTERNACIONAL DEL PERU"
                }
            ]
        }
    },
    {
        "name": "peru_empresa_ruc_sunat",
        "title": "Empresa Perú por RUC (SUNAT)",
        "description": "PlacApi: Empresa Perú por RUC (SUNAT). Empresa peruana por RUC según el padrón oficial de contribuyentes de SUNAT: razón social, estado del contribuyente (`ACTIVO`, `BAJA DE OFICIO`…), condición de domicilio (`HABIDO`, `NO HABIDO`…), ubigeo y los componentes de la dirección fiscal tal como los publica el padrón. Cubre las personas jurídicas —RUC de 11 dígitos que empieza por 20—; un RUC con otro prefijo o largo responde 400 sin cobrar. Los datos se actualizan cada semana, así que un cambio de estado o de condición de los últimos días puede no estar reflejado. NO entrega representantes legales, capital ni fecha de constitución, y `cobertura` lo declara. Un RUC que no está en el padrón responde `no_encontrado` y reembolsa. REST: https://placapi.com/docs/ruc-peru Cuesta 1 crédito por consulta con datos.",
        "path": "/company-pe",
        "inputSchema": {
            "type": "object",
            "required": [
                "ruc"
            ],
            "properties": {
                "ruc": {
                    "type": "string",
                    "examples": [
                        "20605980008"
                    ],
                    "description": "RUC de empresa: 11 dígitos que empiezan por 20. Alias: `documentNumber`, `documento`, `numeroDocumento`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "ruc": "20605980008"
                }
            ]
        }
    },
    {
        "name": "peru_consulta_vehicular",
        "title": "Vehículo Perú",
        "description": "PlacApi: Vehículo Perú. Ficha técnica de un vehículo peruano por placa, desde el registro oficial de propiedad vehicular: marca, línea, año del modelo, color y VIN. Usa los 13 campos canónicos que comparte con la ficha de Chile; en Perú el registro publica 5 de ellos y el resto llega en `null`, listados en `cobertura.noPublicados`. Trae además `alertaRobo`: `true` si el registro muestra una alerta de robo, `false` si no la muestra y `null` si no se pudo saber. `status` es `danger` con alerta, `ok` sin ella e `info` si no se sabe. Basta la placa, sin documento del propietario. Una placa fuera del registro responde 404 `no_encontrado` y no cobra. No incluye datos del propietario. REST: https://placapi.com/docs/vehiculo-peru Cuesta 1 crédito por consulta con datos.",
        "path": "/vehiculo-pe",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa peruana. Se aceptan guiones (`ABC-123`)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "peru_revision_tecnica",
        "title": "Revisión técnica Perú",
        "description": "PlacApi: Revisión técnica Perú. Certificados de inspección técnica vehicular (CITV) de un vehículo peruano por placa, desde el registro del MTC (Ministerio de Transportes y Comunicaciones): el equivalente a la tecnomecánica. Devuelve si hay un certificado vigente y hasta cuándo, y los tres certificados más recientes (es lo que publica el registro) con número, vigencia, resultado, estado, centro de inspección, tipo de servicio y observaciones. `status` es `ok` con certificado vigente, `warn` si solo hay historial vencido e `info` sin certificados. Una placa sin certificados es una respuesta válida (`certificados` vacío, `vigente: false`) y cobra. REST: https://placapi.com/docs/revision-tecnica-peru Cuesta 1 crédito por consulta con datos.",
        "path": "/revision-tecnica-pe",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa peruana. Se aceptan guiones (`ABC-123`)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "peru_soat",
        "title": "SOAT Perú",
        "description": "PlacApi: SOAT Perú. SOAT (seguro obligatorio de accidentes de tránsito) de un vehículo peruano por placa, desde el registro central de las aseguradoras. Devuelve si hay una póliza vigente y hasta cuándo, la aseguradora que la emitió, y el histórico de pólizas (del más reciente al más viejo) con estado, vigencia (inicio y fin), número de póliza, código único, código SBS de la aseguradora, uso y clase del vehículo, marca, modelo, número de asientos y tipo de certificado. `status` es `ok` con póliza vigente, `warn` si solo hay historial vencido e `info` sin pólizas. Una placa sin SOAT registrado es una respuesta válida (`certificados` vacío, `vigente: false`) y cobra. No incluye datos del asegurado. REST: https://placapi.com/docs/soat-peru Cuesta 1 crédito por consulta con datos.",
        "path": "/soat-pe",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa peruana. Se aceptan guiones (`ABC-123`)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "peru_papeletas_transito",
        "title": "Papeletas Perú",
        "description": "PlacApi: Papeletas Perú. Papeletas de tránsito PENDIENTES de un vehículo peruano por placa, unidas de tres registros: el récord nacional de infracciones en carreteras de la SUTRAN (`origen: \"nacional\"`), las papeletas de Lima Metropolitana del SAT de Lima (`origen: \"lima\"`) y las de la Provincia Constitucional del Callao (`origen: \"callao\"`), que no reporta a los otros dos. Devuelve el total, las pendientes, el monto pendiente en soles y cada papeleta con número, fecha, código y descripción de la infracción, gravedad, monto, estado y entidad. `monto` es la deuda viva: en Lima, importe + costas − descuento; en el Callao, el importe insoluto. El registro nacional no publica montos, así que ahí llega `null` y `montoPendiente` suma solo las que lo traen. REST: https://placapi.com/docs/multas-peru Cuesta 1 crédito por consulta con datos.",
        "path": "/multas-pe",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC123"
                    ],
                    "description": "Placa peruana. Se aceptan guiones (`ABC-123`)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC123"
                }
            ]
        }
    },
    {
        "name": "peru_licencia_de_conducir",
        "title": "Licencia Perú",
        "description": "PlacApi: Licencia Perú. Récord del conductor peruano por DNI o carné de extranjería, desde el registro de licencias del MTC (Ministerio de Transportes y Comunicaciones): licencias de conducir (brevetes) con número, clase y categoría, estado (`VIGENTE` o compuestos como `CANCELADA/CONDUCTOR INHABILITADO`), fechas de expedición y revalidación y restricciones, más las sanciones (resolución, fechas de inicio y fin, y `estado` derivado de esas fechas). No devuelve nombre ni datos de la persona: solo lo que describe la licencia. `puntos` llega siempre `null`: el registro no los publica. `status` es `ok` con licencia vigente, `warn` con cualquier otro estado o sanción vigente e `info` sin licencia. REST: https://placapi.com/docs/licencia-peru Cuesta 1 crédito por consulta con datos.",
        "path": "/licencia-pe",
        "inputSchema": {
            "type": "object",
            "required": [
                "documento"
            ],
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "12345678"
                    ],
                    "description": "DNI (8 dígitos) o carné de extranjería del conductor. Alias aceptados: `dni`, `doc`."
                },
                "tipoDocumento": {
                    "type": "string",
                    "examples": [
                        "DNI"
                    ],
                    "description": "`DNI` (default, 8 dígitos) o `CE` (carné de extranjería, 9 a 12 dígitos).",
                    "enum": [
                        "DNI",
                        "CE"
                    ]
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "12345678"
                }
            ]
        }
    },
    {
        "name": "chile_contribuyente_rut",
        "title": "Contribuyente Chile (RUT)",
        "description": "PlacApi: Contribuyente Chile (RUT). Ficha tributaria de un contribuyente chileno por RUT, contra la Situación Tributaria de Terceros del registro tributario chileno, la vista que ese registro muestra de cualquier tercero. Devuelve nombre/razón social, inicio de actividades con fecha, giros económicos (código, descripción, afecto IVA), timbrajes y los indicadores principales (primera categoría, OFE, EMTP, ROFL, RSUB). El registro OCULTA el nombre de las personas naturales ante terceros: llega literalmente `\"\"` (las empresas traen razón social completa); `cobertura` lo declara. Un RUT que el registro no tiene responde `encontrado: false` con `status: info` y cobra: es el dato que se vino a verificar. REST: https://placapi.com/docs/contribuyente-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/contribuyente-cl",
        "inputSchema": {
            "type": "object",
            "required": [
                "documento"
            ],
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "11111111-1"
                    ],
                    "description": "Módulo 11 validado antes de reservar crédito; si no cuadra responde 400 sin cobrar. Alias aceptados: `rut`, `run`, `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "11111111-1"
                }
            ]
        }
    },
    {
        "name": "chile_registro_nacional_transporte",
        "title": "Registro Nacional de Transporte (Chile)",
        "description": "PlacApi: Registro Nacional de Transporte (Chile). ¿Está una placa chilena inscrita en el Registro Nacional de Transporte Público y Escolar del MTT? Consulta por placa. Cuando pertenece, devuelve el estado (Vigente / Cancelado Temporal / Cancelado Definitivo), la antigüedad y si cuenta con cinturones de seguridad. Es el dato que el registro vehicular común no da: si el vehículo está habilitado como transporte público o escolar. Una placa fuera del registro responde `enRegistro:false` (cobra: es el hallazgo). REST: https://placapi.com/docs/transporte-publico-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/rnt-cl",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "TSTT12"
                    ],
                    "description": "Placa chilena con o sin guion: `TSTT12`, `PD-9787`, `AB1234`, `1234AB`. Se normaliza y valida antes de reservar crédito. Alias: `ppu`, `plate`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "TSTT12"
                }
            ]
        }
    },
    {
        "name": "chile_consulta_vehicular",
        "title": "Consulta vehicular Chile",
        "description": "PlacApi: Consulta vehicular Chile. Ficha de un vehículo chileno por patente, con el mismo contrato de trece campos que Perú, desde dos registros del MTT (Ministerio de Transportes y Telecomunicaciones): la base central de las Plantas de Revisión Técnica (PRT) y el Registro Nacional de Servicios de Transporte Público y Escolar. Devuelve tipo, marca, línea, año, VIN y si el vehículo está o estuvo inscrito como transporte público o escolar (`servicioPublico`), más tres extras que Chile sí publica: el sello de emisiones, el número de motor y el de chasis. Los siete campos que los registros chilenos no publican llegan en `null` y quedan enumerados en `cobertura.noPublicados`, para distinguir \"este vehículo no tiene el dato\" de \"Chile no publica ese dato\". REST: https://placapi.com/docs/consulta-vehicular-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/vehiculo-cl",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "BBCB01"
                    ],
                    "description": "Patente chilena de 6 caracteres, en cualquiera de los tres formatos vigentes (`BBCB01`, `AA1234`, `BBB010`). Se aceptan guiones y puntos."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "BBCB01"
                }
            ]
        }
    },
    {
        "name": "chile_revision_tecnica",
        "title": "Revisión técnica Chile",
        "description": "PlacApi: Revisión técnica Chile. Revisión técnica de un vehículo chileno por patente, desde la base central del MTT (Ministerio de Transportes y Telecomunicaciones) que consolida todas las Plantas de Revisión Técnica (PRT) del país. Devuelve si hay una revisión vigente y hasta cuándo, la ficha del vehículo (tipo, marca, modelo, año, motor, chasis y tipo de sello) y el historial completo de revisiones con fecha, planta, número de certificado, vencimiento y estado. Cada revisión aprobada aparece dos veces —`tipo: \"mecanica\"` y `tipo: \"gases\"`—: son las dos pruebas del mismo certificado y una puede faltar. `vigenteHasta` se entrega también cuando ya venció, para responder desde cuándo. REST: https://placapi.com/docs/revision-tecnica-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/revision-tecnica-cl",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "BBCB01"
                    ],
                    "description": "Patente chilena de 6 caracteres, en cualquiera de los tres formatos vigentes (`BBCB01`, `AA1234`, `BBB010`). Se aceptan guiones y puntos."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "BBCB01"
                }
            ]
        }
    },
    {
        "name": "chile_soap",
        "title": "SOAP Chile",
        "description": "PlacApi: SOAP Chile. Valida el SOAP (seguro obligatorio) de un vehículo chileno contra el registro de las aseguradoras. Pide dos datos: la patente y los últimos cuatro dígitos de la póliza, porque el registro chileno los cruza y sin los dos no responde: no es una consulta por patente, es la verificación de un certificado que ya se tiene. Devuelve si el par existe en el registro (`encontrado`), si además sigue vigente (`vigente`), la aseguradora que lo emitió y el periodo de vigencia. Cuando el par existe entrega además el certificado completo: número de póliza, folio, prima, la ficha del vehículo asegurado (tipo, marca, línea, año y número de motor) y el dígito verificador de la patente, que es el que pide el detalle de multas chileno. REST: https://placapi.com/docs/soap-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/soap-cl",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa",
                "poliza"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "BBCB01"
                    ],
                    "description": "Patente chilena de 6 caracteres, en cualquiera de los tres formatos vigentes (`BBCB01`, `AA1234`, `BBB010`). Se aceptan guiones y puntos."
                },
                "poliza": {
                    "type": "string",
                    "examples": [
                        "1234"
                    ],
                    "description": "Últimos cuatro dígitos de la póliza SOAP. También se acepta el número completo; se toman los cuatro últimos."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "BBCB01",
                    "poliza": "1234"
                }
            ]
        }
    },
    {
        "name": "chile_multas",
        "title": "Multas Chile",
        "description": "PlacApi: Multas Chile. Multas de tránsito de un vehículo chileno por patente, unidas de tres registros: el detalle con importes de los Juzgados de Policía Local de todo el país (`origen: \"detalle\"`), el Registro de Multas de Tránsito No Pagadas del Servicio de Registro Civil e Identificación (`origen: \"nacional\"`) y las infracciones detectadas por las cámaras del Ministerio de Transportes en los últimos 60 días, que todavía no llegan al juzgado (`origen: \"camaras\"`). Devuelve el total, las pendientes, el monto pendiente en pesos y cada multa con juzgado, comuna, rol de la causa, fecha, monto, infracción y número de denuncia. El `monto` es multa + arancel, que es lo que se paga en ventanilla. REST: https://placapi.com/docs/multas-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/multas-cl",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "BBCB01"
                    ],
                    "description": "Patente chilena de 6 caracteres, en cualquiera de los tres formatos vigentes (`BBCB01`, `AA1234`, `BBB010`). Se aceptan guiones y puntos."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "BBCB01"
                }
            ]
        }
    },
    {
        "name": "chile_encargo_por_robo",
        "title": "Encargo por robo Chile",
        "description": "PlacApi: Encargo por robo Chile. Si un vehículo chileno tiene encargo por robo vigente, consultado en el registro oficial de encargos que alimentan Carabineros, la PDI, el Registro Civil y el Ministerio Público a partir de denuncias y órdenes judiciales, no en avisos de la comunidad. Se pregunta por una de tres llaves: `placa`, `vin` o `motor`. `estado` replica la regla del registro pieza por pieza: `encargo_vigente` si el VIN sigue sin aparecer, `encargo_parcial` si el vehículo apareció pero sus patentes o su motor no (no es un auto robado, pero sus placas siguen buscadas) y `sin_encargo` si no hay encargo o todo apareció. REST: https://placapi.com/docs/encargo-robo-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/encargo-robo-cl",
        "inputSchema": {
            "type": "object",
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "BBCB01"
                    ],
                    "description": "Patente chilena (`BBCB01`, `AA1234`, `BBB010`). Alias: `patente`. Mandar una sola llave: `placa`, `vin` o `motor`."
                },
                "vin": {
                    "type": "string",
                    "examples": [
                        "9BWZZZ377VT004251"
                    ],
                    "description": "VIN o número de chasis, de 5 a 17 letras o dígitos (se aceptan chasis cortos de vehículos antiguos). Alias: `chasis`."
                },
                "motor": {
                    "type": "string",
                    "examples": [
                        "CFW123456"
                    ],
                    "description": "Número de motor, de 4 a 25 letras o dígitos. Sirve para revisar un motor suelto antes de comprarlo."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "BBCB01"
                }
            ]
        }
    },
    {
        "name": "chile_recalls",
        "title": "Recalls Chile",
        "description": "PlacApi: Recalls Chile. Campañas de seguridad (recalls) de un vehículo en Chile, por `vin` o por `placa` (de la ficha sale el VIN). `campanas` trae las campañas que incluyen ese VIN en su lista de unidades afectadas: es la coincidencia firme (`coincidencia: \"vin_exacto\"`). Una campaña que publicó lista y no trae el VIN no aparece, aunque coincidan la marca y el modelo. `posibles` trae, aparte, las campañas que no publicaron lista (o todas, si no hay VIN con qué buscar en ella) y coinciden en marca y años (`marca_anio`) o además en modelo cuando se conoce (`marca_modelo_anio`): son para revisar, no un veredicto. REST: https://placapi.com/docs/recall-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/recall-cl",
        "inputSchema": {
            "type": "object",
            "properties": {
                "vin": {
                    "type": "string",
                    "examples": [
                        "8AFBR00CXRJ347621"
                    ],
                    "description": "VIN de 17 caracteres. Alias: `chasis`. Mandar una sola llave: `vin` o `placa`."
                },
                "placa": {
                    "type": "string",
                    "examples": [
                        "BBCB01"
                    ],
                    "description": "Patente chilena; el VIN sale de la ficha del vehículo. Alias: `patente`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "vin": "8AFBR00CXRJ347621"
                }
            ]
        }
    },
    {
        "name": "chile_tasacion_permiso_circulacion",
        "title": "Tasación y permiso de circulación Chile",
        "description": "PlacApi: Tasación y permiso de circulación Chile. Tasación fiscal del año, según la tabla oficial anual, y valor del permiso de circulación de un vehículo liviano chileno, con su ficha técnica: versión, tipo, puertas, cilindrada, potencia, combustible, transmisión y tracción. Tres formas de preguntar: `placa`; `codigoSii` + `anio`; o `marca` + `modelo` + `anio` (+ `version` opcional). La patente identifica el modelo pero no la versión exacta, así que cuando varias versiones calzan (`coincidencia: \"multiple\"`) la respuesta trae todos los `candidatos` y el `rango` de tasación y de permiso, y deja `tasacion` y `permisoCirculacion` en `null` en vez de elegir una versión al azar; con una sola (`unica` o `codigo`) vienen llenos. REST: https://placapi.com/docs/tasacion-chile Cuesta 1 crédito por consulta con datos.",
        "path": "/tasacion-cl",
        "inputSchema": {
            "type": "object",
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "BBCB01"
                    ],
                    "description": "Patente chilena (`BBCB01`, `AA1234`). Alias: `patente`."
                },
                "codigoSii": {
                    "type": "string",
                    "examples": [
                        "CT1060006"
                    ],
                    "description": "Código SII del vehículo: dos letras y siete dígitos. Va con `anio`."
                },
                "marca": {
                    "type": "string",
                    "examples": [
                        "HONDA"
                    ],
                    "description": "Marca, con `modelo` y `anio`."
                },
                "modelo": {
                    "type": "string",
                    "examples": [
                        "RIDGELINE"
                    ],
                    "description": "Modelo, con `marca` y `anio`."
                },
                "version": {
                    "type": "string",
                    "examples": [
                        "DCAB 3.5 AUT"
                    ],
                    "description": "Versión, opcional: acota los candidatos."
                },
                "anio": {
                    "type": "integer",
                    "examples": [
                        2023
                    ],
                    "description": "Año modelo."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "codigoSii": "CT1060006",
                    "anio": "2023"
                }
            ]
        }
    },
    {
        "name": "mexico_identidad_curp",
        "title": "Identidad México (CURP)",
        "description": "PlacApi: Identidad México (CURP). Ficha de identidad de una persona mexicana por CURP, contra el Registro Nacional de Población (RENAPO): nombres y apellidos, fecha de nacimiento, edad y sexo. La CURP se valida sin red antes de consultar —18 caracteres, estructura, entidad federativa, dígito verificador y siglo según la homoclave— y una CURP imposible responde 400 sin cobrar. Una CURP bien formada que no figura en el registro responde 404 `no_encontrado` y reembolsa; si el registro no responde, la consulta tampoco se cobra y se puede reintentar. `isAlive` no se publica (la CURP no certifica estado vital) y viaja en `cobertura.noPublicados`. REST: https://placapi.com/docs/identidad-mexico Cuesta 2 créditos por consulta con datos.",
        "path": "/identidad-mx",
        "inputSchema": {
            "type": "object",
            "required": [
                "documento"
            ],
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "GARC850101HDFRRL05"
                    ],
                    "description": "CURP de 18 caracteres. Se valida el formato y el dígito verificador; si no cuadra responde 400 sin cobrar. Alias aceptados: `curp`, `doc`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "GARC850101HDFRRL05"
                }
            ]
        }
    },
    {
        "name": "mexico_cedula_profesional_sep",
        "title": "Cédula profesional México (SEP)",
        "description": "PlacApi: Cédula profesional México (SEP). Consulta una cédula profesional mexicana por su número en el Registro Nacional de Profesionistas de la SEP. Devuelve los registros exactos con `cedula`, `profesion`, `carrera`, `institucion` y `anioRegistro`. Por minimización de PII NO publica nombre, CURP, fechas personales, género, libro ni foja; `cobertura` declara esas exclusiones. El número se valida antes de reservar crédito: exactamente 7 u 8 dígitos, sin espacios ni guiones; una entrada imposible responde 400 sin cobrar. Una cédula bien formada que no figura responde 404 `no_encontrado` y reembolsa. Si el registro de la SEP no responde, la consulta tampoco se cobra y nunca se convierte en negativa. REST: https://placapi.com/docs/cedula-profesional-mexico Cuesta 1 crédito por consulta con datos.",
        "path": "/cedula-profesional-mx",
        "inputSchema": {
            "type": "object",
            "required": [
                "documento"
            ],
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "0000000"
                    ],
                    "description": "Número de cédula profesional de 7 u 8 dígitos. Alias aceptados: `cedula`, `numCedula`, `docNumber` y `documentNumber`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "0000000"
                }
            ]
        }
    },
    {
        "name": "mexico_validacion_ine",
        "title": "Validación INE México (Finanzas CDMX)",
        "description": "PlacApi: Validación INE México (Finanzas CDMX). Valida una Credencial para Votar del INE (Instituto Nacional Electoral de México) con el validador público de la Secretaría de Administración y Finanzas de la CDMX. Acepta el CIC de 9 dígitos o la combinación OCR de 13 + clave de elector de 18 + emisión de exactamente 2 dígitos —son los números impresos en la credencial; no lee imágenes—; una forma incompleta responde 400 sin cobrar. Publica el `estatus` literal de la fuente (`VIGENTE` o `NO_VIGENTE`), `encontrado` y `vigente`; un estatus distinto de esos dos responde 502 sin cobrar, en vez de interpretarse. NO entrega nombre, datos biográficos ni metadatos de emisión. REST: https://placapi.com/docs/ine-mexico Cuesta 1 crédito por consulta con datos.",
        "path": "/ine-mx",
        "inputSchema": {
            "type": "object",
            "required": [
                "documento"
            ],
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "000000000"
                    ],
                    "description": "CIC de 9 dígitos o OCR de 13. Alias: `documentNumber`, `cic`, `ocr`, `docNumber`."
                },
                "claveElector": {
                    "type": "string",
                    "examples": [
                        "ABCDEFGHIJKLMNOPQR"
                    ],
                    "description": "Obligatoria cuando `documento` es un OCR de 13: clave de elector de 18 caracteres. Alias: `clave_elector`, `claveDeElector`, `clave`."
                },
                "numeroEmision": {
                    "type": "string",
                    "examples": [
                        "01"
                    ],
                    "description": "Obligatoria cuando `documento` es un OCR de 13: número de emisión de exactamente 2 dígitos. Alias: `numero_emision_credencial`, `emissionNumber`, `emision`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "000000000"
                }
            ]
        }
    },
    {
        "name": "mexico_vehiculo_por_placa",
        "title": "Vehículo México",
        "description": "PlacApi: Vehículo México. Ficha técnica de un vehículo mexicano por placa, desde el registro público vehicular nacional, más su estado de robo cruzado contra cuatro fuentes: procuración de justicia local, aseguradoras, avisos ministeriales y el registro de robo de EE. UU./Canadá. Devuelve los 13 campos canónicos comunes a todos los países; los que el registro no publica llegan en `null` y quedan listados en `cobertura.noPublicados`. En `reporteRobo`, `reportado` es `true` si alguna fuente reporta, `false` si ninguna lo hace y `null` cuando ninguna respondió; `status` es `danger` con reporte, `ok` si las cuatro fuentes respondieron sin reporte e `info` si faltó alguna (la que no respondió llega en `null` dentro de `fuentes`). REST: https://placapi.com/docs/vehiculo-mexico Cuesta 1 crédito por consulta con datos.",
        "path": "/vehiculo-mx",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "ABC1234"
                    ],
                    "description": "Placa mexicana, sin guiones ni espacios (5 a 7 caracteres alfanuméricos)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "ABC1234"
                }
            ]
        }
    },
    {
        "name": "mexico_multas_cdmx",
        "title": "Multas México (CDMX)",
        "description": "PlacApi: Multas México (CDMX). Multas de tránsito y sanciones de un vehículo de la Ciudad de México por placa, desde la consulta pública de adeudos de la Secretaría de Administración y Finanzas de la CDMX. Devuelve las infracciones de tránsito (con folio, fecha, situación, motivo, fundamento del reglamento y sanción en unidades de cuenta) y las sanciones de medio ambiente, más la tenencia año por año. El registro publica HISTORIAL: las pagadas vienen con `situacion: \"Pagada\"`, y `infraccionesPendientes` / `sancionesPendientes` son el corte vivo. La sanción está en UMA (unidades de cuenta), no en pesos: el portal no lo convierte en esta respuesta. REST: https://placapi.com/docs/multas-mexico Cuesta 1 crédito por consulta con datos.",
        "path": "/multas-mx",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "344WYD"
                    ],
                    "description": "Placa mexicana, sin guiones ni espacios (5 a 8 caracteres)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "344WYD"
                }
            ]
        }
    },
    {
        "name": "mexico_verificacion_vehicular_cdmx",
        "title": "Verificación México (CDMX)",
        "description": "PlacApi: Verificación México (CDMX). Verificación vehicular de la Ciudad de México por placa: el equivalente mexicano de la tecnomecánica. Devuelve si el vehículo puede tramitar el holograma de verificación (`puedeVerificar`, la MISMA regla del portal: sin adeudos de tenencia, sin pérdida del derecho y con puntaje de fotocívicas íntegro), el puntaje de fotocívicas con su mensaje, las sanciones de medio ambiente que incluyen las de holograma (circular sin holograma vigente) y la vigencia de la tarjeta de circulación. Una placa que el padrón de la CDMX no reconoce responde `encontrado: false` (cobertura: solo vehículos emplacados en la CDMX). `status` es `ok` si puede verificar, `warn` si tiene un adeudo que se lo impide e `info` sin señales o fuera del padrón. REST: https://placapi.com/docs/verificacion-mexico Cuesta 1 crédito por consulta con datos.",
        "path": "/verificacion-mx",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "344WYD"
                    ],
                    "description": "Placa mexicana, sin guiones ni espacios (5 a 8 caracteres)."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "344WYD"
                }
            ]
        }
    },
    {
        "name": "mexico_licencia_de_conducir",
        "title": "Licencia México (CDMX, GRO, MIC, PUE y BCN)",
        "description": "PlacApi: Licencia México (CDMX, GRO, MIC, PUE y BCN). Licencia de conducir de México por estado. CMX (Ciudad de México, el valor por defecto) va por CURP sola y devuelve si el registro reporta vigencia y la vigencia publicada. GRO (Guerrero), MIC (Michoacán) y PUE (Puebla) validan CURP + número de licencia —el folio, en Guerrero— y devuelven si ese par figura, si está vencida, la vigencia, la expedición, el tipo y la oficina; Guerrero agrega clase, plazo y municipio. BCN (Baja California) NO usa CURP: pide número de licencia + fecha de expedición + fecha de nacimiento y devuelve si ese conjunto forma un registro válido, con vigencia, expedición y tipo. La negativa es una respuesta válida y cobra; solo la fuente caída reembolsa. REST: https://placapi.com/docs/licencia-mexico Cuesta 1 crédito por consulta con datos.",
        "path": "/licencia-mx",
        "inputSchema": {
            "type": "object",
            "required": [
                "curp"
            ],
            "properties": {
                "curp": {
                    "type": "string",
                    "examples": [
                        "AAAA000000HDFXXX01"
                    ],
                    "description": "CURP de 18 caracteres (4 letras, 6 dígitos, 1 letra y 7 alfanuméricos). Se aceptan espacios y guiones. Obligatoria en `CMX`, `GRO`, `MIC` y `PUE`; `BCN` no la pide y la ignora si llega."
                },
                "estado": {
                    "type": "string",
                    "examples": [
                        "CMX"
                    ],
                    "description": "Estado que emitió la licencia, como código ISO 3166-2:MX sin el prefijo: `CMX` (Ciudad de México), `GRO` (Guerrero), `MIC` (Michoacán), `PUE` (Puebla) y `BCN` (Baja California). Se acepta en minúsculas y con espacios alrededor, y `CDMX` es alias de `CMX`.",
                    "enum": [
                        "CMX",
                        "CDMX",
                        "GRO",
                        "MIC",
                        "PUE",
                        "BCN"
                    ]
                },
                "licencia": {
                    "type": "string",
                    "examples": [
                        "A1234567"
                    ],
                    "description": "Número de la licencia (en Guerrero, el folio). Obligatoria con `estado` `GRO`, `MIC`, `PUE` o `BCN`; con `CMX` se ignora. Se aceptan los alias `numeroLicencia`, `noLicencia`, `no_licencia` y `folio`."
                },
                "fechaExpedicion": {
                    "type": "string",
                    "examples": [
                        "15/03/2022"
                    ],
                    "description": "Solo BCN: fecha de expedición de la licencia, en `dd/mm/yyyy` o `yyyy-mm-dd`; se normaliza a `dd/mm/yyyy`. Se aceptan los alias `fecha_expedicion` y `expedicion`. En los demás estados se ignora."
                },
                "fechaNacimiento": {
                    "type": "string",
                    "examples": [
                        "01/01/1990"
                    ],
                    "description": "Solo BCN: fecha de nacimiento del titular, en `dd/mm/yyyy` o `yyyy-mm-dd`; se normaliza a `dd/mm/yyyy`. Se aceptan los alias `fecha_nacimiento` y `nacimiento`. En los demás estados se ignora."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "curp": "AAAA000000HDFXXX01"
                }
            ]
        }
    },
    {
        "name": "mexico_reporte_de_robo_por_vin",
        "title": "Reporte de robo México (VIN)",
        "description": "PlacApi: Reporte de robo México (VIN). Reporte de robo de un vehículo mexicano por VIN (NIV/número de serie), desde el registro público vehicular nacional: el estado de robo cruza cuatro fuentes (procuración de justicia local, aseguradoras, avisos ministeriales y el registro de robo de EE. UU./Canadá) y se entrega en `reportado`, con el veredicto en `mensaje` y el detalle por fuente en `fuentes` (`null` = esa fuente no respondió). `mensaje` es `CON REPORTE DE ROBO` si alguna lo reporta, `SIN REPORTE DE ROBO` solo si respondieron las cuatro y `CONSULTA INCOMPLETA` si faltó alguna; `status` es `danger`, `ok` e `info`, en ese orden. Si no respondió ninguna, es un 502 y no cobra. Un VIN fuera del padrón responde 404 `no_inscrito` y no cobra. REST: https://placapi.com/docs/soat-mexico Cuesta 1 crédito por consulta con datos.",
        "path": "/soat-mx",
        "inputSchema": {
            "type": "object",
            "required": [
                "vin"
            ],
            "properties": {
                "vin": {
                    "type": "string",
                    "examples": [
                        "3VWFE21C04M000001"
                    ],
                    "description": "VIN/NIV de 11 a 17 caracteres alfanuméricos (sin I, O ni Q). Alias aceptados: `niv`, `serie`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "vin": "3VWFE21C04M000001"
                }
            ]
        }
    },
    {
        "name": "ecuador_consulta_vehicular",
        "title": "Consulta vehicular Ecuador",
        "description": "PlacApi: Consulta vehicular Ecuador. Ficha de un vehículo ecuatoriano por placa, con el mismo contrato de trece campos que Perú y Chile, desde dos registros oficiales: el de tránsito y el del Servicio de Rentas Internas (SRI). Devuelve VIN, marca, línea, año, clase, tipo, color, carrocería y si es de servicio público, más lo propio de Ecuador: número de motor, la matrícula y la última revisión técnica con sus fechas, y los valores pendientes en dólares. En Ecuador no existe el SOAT: lo reemplazó la SPPAT, una tasa que se paga con la matrícula, y `sppat.pendiente` dice si se debe y desde qué año. `sppat` y `valoresPendientes` llegan en `null` —no en cero— si ese registro no respondió. `revisionTecnica.hasta` llega en `null` cuando el registro no publica el vencimiento. REST: https://placapi.com/docs/consulta-vehicular-ecuador Cuesta 1 crédito por consulta con datos.",
        "path": "/vehiculo-ec",
        "inputSchema": {
            "type": "object",
            "required": [
                "placa"
            ],
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "AAA0000"
                    ],
                    "description": "Placa ecuatoriana de carro (`ABC1234`) o de moto (`AB123C`). Las placas viejas de tres números (`ABC123`) se completan solas a `ABC0123`. Se aceptan guiones."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "AAA0000"
                }
            ]
        }
    },
    {
        "name": "ecuador_multas",
        "title": "Multas Ecuador",
        "description": "PlacApi: Multas Ecuador. Multas de tránsito de Ecuador por placa, cédula o RUC, unidas de dos registros: la Comisión de Tránsito del Ecuador (`origen: \"cte\"`) y la Autoridad de Tránsito Municipal de Guayaquil (`origen: \"guayaquil\"`). Las dos entidades no comparten información: una placa puede estar limpia en una y deber en la otra. `pendientes` y `montoPendiente` suman solo `PENDIENTE` y `COACTIVA`. Una multa reemitida aparece dos veces con el mismo número: la anterior como `ANULADA` y la vigente. El bloque `cobertura` dice cómo respondió cada registro (`ok`, `sin_datos`, `error`) y `noIncluye` enumera las ciudades que no están: una respuesta sin multas no es un paz y salvo nacional. REST: https://placapi.com/docs/multas-ecuador Cuesta 1 crédito por consulta con datos.",
        "path": "/multas-ec",
        "inputSchema": {
            "type": "object",
            "properties": {
                "placa": {
                    "type": "string",
                    "examples": [
                        "AAA0000"
                    ],
                    "description": "Placa ecuatoriana de carro (`ABC1234`) o de moto (`AB123C`). Las de tres números (`ABC123`) se completan a `ABC0123`. Se requiere `placa` o `documento`, uno de los dos."
                },
                "documento": {
                    "type": "string",
                    "examples": [
                        "0900000000"
                    ],
                    "description": "Cédula de 10 dígitos o RUC de 13. Alias: `cedula`, `ruc`. Si llega sin el cero inicial (9 o 12 dígitos) se completa solo."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "placa": "AAA0000"
                }
            ]
        }
    },
    {
        "name": "brasil_identidad_cpf",
        "title": "Identidad Brasil (CPF)",
        "description": "PlacApi: Identidad Brasil (CPF). Nombre completo de una persona brasileña por CPF, contra la certidão de contas julgadas irregulares del TCU (Tribunal de Contas da União), que valida el CPF contra la base de la Receita Federal. La consulta va SOLO con el CPF y devuelve `nombre`, `nombres` y `apellidos`; fecha de nacimiento, edad, sexo e `isAlive` llegan en `null` y van en `cobertura.noPublicados`. `fechaNacimiento` es opcional y en la vía actual no cambia la respuesta. El CPF se valida con sus dos dígitos verificadores ANTES de consultar —uno mal escrito no puede existir— y responde 400 sin cobrar; un CPF que no figura en la Receita responde 404 `no_encontrado` sin cobrar. REST: https://placapi.com/docs/identidad-brasil Cuesta 1 crédito por consulta con datos.",
        "path": "/identidad-br",
        "inputSchema": {
            "type": "object",
            "required": [
                "documento"
            ],
            "properties": {
                "documento": {
                    "type": "string",
                    "examples": [
                        "52998224725"
                    ],
                    "description": "CPF con 11 dígitos (sin puntos ni guiones). Se valida el dígito verificador módulo 11; si no cuadra responde 400 sin cobrar. Alias aceptados: `cpf`, `doc`."
                },
                "fechaNacimiento": {
                    "type": "string",
                    "examples": [
                        "1990-05-14"
                    ],
                    "description": "Opcional, y hoy no cambia la respuesta: la consulta va solo con el CPF y la fecha de nacimiento y la edad llegan en `null`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "documento": "52998224725",
                    "fechaNacimiento": "1990-05-14"
                }
            ]
        }
    },
    {
        "name": "internacional_decodificar_vin",
        "title": "Decodificar VIN",
        "description": "PlacApi: Decodificar VIN. Lee lo que trae escrito un VIN de 17 caracteres de cualquier país: fabricante y marca (por el WMI), país y región de fabricación, año modelo (posición 10), dígito de control (posición 9), código de planta y número de serie. Cubre las marcas que circulan en América Latina y que las bases de Estados Unidos no conocen —MG, Great Wall, Changan, Chery, Foton, Suzuki India— y los VIN de Brasil, Argentina, México, Tailandia e India. El año se repite cada 30 años: donde el VIN no permite desempatar llega también `anioModeloAlternativo`. REST: https://placapi.com/docs/decodificar-vin Cuesta 1 crédito por consulta con datos.",
        "path": "/decodificar-vin",
        "inputSchema": {
            "type": "object",
            "required": [
                "vin"
            ],
            "properties": {
                "vin": {
                    "type": "string",
                    "examples": [
                        "5YFBURHE1GP000123"
                    ],
                    "description": "VIN de 17 caracteres, sin I, O ni Q. Se aceptan espacios, puntos y guiones. Alias: `chasis`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "vin": "5YFBURHE1GP000123"
                }
            ]
        }
    },
    {
        "name": "internacional_lista_clinton_ofac",
        "title": "Listas restrictivas (OFAC)",
        "description": "PlacApi: Listas restrictivas (OFAC). Búsqueda por nombre de una persona o empresa en las listas de sanciones de OFAC (Departamento del Tesoro de Estados Unidos): la lista SDN —la \"lista Clinton\"— y las listas consolidadas no-SDN. Se consulta POR NOMBRE, no por documento: estas listas no manejan cédulas. Devuelve cada coincidencia con su puntaje 0–1, el programa de sanciones, la lista de origen y si el emparejamiento fue contra un alias (a.k.a.). La búsqueda cubre también los ~21.000 alias registrados, que es donde aparecen las variantes de escritura. Para buscar el mismo nombre también en la ONU, el FBI, la DEA y Europol está `internacional_listas_sanciones_ofac_onu_fbi_dea`. REST: https://placapi.com/docs/listas-restrictivas Cuesta 1 crédito por consulta con datos.",
        "path": "/listas-restrictivas",
        "inputSchema": {
            "type": "object",
            "required": [
                "nombre"
            ],
            "properties": {
                "nombre": {
                    "type": "string",
                    "examples": [
                        "JUAN PEREZ GOMEZ"
                    ],
                    "description": "Nombre completo de la persona o razón social. El orden no importa: la comparación es por palabras, sin tildes ni puntuación. Va en alfabeto latino, como en el documento."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "nombre": "JUAN PEREZ GOMEZ"
                }
            ]
        }
    },
    {
        "name": "internacional_listas_sanciones_ofac_onu_fbi_dea",
        "title": "Listas internacionales (OFAC + ONU + FBI + DEA + Europol)",
        "description": "PlacApi: Listas internacionales (OFAC + ONU + FBI + DEA + Europol). Búsqueda por nombre en las cinco listas internacionales de personas buscadas y sancionadas, en UNA sola llamada: OFAC (SDN y consolidadas no-SDN), ONU (lista consolidada del Consejo de Seguridad), FBI (cartel de búsqueda), DEA (fugitivos) y Europol (los más buscados de la UE). Se consulta por nombre y no por documento porque ninguna de estas listas maneja cédulas. Devuelve las coincidencias unificadas con su puntaje 0–1 y, además, el estado de CADA lista. Si alguna lista no respondió y ninguna encontró una coincidencia, la consulta devuelve `source_error` sin cobro: no se declara «limpio» lo que no se pudo verificar. Si otra lista sí encontró una coincidencia, el positivo se entrega y la lista caída queda declarada. REST: https://placapi.com/docs/listas-internacionales Cuesta 2 créditos por consulta con datos.",
        "path": "/listas-internacionales",
        "inputSchema": {
            "type": "object",
            "required": [
                "nombre"
            ],
            "properties": {
                "nombre": {
                    "type": "string",
                    "examples": [
                        "JUAN PEREZ GOMEZ"
                    ],
                    "description": "Nombre completo de la persona o razón social, en cualquier orden. La comparación es por palabras, sin tildes ni puntuación, y cubre también los alias que registra cada lista. Va en alfabeto latino, como en el documento."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "nombre": "JUAN PEREZ GOMEZ"
                }
            ]
        }
    },
    {
        "name": "internacional_notificaciones_rojas_interpol",
        "title": "Notificaciones rojas (INTERPOL)",
        "description": "PlacApi: Notificaciones rojas (INTERPOL). Busca notificaciones rojas públicas de INTERPOL (Red Notices) por nombres o apellidos, sin cédula. Envía `nombres` y `apellidos` por separado, al menos uno y preferiblemente ambos. La búsqueda admite tildes y mayúsculas. Una coincidencia (`danger`) requiere revisar posibles homónimos. Cero coincidencias (`ok`) solo describe los avisos publicados y también cuesta 1 crédito en una consulta nueva. No acredita identidad ni antecedentes penales. Es independiente de SARLAFT y de listas internacionales. REST: https://placapi.com/docs/notificaciones-internacionales Cuesta 1 crédito por consulta con datos.",
        "path": "/notificaciones-internacionales",
        "inputSchema": {
            "type": "object",
            "anyOf": [
                {
                    "required": [
                        "nombres"
                    ]
                },
                {
                    "required": [
                        "apellidos"
                    ]
                }
            ],
            "properties": {
                "nombres": {
                    "type": "string",
                    "examples": [
                        "JUAN"
                    ],
                    "description": "Nombres de pila en alfabeto latino, de 2 a 80 caracteres. Obligatorio si omites `apellidos`.",
                    "minLength": 2,
                    "maxLength": 80
                },
                "apellidos": {
                    "type": "string",
                    "examples": [
                        "PEREZ GOMEZ"
                    ],
                    "description": "Apellidos en alfabeto latino, de 2 a 80 caracteres. Obligatorio si omites `nombres`.",
                    "minLength": 2,
                    "maxLength": 80
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "nombres": "JUAN",
                    "apellidos": "PEREZ GOMEZ"
                }
            ]
        }
    },
    {
        "name": "internacional_fecha_creacion_correo",
        "title": "Fecha de creación probable de un correo",
        "description": "PlacApi: Fecha de creación probable de un correo. La fecha probable de creación de un correo electrónico, por la dirección de email, sin documento ni titular. Responde con dos campos: el correo y `fechaCreacionProbable`. Es una fecha PROBABLE y una cota inferior: el correo existía en esa fecha o antes, y puede ser bastante más antiguo. Por eso sirve para acreditar una antigüedad mínima en un registro —una fecha de hace años prueba que el correo existe al menos desde entonces—, pero `null` no prueba que el correo sea nuevo. No todos los correos tienen fecha: cuando no hay ninguna, `fechaCreacionProbable` llega en `null` y la consulta cobra igual —es una respuesta válida—. REST: https://placapi.com/docs/correo Cuesta 1 crédito por consulta con datos.",
        "path": "/correo",
        "inputSchema": {
            "type": "object",
            "required": [
                "email"
            ],
            "properties": {
                "email": {
                    "type": "string",
                    "examples": [
                        "persona@ejemplo.com"
                    ],
                    "description": "Correo a consultar. Se normaliza a minúsculas. Alias aceptado: `correo`."
                },
                "refresh": {
                    "type": "boolean",
                    "examples": [
                        false
                    ],
                    "description": "Ignora la caché y vuelve a consultar la fuente oficial. Ojo: una consulta refrescada con datos siempre cobra (el hit de caché no)."
                }
            },
            "examples": [
                {
                    "email": "persona@ejemplo.com"
                }
            ]
        }
    }
];
