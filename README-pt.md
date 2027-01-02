<div align="center">

# dsh-finclose-workbench

**Bancada e predefinição somente leitura de fechamento financeiro mensal para DSH 0.4.x**

DSH 0.4.x · v0.1.6 · Skill + Preset · Zero configuração

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · **Português** · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench` (Cordis ID: `perrylink-finclose-workbench`) orquestra revisões de fechamento mensal somente leitura no DSH. Registra a skill `finance-close`, o comando `/fin-close` e a predefinição `Finance close` (`id: finclose`) para encadear plugins determinísticos instalados, marcando etapas sem pré-requisito como «não executado» sem cálculo mental do modelo.

## Recursos principais

- **Bloqueio de escopo**: Define entidade, moeda, período contábil, tolerância e arquivos antes da conciliação.
- **Orquestração determinística**: Aciona `fin_statement_check`, `bankrec_match`, `ap_match` e `invoice_dedup` em sequência, sinalizando etapas ausentes como «não executado».
- **Consolidação de exceções**: Reúne divergências, pendências e lacunas com caminhos e hashes de evidência para revisão humana.
- **Entrega não destrutiva**: Exporta XLSX / Word / PDF via `dsh-deliverables` ou gera resumo Markdown sem alterar os originais.

## Pontos de entrada

| Tipo | Nome | Descrição |
| --- | --- | --- |
| Skill | `finance-close` | Orquestra escopo, ingestão, conciliação determinística, exceções e entrega de papéis de trabalho. |
| Command | `/fin-close` | Inicia o fechamento mensal de um período (ex.: `/fin-close 2026-11`). |
| Preset | `Finance close` (`id: finclose`) | Combina plugins financeiros instalados com fronteiras estritas de somente leitura. |

## Instalação

Requisitos: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (ESM puro, zero dependências em runtime).

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

Combine opcionalmente com `dsh-finops-suite`, `dsh-fin-statement`, `dsh-fin-sources` e `dsh-deliverables`, ou teste com `samples/three-statement.json`.

## Configuração

Este plugin é zero-config, sem chaves Schemastery `Config` nem diretório de armazenamento próprio. Veja [docs/configuration.md](docs/configuration.md) para detalhes da predefinição e pacotes complementares.

## Segurança e privacidade

- **Fronteira estritamente somente leitura**: Sem lançamentos, pagamentos, declarações fiscais ou gravação em ERP/bancos; toda exceção exige aprovação humana.
- **Sem endosso de auditoria**: Não emite pareceres de auditoria, asseguração ou fiscais.
- **Zero credenciais e sem rede**: Nunca toca senhas, OTPs, UKeys ou chaves API; sem chamadas externas nem telemetria.

## Documentação e licença

- Resumo de mercado (chinês): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Resumo de mercado (inglês): [docs/MARKET-en.md](docs/MARKET-en.md)
- Roteiro de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Configuração e ecossistema: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- Licença: Apache-2.0, consulte [LICENSE](LICENSE)
