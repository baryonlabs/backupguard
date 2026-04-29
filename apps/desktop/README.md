# BackupGuard Desktop (Scaffold)

Electron + React + Vite 기반 데스크톱 UI 스캐폴드입니다.
실제 백업 엔진 연결 없이 Mock 데이터로 동작합니다.

## 포함 기능

- 백업 작업 목록 표시
- 새 작업 추가 폼 (경로 / 주기 / 삭제보호 토글)
- 라이선스 상태 배지 표시
- 상태 로직 테스트 2개 (Vitest)

## 실행 방법

```bash
cd backupguard/apps/desktop
npm install
npm run dev
```

개발 모드에서 Electron 창이 열리고, React UI가 로드됩니다.

## 테스트

```bash
cd backupguard/apps/desktop
npm test
```

## 빌드

```bash
cd backupguard/apps/desktop
npm run build
```

- 렌더러: `dist/`
- Electron(main/preload): `dist-electron/`
