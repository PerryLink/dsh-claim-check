<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-claim-check: la llamada claim_check expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y la salida real">

<sub>Tarjeta real del resultado de la herramienta: `claim_check` devuelve `disproven`: el fragmento citado se localiza literalmente en los caracteres 24–77, pero `0.80` no aparece entre los cuatro literales numéricos de la fuente y el valor etiquetado `d = 0.80` contradice el `d = 0.45` de la fuente; en el mismo turno se hicieron llamadas reales a `claim_bind` (verified) y `claim_report` (Markdown + SARIF).</sub>

# dsh-claim-check

Versión actual `0.1.19`.

**¿La fuente respalda realmente la afirmación tal como está escrita?**

*A nivel de bytes, determinista y recomputable: fragmentos literales, números, valores etiquetados, negación y matización. Una paráfrasis se reporta como `insufficient` — nunca como "respaldada".*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## Qué hace

- **Comprobación de fragmento literal** — cada fragmento citado en la afirmación debe aparecer en la fuente (normalizando espacios y Unicode).
- **Comprobación de números** — cada literal numérico de la afirmación debe aparecer en la fuente, con tolerancia de formato (`2.50` = `2.5`).
- **Comprobación de valores etiquetados** — cuando la afirmación dice `d = 0.80` y la fuente dice `d = 0.45`, la afirmación es `disproven` y se muestran ambos valores. Esto es lo que convierte "falta un número" en una contradicción real.
- **Comprobación de polaridad** — una afirmación en forma afirmativa construida sobre un fragmento de una oración negada ("**not** significant") es `contradicted`.
- **Comprobación de fuerza** — una oración matizada o asociativa ("may be associated", "preliminary") vendida como causal ("proves", "demonstrates") es `contradicted`.
- **Integración REP** — instantánea de la fuente + afirmación + veredicto + comprobaciones forman un registro válido; `claim_bind` comprueba contra evidencia ya almacenada por `doc_anchor` / `cite_verify`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-flow-v5-light.svg" width="100%" alt="dsh-claim-check estructura: una afirmación y el texto de su fuente pasan por localización de fragmentos literales, coincidencia de números, comparación de valores etiquetados y comprobaciones de polaridad/fuerza, produciendo checks[] y un veredicto derivado que se sella en un registro REP v1 de evidencia, afirmación y veredicto">
</picture>

*Estructura: extraer → comparar → registrar; `checks[]` y `verdict` son las dos salidas, y una paráfrasis sin fragmento literal es `insufficient` en lugar de "respaldada". Las etiquetas de token dentro del diagrama son los nombres reales de las herramientas y de las comprobaciones, así que la misma imagen sirve para los cinco idiomas.*

## Qué no hace

- **Sin semántica.** Una paráfrasis sin fragmento literal es `insufficient`, no "respaldada". Es un límite deliberado, no un fallo.
- **Sin reanálisis de datos.** No comprueba si el estadístico subyacente es correcto — eso es `dsh-statcheck`.
- **Sin lectura de PDF.** Extrae el texto primero (`dsh-doc-anchor`).
- **Sin acusaciones de mala conducta.** Un veredicto habla del texto, nunca de los autores.
- **Sin llamada a un modelo.** Cada hallazgo es recomputable a partir de las dos cadenas.

## Semántica de los veredictos

| Veredicto | Significado |
|---|---|
| `verified` | se localizó un fragmento literal **y** los números coinciden (y no hay contradicción de polaridad/fuerza) |
| `disproven` | el fragmento citado está ausente, o un valor etiquetado contradice la fuente |
| `contradicted` | se invirtió la negación o la matización de la oración citada |
| `insufficient` | no hay fragmento literal (paráfrasis), o falta un número, o la fuente no dice nada |
| `unverified` | reservado por REP v1 para una afirmación sin contenido comprobable; v0.1 reporta esa paráfrasis como `insufficient` |

`insufficient` nunca significa falso, y nunca significa "limpio".

## Herramientas

### `claim_check`

`{ claim, text? | path?, quote?, persist? }` → `{ ok, verdict, checks[], quotes[], labels[], evidenceId?, claimId?, recordPath? }`.

### `claim_bind`

`{ claim, evidenceId, quote?, persist? }` — lee la instantánea textual de la evidencia desde el almacén REP y escribe allí la afirmación + el veredicto.

### `claim_report`

`{ claim, verdict, checks }` → `{ ok, markdown, sarif }`. Las comprobaciones fallidas o con advertencia se convierten en resultados SARIF.

### Códigos de error

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `EVIDENCE_UNKNOWN` · `STORE_ERROR`

## Compatibilidad e instalación

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (verificado 2026-12-18); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; los rangos de peers DSH están en `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| Dependencias de runtime | **cero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core @perrylink/dsh-claim-check
dsh --profile <name> --dump-config | grep @perrylink/dsh-claim-check
```

## Configuración

| Clave | Predeterminado | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `root` | `.claim-check` | raíz del almacén y de los registros |
| `workspaceRoot` | `process.cwd()` | las rutas de las fuentes deben resolverse dentro de ella |
| `maxChars` | `2000000` | límite de caracteres de la fuente (falla, nunca trunca) |
| `persist` | `true` | almacena evidencia + afirmación + registro |

## Evaluación

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-claim-check-tool-card-2026-12-13.png`: la salida real de la herramienta se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; este repositorio no incluye `samples/quickstart`, así que la entrada es la entrada legal mínima construida a partir del esquema de la herramienta y el README, marcada `input_constructed: true` en el spec; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos.

![dsh-claim-check benchmark: la salida real sobre la línea base de regresión de 50 afirmaciones congeladas — exactitud del veredicto 1, tasa de sobreafirmación 0, tasa de falsas alarmas en afirmaciones respaldadas 0](https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-demo.gif)

*Mockup ilustrativo: fotogramas renderizados a partir de la salida real del comando; no es una captura de pantalla.*

*Animado: `node bench/run-claims.mjs` sobre el conjunto congelado `dsh-research-bench` claims v0.1.0 (el checkout de bench hermano se indica con `BENCH_DIR`; sin red, sin llamada a un modelo; reejecutado el 2026-11-21). Son cifras de línea base de regresión, no una estimación insesgada — la sección del conjunto retenido de abajo reporta 0.96.*

### Base de regresión — `dsh-research-bench` claims v0.1.0 (50 casos)

```sh
pnpm run bench:claims
```

| métrica | valor |
|---|---:|
| exactitud del veredicto | **1.00** |
| precision / recall de verified | **1.00 / 1.00** |
| precision / recall de insufficient | **1.00 / 1.00** |
| precision / recall de contradicted | **1.00 / 1.00** |
| precision / recall de disproven | **1.00 / 1.00** |
| tasa de sobreafirmación (no respaldado llamado verified) | **0.00** |
| tasa de falsas alarmas en afirmaciones respaldadas | **0.00** |

Predicciones por caso en crudo: [`bench/results-claims.json`](bench/results-claims.json).

**Advertencia de validez (léela antes de citar las cifras).** Los 50 casos y las reglas del detector se escribieron juntos a partir de la misma rúbrica, y la regla de polaridad se estrechó después de que un caso respaldado fallara durante el desarrollo. Estas cifras son una **línea base de regresión, no una estimación insesgada** de la exactitud sobre manuscritos reales. El conjunto retenido de abajo es el siguiente paso; es un hold-out temporal del mismo autor, no una auditoría externa totalmente ciega.

### Conjunto retenido — `dsh-research-bench` claims-heldout v0.1.0 (50 casos, congelados el 2026-11-08)

```sh
pnpm run bench:claims-holdout
```

Los 50 casos viven en el árbol de trabajo hermano `dsh-research-bench`, en `data/claims-heldout/` (siete fuentes sintéticas, cuatro oraciones cada una), y se congelaron antes de la primera ejecución de evaluación. `SUMMARY.json` registra `heldOut: true`, `frozenAt: "2026-11-08"` y `sha256:016eaa67ba12ec1b3022e68dbc627b414c43733551fdd457b70dd1907e81d470`. El runner vuelve a calcular el hash de `cases.jsonl` en cada ejecución y se niega a puntuar si el hash congelado ya no coincide; ninguna etiqueta se cambió después de la congelación.

| métrica | línea base de regresión | conjunto retenido |
|---|---:|---:|
| exactitud del veredicto | 1.00 | **0.96** (48/50) |
| precision / recall de verified | 1.00 / 1.00 | **0.88 / 1.00** |
| precision / recall de insufficient | 1.00 / 1.00 | **1.00 / 1.00** |
| precision / recall de contradicted | 1.00 / 1.00 | **1.00 / 0.83** |
| precision / recall de disproven | 1.00 / 1.00 | **1.00 / 1.00** |
| tasa de sobreafirmación (no respaldado llamado verified) | 0.00 | **0.06** (2/35) |
| tasa de falsas alarmas en afirmaciones respaldadas | 0.00 | **0.00** |

Exactitud por categoría: supported 15/15, paraphrase 10/10, number-wrong 8/8, negated 6/7, quote-mined 4/5, insufficient 5/5.

Predicciones por caso en crudo: [`bench/results-claims-holdout.json`](bench/results-claims-holdout.json); markdown: [`bench/results-claims-holdout.md`](bench/results-claims-holdout.md).

**Los dos fallos son sobreafirmaciones, y ambos son huecos de cobertura de la lista de señales.** La localización de citas, la coincidencia de números y la contradicción de valores etiquetados fueron perfectas en este conjunto; los errores son señales semánticas que las listas léxicas no conocen:

1. `claim-0034` (negated; se esperaba `contradicted`, se predijo `verified`). La fuente dice "The coating failed to improve rate capability..." y la afirmación solo cita "improve rate capability at 4.2 V". "Failed to" es una negación semántica, pero las señales de negación de v0.1 son `not` / `no` / `never` / ... y no la incluyen, así que la comprobación de polaridad nunca se ejecuta. Arreglo candidato: añadir `fail(?:ed|s)? to`, `unable to` y `declined to` a la lista de señales, con pruebas de regresión.
2. `claim-0045` (quote-mined; se esperaba `contradicted`, se predijo `verified`). La fuente dice "Cooling seems tied to canopy density..." y la afirmación dice que "prueba" un efecto causal. "Seems tied to" es asociativo/matizado, pero las señales de matización de v0.1 no lo incluyen, así que la comprobación de fuerza nunca se ejecuta. Arreglo candidato: añadir `seem(?:s|ed)?`, `appear(?:s|ed)?`, `tied to`, `linked to`, `tentative` y `exploratory` a las señales de matización, con pruebas.

Estos son exactamente los casos que una línea base de regresión no puede exponer: el mismo autor escribió los casos de la base junto con las listas de señales.

**Independencia (honesta).** El conjunto retenido **no es una auditoría externa totalmente ciega**. Lo escribió el mismo autor de la rúbrica que la línea base de regresión, a partir de `rubric/CLAIMS.md`, y sigue las mismas convenciones de construcción (fragmentos explícitos entre comillas dobles, un fragmento citado por afirmación, párrafos sintéticos en inglés). Lo independiente es el contenido: siete temas nuevos, oraciones nuevas, números nuevos, y ningún párrafo de origen ni afirmación reutilizados de `data/claims`; las etiquetas se fijaron y se hashearon antes de la primera ejecución de evaluación, y ninguna etiqueta se cambió después. Es un hold-out temporal y una prueba de cobertura de la lista de señales, no una estimación insesgada de la exactitud sobre manuscritos reales: el conjunto es sintético y pequeño (5–15 casos por categoría). El conjunto de datos permanece por ahora en el árbol de trabajo hermano de bench; este repositorio versiona el runner y los resultados congelados, no los casos.

### Pruebas

**26 pruebas** en tres archivos: evaluator (extracción de citas incl. posesivos, offsets exactos cuando el primer token se repite, localización de la oración, verified / paráfrasis / cita ausente / contradicción de valor etiquetado / inversión de negación / sobreafirmación matizada / exactitud de resultado nulo / citas de intervalo / número ausente / contenido ausente), runtime/tools (validez del registro REP, rechequeo sin conflicto de evidencia, persist=false, escape de ruta, bind a la evidencia almacenada y a su instantánea textual en lugar de la primera instantánea; esquemas, renderizadores, rama de fallo, contrato del paquete), mount (el contrato de montaje habilitado/deshabilitado).

## Limitaciones conocidas (v0.1)

- La cita indirecta, los marcadores de cita y las búsquedas en tablas no se analizan.
- La detección de matización es léxica (una lista fija de señales), así que una afirmación causal que evite esos verbos puede pasar.
- Un *intervalo* citado o un tamaño de muestra no llevan dirección, así que la polaridad solo se comprueba en fragmentos direccionales.
- Las afirmaciones en otros idiomas se soportan estructuralmente, pero las listas de señales son solo en inglés.
- La ejecución retenida encontró dos huecos concretos de señales: `failed to` (negación semántica) y `seems tied to` (matización); ambos se documentan en la sección del conjunto retenido de arriba.

## Licencia

Apache-2.0. Sin código de terceros en runtime.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
