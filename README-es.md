# dsh-claim-verify

**Verificación determinista a nivel de bytes de afirmaciones frente al texto fuente: comprueba fragmentos literales, números, valores etiquetados, polaridad y atenuación.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

[English](README.md) | [简体中文](README-zh.md) | Español | [Português](README-pt.md) | [हिन्दी](README-hi.md)

![dsh-claim-verify real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-claim-verify-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **308** (2026-12-21 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-12-21:2026-12-21/dsh-claim-verify); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-claim-verify` comprueba si un pasaje citado respalda realmente una afirmación escrita sin depender de conjeturas probabilísticas de LLM. Cada veredicto es determinista y recalculable únicamente a partir del texto fuente.

Cuando una afirmación parafrasea sin coincidir con literales o fragmentos exactos, se marca como `insufficient` en lugar de `supported`; cuando números, estadísticas etiquetadas, polaridad de negación o fuerza causal contradicen la fuente, devuelve `disproven` o `contradicted` con los fragmentos exactos.

## Inicio rápido

Instálalo en tu perfil de DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-claim-verify
```

Usa `claim_check` para verificar una afirmación frente a un extracto fuente, `claim_bind` para vincular evidencia REP existente de `dsh-doc-anchor` o `dsh-cite-verify`, y `claim_report` para exportar diagnósticos en Markdown y SARIF 2.1.0.

## Capacidades principales

- **Comprobación de fragmentos literales**: Verifica que cada fragmento citado en la afirmación aparezca literalmente en la fuente tras normalizar espacios en blanco y Unicode.
- **Comprobación de literales numéricos**: Confirma que cada número en la afirmación aparezca en la fuente con tolerancia de formato (por ejemplo, `2.50` coincide con `2.5`).
- **Detección de contradicciones en valores etiquetados**: Detecta magnitudes etiquetadas discordantes (como `d = 0.80` en la afirmación frente a `d = 0.45` en la fuente) y marca la afirmación como `disproven` mostrando ambos valores.
- **Comprobación de polaridad de negación**: Marca como `contradicted` afirmaciones afirmativas extraídas de frases negadas de la fuente (por ejemplo, `"not significant"`).
- **Comprobación de atenuación y fuerza causal**: Marca como `contradicted` hallazgos asociativos o atenuados (`"may be associated"`, `"preliminary"`) reformulados como prueba causal (`"proves"`, `"demonstrates"`).

## Cómo funciona

![dsh-claim-verify deterministic verification flow](docs/assets/dsh-claim-verify-flow-v5-light.svg)

1. `claim_check` ejecuta cinco comprobaciones deterministas (fragmentos literales, números, valores etiquetados, polaridad y fuerza de atenuación) sobre la afirmación y el texto fuente.
2. `claim_bind` vincula el resultado de la comprobación a los IDs de evidencia REP v1 generados por `dsh-doc-anchor` o `dsh-cite-verify` cuando `dsh-research-core` está montado.
3. `claim_report` resume todas las afirmaciones verificadas en una tabla Markdown legible y un informe SARIF 2.1.0 legible por máquina.

## Comandos, herramientas e interfaz

| Herramienta | Propósito |
| --- | --- |
| `claim_check` | Comprueba de forma determinista fragmentos literales, números, valores etiquetados, polaridad de negación y fuerza de atenuación |
| `claim_bind` | Vincula resultados de verificación de afirmaciones con elementos de evidencia REP v1 existentes de `doc_anchor` o `cite_verify` |
| `claim_report` | Exporta informes estructurados de verificación de afirmaciones en Markdown y SARIF 2.1.0 |

## Configuración

Los esquemas de parámetros, umbrales de normalización y opciones de integración REP están documentados en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Sin conexión y determinista**: Se ejecuta puramente en local con cero solicitudes de red y cero llamadas a LLM.
- **Estándar estricto de evidencia**: Las paráfrasis semánticas sin fragmentos literales o valores coincidentes se informan intencionalmente como `insufficient` y nunca se promueven a `supported`.
- **Alcance**: Verifica la fidelidad entre una afirmación y el pasaje fuente proporcionado; no verifica si la fuente subyacente es científicamente válida.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1` · Node.js `^22.19.0 || >=24.9.0` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensiones y uso avanzado

- **Cadena de evidencia de extremo a extremo**: Ejecuta `dsh-doc-anchor` para extraer fragmentos anclados de artículos locales, `dsh-cite-verify` para verificar metadatos bibliográficos, y `claim_bind` + `claim_report` para generar una puerta SARIF auditable en la revisión de manuscritos.

## Preguntas frecuentes

**¿Por qué un resumen razonable devolvió `insufficient`?**
`claim_check` es intencionalmente determinista y a nivel de bytes. Una paráfrasis que omite fragmentos literales o valores exactos no puede probarse mecánicamente, por lo que se marca como `insufficient` para revisión humana.

**¿Puede ejecutarse `claim_check` sin `dsh-research-core`?**
Sí. `claim_check` funciona de forma independiente; montar `dsh-research-core` habilita la vinculación y el sellado de evidencia REP v1.

## Ecosistema e interoperabilidad

`dsh-claim-verify` está incluido en `dsh-research-pack` y se integra de forma nativa con `dsh-doc-anchor`, `dsh-cite-verify` y `dsh-research-core`. Consulta los 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm test
pnpm build
```

Con licencia [Apache-2.0](LICENSE). Complemento comunitario, no afiliado a DeepSeek.

<!-- automd:footer -->
