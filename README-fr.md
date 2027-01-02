<div align="center">

# dsh-finclose-workbench

**Atelier et préréglage de clôture mensuelle en lecture seule pour DSH 0.4.x**

DSH 0.4.x · v0.1.6 · Skill + Preset · Zéro configuration

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · **Français** · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench` (Cordis ID : `perrylink-finclose-workbench`) orchestre les revues de clôture comptable mensuelle en lecture seule dans DSH. Il enregistre la compétence `finance-close`, la commande `/fin-close` et le préréglage `Finance close` (`id: finclose`) pour enchaîner les plugins déterministes installés et signaler « non exécuté » en cas d'outil manquant, sans calcul mental du modèle.

## Fonctionnalités clés

- **Verrouillage du périmètre** : Fixe entité, devise, période comptable, tolérance et liste des fichiers avant contrôle.
- **Orchestration déterministe** : Appelle `fin_statement_check`, `bankrec_match`, `ap_match` et `invoice_dedup` dans l'ordre, en marquant « non exécuté » toute étape sans prérequis.
- **Consolidation des exceptions** : Regroupe écarts, suspens et pièces manquantes avec chemins et empreintes de preuve pour revue humaine.
- **Livraison non destructive** : Exporte XLSX / Word / PDF via `dsh-deliverables` ou génère une synthèse Markdown sans modifier les fichiers sources.

## Points d'entrée

| Type | Nom | Description |
| --- | --- | --- |
| Skill | `finance-close` | Orchestre périmètre, collecte, contrôles déterministes, exceptions et remise des feuilles de travail. |
| Command | `/fin-close` | Lance la clôture mensuelle d'une période (ex. `/fin-close 2026-11`). |
| Preset | `Finance close` (`id: finclose`) | Associe les plugins financiers installés à des règles strictes de lecture seule. |

## Installation

Prérequis : DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (ESM pur, zéro dépendance runtime).

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

Associez selon vos besoins `dsh-finops-suite`, `dsh-fin-statement`, `dsh-fin-sources` et `dsh-deliverables`, ou testez avec `samples/three-statement.json`.

## Configuration

Ce plugin est sans configuration, sans clé Schemastery `Config` ni répertoire de stockage dédié. Voir [docs/configuration.md](docs/configuration.md) pour la composition du préréglage et les prérequis.

## Sécurité et confidentialité

- **Frontière strictement lecture seule** : Aucune écriture comptable, paiement, déclaration fiscale ni écriture ERP/banque ; validation humaine obligatoire pour chaque exception.
- **Aucune caution d'audit** : N'émet ni opinion d'audit, ni assurance, ni avis fiscal.
- **Zéro identifiant et hors ligne** : Ne touche ni mots de passe, OTP, UKey ou clés API ; zéro appel externe et zéro télémétrie.

## Documentation et licence

- Présentation marché (chinois) : [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Présentation marché (anglais) : [docs/MARKET-en.md](docs/MARKET-en.md)
- Scénario de captures : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Configuration et écosystème : [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- Licence : Apache-2.0, voir [LICENSE](LICENSE)
