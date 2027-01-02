<div align="center">

# dsh-finclose-workbench

**DSH 0.4.x용 읽기 전용 월마감 결산 오케스트레이션 워크벤치 및 프리셋 플러그인**

DSH 0.4.x · v0.1.6 · Skill + Preset · 설정 불필요

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · **한국어** · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench`(Cordis ID: `perrylink-finclose-workbench`)는 월말 결산 점검용 읽기 전용 워크벤치입니다. `finance-close` 스킬, `/fin-close` 명령, `Finance close` 프리셋(`id: finclose`)을 등록해 설치된 결정론적 재무 플러그인을 범위 확정부터 대사·예외 취합·조서 산출까지 일관되게 연결하며, 선행 도구가 없으면 LLM 암산 없이 "미실행"으로 보고합니다.

## 핵심 기능

- **결산 범위 고정**: 대사 시작 전 법인, 통화, 회계 기간, 허용 오차 및 입력 파일 목록을 확정합니다.
- **결정론적 멀티 플러그인 오케스트레이션**: `fin_statement_check`, `bankrec_match`, `ap_match`, `invoice_dedup`을 순차 호출하고 미설치 단계는 "미실행"으로 명시합니다.
- **예외 및 미결 항목 통합 요약**: 차이, 미결, 미실행, 누락 자료를 증거 경로·해시와 함께 모아 담당자 검토를 지원합니다.
- **비파괴 조서 전달**: `dsh-deliverables` 설치 시 XLSX / Word / PDF를, 미설치 시 검토 가능한 Markdown 요약을 생성하며 원본 파일을 덮어쓰지 않습니다.

## 진입점

| 유형 | 이름 | 설명 |
| --- | --- | --- |
| Skill | `finance-close` | 월마감 범위, 수집, 결정론적 대사, 예외 요약, 조서 전달을 조율합니다. |
| Command | `/fin-close` | 지정 기간의 월마감 대사 절차를 시작합니다(예: `/fin-close 2026-11`). |
| Preset | `Finance close`(`id: finclose`) | 호스트에 설치된 재무 플러그인과 엄격한 읽기 전용 역할 제약을 결합합니다. |

## 설치

요구 사항: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (순수 ESM, 런타임 의존성 없음).

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

필요에 따라 `dsh-finops-suite`, `dsh-fin-statement`, `dsh-fin-sources`, `dsh-deliverables`와 함께 사용하거나 포함된 `samples/three-statement.json` 샘플로 검증할 수 있습니다.

## 설정

이 플러그인은 제로 컨피그이며 Schemastery `Config` 키나 별도 저장소를 사용하지 않습니다. 프리셋 구성 및 선행 패키지는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 및 개인정보

- **엄격한 읽기 전용 경계**: 전표 기표·전기·송금·세무 신고·ERP/은행 쓰기를 금지하며 모든 예외는 담당자가 직접 승인합니다.
- **감사·세무 보증 불가**: 감사 의견, 인증 또는 세무 결론을 발행하지 않습니다.
- **자격 증명 비접촉 및 무외부통신**: 비밀번호·OTP·UKey·API 키를 다루지 않으며 자체 외부 통신과 텔레메트리가 없습니다.

## 문서 및 라이선스

- 중국어 마켓 안내: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 영문 마켓 안내: [docs/MARKET-en.md](docs/MARKET-en.md)
- 스크린샷 스토리보드: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 상세 설정 및 생태계: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- 라이선스: Apache-2.0, [LICENSE](LICENSE) 참조
