<div align="center">

# dsh-finclose-workbench

**Mesa de trabajo y preajuste de cierre contable mensual de solo lectura para DSH 0.4.x**

DSH 0.4.x · v0.1.7 · Skill + Preset · Sin configuración

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · **Español** · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench` (Cordis ID: `perrylink-finclose-workbench`) orquesta revisiones de cierre mensual de solo lectura en DSH. Registra la habilidad `finance-close`, el comando `/fin-close` y el preajuste `Finance close` (`id: finclose`) para encadenar plugins deterministas instalados y reportar pasos faltantes como «no ejecutado» sin recurrir a cálculo mental del modelo.

## Capacidades principales

- **Bloqueo de alcance**: Fija entidad, moneda, periodo contable, tolerancia y lista de archivos antes de conciliar.
- **Orquestación determinista**: Invoca `fin_statement_check`, `bankrec_match`, `ap_match` e `invoice_dedup` en orden y marca como «no ejecutado» cualquier paso sin plugin previo.
- **Consolidación de excepciones**: Reúne diferencias, partidas pendientes y documentos faltantes con rutas y hashes de evidencia para revisión humana.
- **Entrega no destructiva**: Exporta XLSX / Word / PDF con `dsh-deliverables` o genera un resumen Markdown sin modificar los archivos originales.

## Puntos de entrada

| Tipo | Nombre | Descripción |
| --- | --- | --- |
| Skill | `finance-close` | Orquesta alcance, ingesta, conciliación determinista, excepciones y entrega de papeles de trabajo. |
| Command | `/fin-close` | Inicia el cierre mensual de un periodo (p. ej., `/fin-close 2026-11`). |
| Preset | `Finance close` (`id: finclose`) | Combina los plugins financieros instalados con límites estrictos de solo lectura. |

## Instalación

Requisitos: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (ESM puro, sin dependencias en ejecución).

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

Combínelo opcionalmente con `dsh-finops-suite`, `dsh-fin-statement`, `dsh-fin-sources` y `dsh-deliverables`, o pruébelo con `samples/three-statement.json`.

## Configuración

Este plugin no requiere configuración ni define claves Schemastery `Config` o almacenamiento local. Consulte [docs/configuration.md](docs/configuration.md) para ver el preajuste y paquetes previos.

## Seguridad y privacidad

- **Límite estricto de solo lectura**: Sin asientos contables, pagos, declaraciones fiscales ni escritura en ERP/bancos; cada excepción requiere validación humana.
- **Sin respaldo de auditoría**: No emite dictámenes de auditoría, aseguramiento ni impuestos.
- **Cero credenciales y sin red**: No manipula contraseñas, OTP, UKey ni claves API; sin llamadas externas ni telemetría.

## Documentación y licencia

- Resumen de mercado (chino): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Resumen de mercado (inglés): [docs/MARKET-en.md](docs/MARKET-en.md)
- Guion de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Configuración y ecosistema: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- Licencia: Apache-2.0, ver [LICENSE](LICENSE)
