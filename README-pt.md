# dsh-claim-verify

**Verificação determinística em nível de byte de afirmações contra o texto-fonte — checando trechos literais, números, valores rotulados, polaridade e atenuação.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

[English](README.md) | [简体中文](README-zh.md) | [Español](README-es.md) | Português | [हिन्दी](README-hi.md)

![dsh-claim-verify real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-claim-verify-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **308** (2026-12-21 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-12-21:2026-12-21/dsh-claim-verify); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-claim-verify` verifica se um trecho citado realmente sustenta uma afirmação escrita sem depender de palpites probabilísticos de LLM. Cada veredito é determinístico e recalculável apenas a partir do texto-fonte.

Quando uma afirmação parafraseia sem corresponder a literais ou trechos exatos, é marcada como `insufficient` em vez de `supported`; quando números, estatísticas rotuladas, polaridade de negação ou força causal contradizem a fonte, retorna `disproven` ou `contradicted` com os trechos exatos.

## Início rápido

Instale no seu perfil do DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-claim-verify
```

Use `claim_check` para verificar uma afirmação contra um trecho-fonte, `claim_bind` para vincular evidências REP existentes de `dsh-doc-anchor` ou `dsh-cite-verify`, e `claim_report` para exportar diagnósticos em Markdown e SARIF 2.1.0.

## Recursos principais

- **Verificação de trecho literal**: Confirma que cada trecho citado na afirmação aparece literalmente na fonte após normalização de espaços em branco e Unicode.
- **Verificação de literais numéricos**: Confirma que cada número na afirmação aparece na fonte com tolerância de formatação (por exemplo, `2.50` corresponde a `2.5`).
- **Detecção de contradição em valores rotulados**: Identifica grandezas rotuladas divergentes (como `d = 0.80` na afirmação vs. `d = 0.45` na fonte) e marca a afirmação como `disproven` exibindo ambos os valores.
- **Verificação de polaridade de negação**: Marca como `contradicted` afirmações positivas extraídas de frases negadas na fonte (por exemplo, `"not significant"`).
- **Verificação de atenuação e força causal**: Marca como `contradicted` achados associativos ou cautelosos (`"may be associated"`, `"preliminary"`) reescritos como prova causal (`"proves"`, `"demonstrates"`).

## Como funciona

![dsh-claim-verify deterministic verification flow](docs/assets/dsh-claim-verify-flow-v5-light.svg)

1. `claim_check` executa cinco checagens determinísticas (trechos literais, números, valores rotulados, polaridade e força de atenuação) sobre a afirmação e o texto-fonte.
2. `claim_bind` vincula o resultado da verificação aos IDs de evidência REP v1 produzidos por `dsh-doc-anchor` ou `dsh-cite-verify` quando `dsh-research-core` está montado.
3. `claim_report` resume todas as afirmações verificadas em uma tabela Markdown legível e um relatório SARIF 2.1.0 legível por máquina.

## Comandos, ferramentas e interface

| Ferramenta | Finalidade |
| --- | --- |
| `claim_check` | Verifica deterministicamente trechos literais, números, valores rotulados, polaridade de negação e força de atenuação |
| `claim_bind` | Vincula resultados de verificação de afirmações a itens de evidência REP v1 existentes de `doc_anchor` ou `cite_verify` |
| `claim_report` | Exporta relatórios estruturados de verificação de afirmações em Markdown e SARIF 2.1.0 |

## Configuração

Esquemas de parâmetros das ferramentas, limites de normalização e opções de integração REP estão documentados em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Offline e determinístico**: Executa puramente em local com zero requisições de rede e zero chamadas a LLM.
- **Rigidez probatória**: Paráfrases semânticas sem trechos literais ou valores coincidentes são intencionalmente reportadas como `insufficient`, nunca promovidas a `supported`.
- **Escopo**: Verifica a fidelidade entre uma afirmação e o trecho-fonte fornecido; não verifica se a fonte subjacente é cientificamente válida.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1` · Node.js `^22.19.0 || >=24.9.0` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensões e uso avançado

- **Cadeia de evidências ponta a ponta**: Execute `dsh-doc-anchor` para extrair trechos ancorados de artigos locais, `dsh-cite-verify` para validar metadados bibliográficos e `claim_bind` + `claim_report` para produzir um gate SARIF auditável na revisão de manuscritos.

## Perguntas frequentes

**Por que um resumo razoável retornou `insufficient`?**
`claim_check` é intencionalmente determinístico e em nível de byte. Uma paráfrase que omite trechos literais ou valores exatos não pode ser provada mecanicamente, sendo sinalizada como `insufficient` para revisão humana.

**`claim_check` pode rodar sem `dsh-research-core`?**
Sim. `claim_check` funciona de forma autônoma; montar `dsh-research-core` habilita o vínculo e o selamento de evidências REP v1.

## Ecossistema e interoperabilidade

`dsh-claim-verify` está incluído em `dsh-research-pack` e integra-se nativamente com `dsh-doc-anchor`, `dsh-cite-verify` e `dsh-research-core`. Veja todos os 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm test
pnpm build
```

Licenciado sob a [Licença Apache-2.0](LICENSE). Plugin comunitário, não afiliado à DeepSeek.

<!-- automd:footer -->
