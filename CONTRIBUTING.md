# Contributing to BackupGuard

## 기본 원칙

- 작고 명확한 변경 단위로 PR을 제출해 주세요.
- 버그 수정/기능 추가 시 재현 가능한 테스트를 포함해 주세요.
- 보안 관련 이슈는 공개 이슈 대신 `SECURITY.md`의 제보 절차를 사용해 주세요.

## 개발 환경

```bash
npm install
npm run test:core
```

## 브랜치/PR 가이드

- 브랜치 이름 예시: `feat/<name>`, `fix/<name>`, `docs/<name>`
- PR 본문에 다음 정보를 포함해 주세요.
  - 변경 배경
  - 구현 내용
  - 테스트 방법
  - 호환성 영향(있다면)

## 코드/문서 스타일

- TypeScript 타입 안정성을 유지해 주세요.
- 사용자 영향이 있는 변경은 README 또는 docs를 함께 업데이트해 주세요.
- 플랫폼별 동작 변경은 macOS/Windows/Linux 영향도를 명시해 주세요.
