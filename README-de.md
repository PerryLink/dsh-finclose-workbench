<div align="center">

# dsh-finclose-workbench

**Schreibgeschützte Monatsabschluss-Workbench & Agent-Preset-Plugin für DSH 0.4.x**

DSH 0.4.x · v0.1.7 · Skill + Preset · Konfigurationsfrei

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · **Deutsch** · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench` (Cordis ID: `perrylink-finclose-workbench`) orchestriert schreibgeschützte Monatsabschluss-Prüfungen in DSH. Es registriert den Skill `finance-close`, den Befehl `/fin-close` und das Preset `Finance close` (`id: finclose`), verkettet installierte deterministische Finanz-Plugins und meldet fehlende Schritte als „nicht ausgeführt“, ohne Kopfrechnen durch das Modell.

## Kernfunktionen

- **Abschluss-Scope-Fixierung**: Legt Gesellschaft, Währung, Buchungsperiode, Toleranz und Eingabedateien vorab fest.
- **Deterministische Multi-Plugin-Orchestrierung**: Ruft `fin_statement_check`, `bankrec_match`, `ap_match` und `invoice_dedup` nacheinander auf und kennzeichnet fehlende Plugins als „nicht ausgeführt“.
- **Zentrale Ausnahmen-Konsolidierung**: Sammelt Abweichungen, offene Posten und fehlende Unterlagen inkl. Beweis-Hashes zur manuellen Prüfung.
- **Zerstörungsfreie Arbeitspapier-Ausgabe**: Exportiert XLSX / Word / PDF über `dsh-deliverables` oder erstellt eine Markdown-Übersicht, ohne Originaldateien zu verändern.

## Einstiegspunkte

| Typ | Name | Beschreibung |
| --- | --- | --- |
| Skill | `finance-close` | Steuert Scope, Datenaufnahme, deterministische Abstimmung, Ausnahmen und Übergabe. |
| Command | `/fin-close` | Startet den Monatsabschluss-Workflow für eine Periode (z. B. `/fin-close 2026-11`). |
| Preset | `Finance close` (`id: finclose`) | Kombiniert installierte Finanz-Plugins mit strikten Lese-Rollengrenzen. |

## Installation

Voraussetzungen: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (reines ESM, keine Laufzeitabhängigkeiten).

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

Optional kombinierbar mit `dsh-finops-suite`, `dsh-fin-statement`, `dsh-fin-sources` und `dsh-deliverables` oder testbar mit `samples/three-statement.json`.

## Konfiguration

Dieses Plugin ist konfigurationsfrei ohne Schemastery-`Config`-Schlüssel oder eigenes Speicherverzeichnis. Details zu Preset und Begleitpaketen stehen in [docs/configuration.md](docs/configuration.md).

## Sicherheit und Datenschutz

- **Strikte Lese-Grenze**: Keine Buchungen, Zahlungen, Steuererklärungen oder ERP-/Bank-Rückschreibungen; jede Ausnahme erfordert menschliche Freigabe.
- **Kein Prüfungs- oder Steuerurteil**: Gibt keine Testate, Bestätigungen oder steuerlichen Bewertungen ab.
- **Keine Zugangsdaten & kein Netzwerk**: Kein Umgang mit Passwörtern, OTPs, UKeys oder API-Keys; keine ausgehenden Aufrufe oder Telemetrie.

## Dokumentation und Lizenz

- Marktübersicht (Chinesisch): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Marktübersicht (Englisch): [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Konfiguration & Ökosystem: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- Lizenz: Apache-2.0, siehe [LICENSE](LICENSE)
