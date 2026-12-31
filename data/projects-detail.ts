import type { ProjectDetailData } from "./project-types";

/**
 * Server-only detailed case study content.
 * Client components must import from `@/data/projects-summary` to avoid bundling detail copy.
 */
export const PROJECTS_DETAIL: Record<string, ProjectDetailData> = {
  yeobaek: {
    participation: "Solo Project (기획 · 설계 · 개발 · 배포)",
    overview:
      "메모·할 일·캘린더·리마인더를 차분한 글쓰기 경험 안에 통합한 Local-First 생산성 앱입니다. 별도 DB 서버 없이 사용자의 Google Drive(`appDataFolder`)를 동기화 저장소로 삼아 Web·Windows·Android/iOS에서 일관되게 동작합니다.",
    purpose:
      "글쓰기 몰입을 해치지 않으면서 서버 비용과 프라이버시 종속 없는 멀티 디바이스 개인 기록 도구를 완성하기 위해 제작했습니다.",
    role: "Product Planning, Architecture & Cross-Platform Engineering",
    metrics: [
      { label: "Platforms", value: "Web · Win · Android · iOS" },
      { label: "Sync Backend", value: "Google Drive AppData" },
      { label: "Sync Strategy", value: "4s Debounce 3-Way Diff" },
    ],
    highlights: [
      "Dexie.js(IndexedDB) 로컬 저장소와 Google Drive v3(`appDataFolder`) 3-Way Diff 동기화 및 오프라인 동시 수정 시 충돌 사본 자동 보존",
      "웹/데스크탑(GIS)과 모바일(RFC 7636 OAuth 2.0 PKCE + 시스템 브라우저) 크로스플랫폼 인증 및 Tiptap 체크리스트·날짜 트리거 에디터 구현",
      "단일 Next.js 코드베이스 기반 Electron(`.exe`)·Capacitor(Release Keystore 서명 `.apk`) GitHub Actions 자동 릴리즈 구축",
    ],
    problem: {
      discovered:
        "기록(노트)·일정(캘린더)·실행(할 일)이 각기 다른 앱에 흩어져 하루의 맥락이 끊겼습니다.",
      painPoint:
        "개인 노트를 외부 SaaS DB에 맡기는 종속성, 오프라인 쓰기 지연, 멀티 기기 동기화 충돌 시 데이터 유실 위험이 존재했습니다.",
      value:
        "사용자 본인의 클라우드를 저장소로 쓰는 Local-First 구조라면 운영 비용 없이 소유권·즉시성·연속성을 함께 풀 수 있었습니다.",
    },
    productThinking: {
      targetUser:
        "복잡한 워크스페이스보다 정돈된 여백 속에서 일상 기록·메모·할 일을 함께 관리하려는 개인 사용자",
      targetExperience:
        "실행 즉시 0ms로 기록을 시작하고 `- [ ] ` · `@오늘` 같은 텍스트 흐름 안에서 일정과 할 일이 자연스럽게 이어지는 경험",
      featureCriteria:
        "핵심 루프(에디터 · 로컬 영속화 · 무손실 동기화 · 멀티 플랫폼 배포)에 집중하고, 협업용 실시간 편집·권한 기능은 의도적으로 제외했습니다.",
    },
    architectureFlow: [
      { label: "Tiptap Editor", sublabel: "Story → Entry · 체크리스트/날짜 파싱" },
      { label: "Dexie.js (IndexedDB)", sublabel: "0ms 로컬 즉시 저장" },
      { label: "3-Way Diff Engine", sublabel: "4s Debounce · baseIndex 비교" },
      { label: "Google Drive v3", sublabel: "appDataFolder 선별 동기화" },
      { label: "Multi-Platform CI/CD", sublabel: "Web · Electron .exe · Signed .apk" },
    ],
    architecture: [
      {
        layer: "UI / Editor",
        title: "Next.js 15 + Tiptap Editorial Engine",
        detail:
          "Story → Entry 계층 구조, 플로팅 버블 메뉴, 인라인 체크리스트(`- [ ] `) 및 `@오늘`/`@내일` 날짜 트리거 파싱",
      },
      {
        layer: "Local Storage",
        title: "Dexie.js (IndexedDB) Repository",
        detail:
          "모든 쓰기 작업을 로컬에 즉각 반영해 오프라인에서도 지연 없이 동작하고 변경 이벤트를 발행",
      },
      {
        layer: "Cloud Sync",
        title: "Google Drive v3 3-Way Diff Engine",
        detail:
          "`sync_index.json` 메타데이터만 선조회해 변경된 `story_*.json` / `note_*.json` 파일만 선별 송수신",
      },
      {
        layer: "Distribution",
        title: "Web/PWA · Electron · Capacitor Signed CI/CD",
        detail:
          "버전 태그(`v*`) 푸시 시 GitHub Actions가 Windows NSIS `.exe`와 Release Keystore 서명 Android `.apk`(SemVer `versionCode` 자동 동기화)를 동시 빌드·릴리즈",
      },
    ],
    decisions: [
      {
        topic: "클라우드 동기화 백엔드",
        considered: "별도 중앙 DB 서버 운영",
        chosen: "Dexie.js + Google Drive API v3 (`appDataFolder`)",
        rationale:
          "개인 노트의 프라이버시와 장기 지속성을 지키면서도 서버 유지 비용 없이 멀티 디바이스 동기화를 구현하기 위해 선택했습니다.",
      },
      {
        topic: "멀티 플랫폼 전략",
        considered: "플랫폼별 개별 네이티브 코드베이스",
        chosen: "단일 Next.js 정적 번들 + Electron + Capacitor",
        rationale:
          "에디터와 타이포그래피 일관성을 유지하면서 인증(PKCE)·알림·자동 업데이트만 플랫폼 브릿지로 분리했습니다.",
      },
      {
        topic: "앱 서명 및 릴리즈 보안 파이프라인",
        considered: "CI 기본 `assembleDebug` 임시 키 빌드 또는 키스토어 저장소 직접 포함",
        chosen: "외부 격리 Release Keystore(`.jks`) + GitHub Secrets(Base64) 런타임 주입·즉시 파기",
        rationale:
          "키스토어를 저장소와 격리하고 `if: always()` 단계로 즉시 삭제해 보안을 유지하면서 고정 SHA-1/SHA-256 지문과 무중단 덮어쓰기 업데이트를 확보했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "모바일 WebView 내부에서는 Google 정책상 OAuth 팝업이 차단되며, 토큰 만료 시 재로그인이 반복되는 문제",
        cause:
          "Google OAuth 정책(`disallowed_useragent`)은 임베디드 WebView의 인증 입력 가로채기 위험 때문에 로그인을 차단합니다.",
        considered: "WebView User-Agent 우회 설정 vs 시스템 브라우저 기반 PKCE 플로우",
        solution:
          "Capacitor `Browser` + 커스텀 URI 스킴(`app.defaultplus.yeobaek:/oauth2redirect`) 기반의 RFC 7636 Authorization Code + PKCE 플로우와 Refresh Token 자동 갱신을 연동했습니다.",
        outcome:
          "정책 위반 없이 네이티브 모바일 환경에서 안전한 인증과 자동 토큰 갱신을 확보했습니다.",
      },
      {
        problem:
          "오프라인 상태에서 PC와 모바일에서 같은 노트를 동시 수정한 뒤 동기화할 때 데이터가 덮어씌워질 위험",
        cause:
          "단순 2-Way 비교나 Last-Write-Wins만 사용하면 삭제·생성 구분이 불가하고 늦게 동기화된 편집본이 유실됩니다.",
        considered: "최신 타임스탬프 일괄 덮어쓰기 vs 3-Way 스냅샷 비교 후 충돌 사본 생성",
        solution:
          "마지막 동기화 스냅샷(`baseIndex`) 대비 양쪽 모두 변경된 경우 최신 `updatedAt`을 본문으로 유지하고, 이전 버전은 `(충돌 사본)`으로 자동 복제·업로드했습니다.",
        outcome:
          "오프라인 동시 편집 상황에서도 무손실(Zero Data Loss) 동기화 안전망을 확보했습니다.",
      },
      {
        problem:
          "CI `assembleDebug` 빌드는 러너마다 임시 키가 달라져 새 버전 APK 업데이트 시 서명 충돌(데이터 유실)과 Google OAuth SHA-1 인증 깨짐 발생",
        cause:
          "GitHub Actions 러너가 실행마다 새 디버그 키스토어를 생성해 이전 릴리즈와 APK 서명 지문이 불일치했습니다.",
        considered: "로컬 수동 빌드 배포 vs 외부 격리 Release Keystore CI 주입",
        solution:
          "PKCS#12 Release Keystore와 `assembleRelease` 파이프라인으로 전환하고, `build.gradle`이 `package.json` SemVer로 `versionCode`를 자동 동기화하도록 구성했습니다.",
        outcome:
          "버전 태그 푸시만으로 데이터 유실 없는 Android 덮어쓰기 업데이트와 고정 OAuth 인증을 유지했습니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "Local-First 앱에서는 CRUD보다 `baseIndex` 기준점 관리와 실패 시 재시도 안전성(멱등성)이 데이터 신뢰성을 좌우합니다.",
        "단일 코드베이스 크로스플랫폼에서는 UI 공유보다 인증(PKCE)·앱 서명(Keystore) 같은 플랫폼 경계 격리가 핵심임을 배웠습니다.",
      ],
      limitations: [
        "개인 Google Drive 파일 동기화 구조이므로 다중 사용자 실시간 협업(CRDT)이나 공개 공유 링크에는 구조적 한계가 있습니다.",
        "문서 수가 수천 개 규모로 커질 경우 단일 `sync_index.json` 조회 비용이 증가해 인덱스 분할 검토가 필요합니다.",
      ],
    },
    roadmap: [
      {
        phase: "Next 01 · Sync Resilience",
        title: "대용량 인덱스 분할 및 충돌 사본 비교 UI",
        detail: "문서 수 증가에 대비한 인덱스 경량화와 충돌 사본 병합 경험 개선",
      },
      {
        phase: "Next 02 · Mobile Polish",
        title: "iOS 배포 파이프라인 검증 및 로컬 알림 고도화",
        detail: "Capacitor iOS 빌드 검증과 날짜 트리거 기반 네이티브 리마인더 강화",
      },
      {
        phase: "Next 03 · Backend Exploration",
        title: "선택적 백엔드 동기화 어댑터 확장 검토",
        detail: "Google Drive 외 자체 백엔드 DB 어댑터를 선택할 수 있는 저장소 추상화 고도화",
      },
    ],
    techStackDetails: [
      { name: "Next.js 15 · TypeScript", role: "웹·데스크탑·모바일 공용 프론트엔드 코어 및 정적 번들" },
      { name: "Dexie.js (IndexedDB)", role: "오프라인 즉시 쓰기·조회를 담당하는 Local-First 영속 저장소" },
      { name: "Tiptap", role: "Story → Entry 에디토리얼 에디터, 인라인 체크리스트 및 날짜 트리거 파싱" },
      { name: "Google Drive API v3", role: "`appDataFolder` 기반 무서버 클라우드 동기화 및 3-Way Diff 원격 저장소" },
      { name: "Electron · Capacitor", role: "단일 웹 코어를 Windows(`.exe`) 및 Android/iOS 네이티브 패키지로 래핑" },
      { name: "GitHub Actions", role: "SemVer 태그 기반 크로스플랫폼 자동 빌드 및 Release Keystore 서명 배포" },
    ],
  },

  "sem-ledger": {
    participation: "Solo Project (기획 · 디자인 · 개발 · 테스트 · 배포)",
    overview:
      "외부 LLM 없이 0ms로 동작하는 한국어 자연어 규칙 파서, HCI·인간공학 근거 기반 달력 메인 UI(데스크톱 1+3 벤토·7:5 스플릿, 모바일 하단 엄지 독, 4종 솔리드 매트 색감 프리셋), Google Drive `appDataFolder` Refresh Token 무중단 LWW 동기화, 벡터 차트 기반 4종 월간 재무 리포트(A4 PDF·PNG·CSV·Markdown)를 182 kB 경량 번들로 완결한 Local-First 가계부 PWA입니다.",
    purpose:
      "결제 직후 한 줄만 적으면 날짜·금액·카테고리가 구조화된 데이터로 즉시 변환되고, 중앙 DB 서버 비용 없이 멀티 디바이스 동기화와 월말 결산 보고서까지 스스로 완결할 수 있게 만들기 위해 제작했습니다.",
    role: "Product Design, Brand Identity, Sync Engine & Frontend Architecture",
    metrics: [
      { label: "Quick Parser", value: "0ms Engine + ?q= Deep Link" },
      { label: "Cloud Sync", value: "Google Drive AppData (LWW)" },
      { label: "Report Export", value: "A4 PDF · PNG · CSV · MD" },
    ],
    highlights: [
      '"어제 초밥 1.8만", "+18만5천 급여", "#모임 선물 3만" 등 구어체·복합 단위·연말연초 연도 경계를 0ms로 파싱하고 `?q=` 딥링크·선택 날짜 자동 연동·모바일 하단 48dp 고정 엄지 독(Hoober 엄지 75% · 피츠의 법칙)을 구현',
      "IndexedDB(Dexie)와 Google Drive API v3(`appDataFolder`) 간 LWW·90일 Tombstone 병합 및 Next.js Route Handler + AES-256-GCM 암호화 HttpOnly 쿠키 기반 Refresh Token 무중단 자동 갱신 구축",
      "CSS 시맨틱 토큰(`--sem-*`) 4종 솔리드 매트 프리셋(다크/라이트 8조합 · FOUC 0%), 무잘림 달력 금액 포맷터(`10만`·`6.8만`), 벡터 SVG 일별 차트·시간순 거래 표를 담은 A4 PDF·Canvas PNG·CSV·MD 리포트 및 핵심 단위 테스트(`node --test` 16건) 구축",
    ],
    problem: {
      discovered:
        "가계부 기록이 중단되는 가장 큰 이유는 분석 부족이 아니라, 결제 직후 여러 입력 칸을 오가야 하는 마찰과 매달 반복되는 고정비 수동 기입이었습니다.",
      painPoint:
        "외부 LLM API 파싱은 1~2초 지연·오프라인 불가·비용 문제가 따랐고, 개인 금융 데이터를 외부 중앙 DB 서버에 맡기는 부담도 컸습니다.",
      value:
        "도메인 규칙이 뚜렷한 가계부 입력을 0ms 클라이언트 파서 + 개인 Google Drive `appDataFolder` LWW 병합으로 풀면 속도·프라이버시·멀티 디바이스 일관성을 함께 잡을 수 있었습니다.",
    },
    productThinking: {
      targetUser:
        "결제 직후 몇 초 안에 소비를 남기고, 서버 구독 부담 없이 폰·PC 동기화와 월말 재무 결산 리포트를 확인하려는 개인 사용자",
      targetExperience:
        "한 줄 입력(또는 `?q=` 루틴) → 실시간 파싱 칩 확인 → 3초 자동 Drive 동기화 → 캘린더·SVG 차트·월간 리포트 내보내기로 이어지는 끊김 없는 루프",
      featureCriteria:
        "3초 입력 정확도, 예정 고정비를 반영한 실질 하루 권장 예산, 월간 보고서 내보내기(PDF·PNG·CSV·MD)에 집중하고 무거운 외부 차트/PDF 의존성을 배제했습니다.",
    },
    architectureFlow: [
      { label: "One-Line / ?q= Input", sublabel: '"어제 초밥 1.8만" · 스마트 칩' },
      { label: "0ms NL Rule Engine", sublabel: "연도 경계 검증 → 금액 → 커스텀 카테고리" },
      { label: "StorageAdapter", sublabel: "IndexedDB + 고정비 자동 기입" },
      { label: "Drive AppData Sync", sublabel: "LWW 병합 · 90일 Tombstone · 3s 디바운스" },
      { label: "Charts & 4-Format Report", sublabel: "SVG · 캘린더 · A4 PDF · PNG · CSV · MD" },
    ],
    architecture: [
      {
        layer: "Quick Parser & UX",
        title: "0ms Korean NL Engine + Smart Chips & `?q=` Deep Link",
        detail:
          "연도 경계(180일 역보정)·달력 유효성 선검증 → 복합 금액 단위(`1.8만`·`18만5천`) 파싱 → 커스텀 카테고리 키워드·해시태그 추론 및 모바일 루틴용 URL 프리필 지원",
      },
      {
        layer: "Storage & Cloud Sync",
        title: "Dexie (IndexedDB) + Google Drive Refresh Token LWW Sync",
        detail:
          "`StorageAdapter` 위에 Next.js API Route(`/api/auth/google/*`)와 AES-256-GCM 암호화 HttpOnly 쿠키 기반 Refresh Token 자동 갱신, 3초 디바운스 LWW 병합·Tombstone 전파 및 고정비 결정적 ID(`rec_rule_YYYY-MM`) 중복 차단 결합",
      },
      {
        layer: "Analytics & Report",
        title: "Calendar-First 7:5 Split, 4 Matte Palettes & 4-Format Export",
        detail:
          "1+3 비대칭 요약·7:5 스플릿 달력/인스펙터(내역↔분석 점진적 공개), 무잘림 달력 포맷터(`formatCalendarAmount`), 4종 솔리드 매트 색감 프리셋(`--sem-*`), 시간순 거래 내역·인라인 SVG 차트·5종 인사이트가 담긴 A4 PDF·Canvas PNG·CSV·MD 리포트 제공",
      },
      {
        layer: "PWA & Quality",
        title: "Native Installable PWA + Core Unit Test Suite (16 Tests)",
        detail:
          "192/512/maskable PNG 아이콘과 `beforeinstallprompt` 네이티브 앱 설치, `/api/*` SW 우회, 파서·병합·고정비·리포트·암호화 쿠키·무잘림 달력 포맷터 단위 테스트(`npm test`) 구축",
      },
    ],
    decisions: [
      {
        topic: "자연어 입력 파싱 방식",
        considered: "LLM API 호출 기반 텍스트 분류",
        chosen: "클라이언트 정규식·키워드 점수 기반 규칙 엔진 + 커스텀 키워드 편집",
        rationale:
          "3초 기록 UX에서는 네트워크 지연과 오프라인 제약이 가장 큰 병목이므로, 0ms 파싱 + 사용자 커스텀 키워드 확장 + 실시간 프리뷰 칩 보정 조합이 더 합리적이었습니다.",
      },
      {
        topic: "멀티 디바이스 동기화 백엔드",
        considered: "별도 중앙 DB 서버(Supabase 등) 및 자체 인증 구축",
        chosen: "Local-First IndexedDB + Google Drive API v3 (`appDataFolder`) LWW 병합",
        rationale:
          "민감한 금융 데이터의 소유권을 본인 구글 드라이브 숨김 폴더에 두고, 서버 유지 비용과 무료 티어 일시정지 리스크 없이 오프라인 즉시성과 멀티 디바이스 동기화를 함께 확보했습니다.",
      },
      {
        topic: "HCI · 인간공학 근거 기반 레이아웃 및 색감 시스템",
        considered: "균등 4카드 + 상단 입력바 중심의 기존 세로 나열 대시보드",
        chosen: "PC 1+3 비대칭 벤토·7:5 달력 스플릿 / 모바일 하단 엄지 독 + 4종 솔리드 매트 토큰",
        rationale:
          "Hoober 엄지 75% 연구·피츠의 법칙(모바일 하단 입력), NN/g 전주의적 아이콘·4청크 원칙(1+3 요약), Hick 법칙(2차 차트 점진적 공개)을 반영해 PC와 모바일 각각의 조작 마찰과 인지 부하를 최소화했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          '연초에 "12/28 초밥 1.8만" 입력 시 미래 연도로 파싱되거나 "2/30"이 3월로 오버플로우되고, "GS25 생수 1200"의 브랜드 숫자가 금액 후보에 섞이는 엣지 케이스',
        cause:
          "단순 숫자 매칭과 JS `Date` 자동 보정 특성 때문에 유효하지 않은 날짜나 공백 없는 브랜드 숫자가 오인식되었습니다.",
        considered: "느슨한 단일 정규식 vs 단계별 날짜 역검증·연도 경계 보정 및 단위 우선순위 파이프라인",
        solution:
          "날짜 토큰을 금액 파싱 전에 선제 추출하며 180일 미래 연도 역보정 및 `getMonth()/getDate()` 유효성 역검증을 적용하고, `node --test` 단위 테스트로 고정했습니다.",
        outcome:
          "혼합 숫자·연말연초·동점 키워드 입력과 좁은 모바일 7열 달력 말줄임(`10.1...`)을 원천 차단하고, 16개 핵심 회귀 테스트(암호화 쿠키·CSRF·달력 포맷터 포함)가 130ms 이내에 통과하는 신뢰도를 확보했습니다.",
      },
      {
        problem:
          "Chrome/안드로이드에서 SVG 아이콘만 등록된 manifest가 네이티브 ‘앱 설치’ 대신 ‘바로가기 추가’로만 동작하고, 오프라인 신규 기기 샘플 데이터가 Drive 실데이터와 섞일 위험",
        cause:
          "Chromium PWA 설치 조건은 192·512px 래스터 PNG 아이콘을 필수로 요구하며, 단순 합집합 병합 시 미수정 초기 샘플 ID가 원격으로 업로드됩니다.",
        considered: "안내 문구만 표시 vs 192/512/maskable PNG 생성·`beforeinstallprompt` 연동 및 샘플 플래그 방어 병합",
        solution:
          "AD3 디자인 기반 PNG 4종과 네이티브 앱 설치 버튼을 추가하고, `mergeSyncSnapshots`에서 미수정 샘플 전용 로컬 스냅샷 감지 시 원격 실데이터를 우선 채택하도록 방어했습니다.",
        outcome:
          "PC·모바일에서 네이티브 앱 설치 팝업이 정상 동작하며, 새 기기 첫 연동 시 데이터 오염 없이 안전하게 동기화됩니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "지연 민감도와 도메인 규칙이 명확한 입력 UX에서는 LLM보다 결정론적 규칙 엔진 + 단위 테스트 + 빠른 오버라이드 UI가 더 안정적인 제품 경험을 만듭니다.",
        "다중 기기 오프라인 병합에서는 LWW 타임스탬프뿐 아니라 삭제 Tombstone, 결정적 고정비 ID, 초기 샘플 오염 방어 같은 경계 조건 설계가 실사용 신뢰도를 결정합니다.",
      ],
      limitations: [
        "Google Cloud OAuth 앱이 ‘테스트’ 모드일 때는 Refresh Token이 7일마다 만료되므로, 장기 무중단 유지를 위해 프로덕션 게시 전환이 필요합니다.",
        "현재는 현금흐름 단위 관리에 집중해 신용카드 익월 결제 예정액 분리 등 복식 계좌 모델은 미포함 상태입니다.",
      ],
    },
    roadmap: [
      {
        phase: "Next 01 · Budgeting",
        title: "카테고리별 세부 예산 한도 & 초과 알림",
        detail: "주요 변동비 카테고리(식비·카페·쇼핑)별 월 상한선 설정 및 진행률 시각화 추가",
      },
      {
        phase: "Next 02 · Trends",
        title: "6개월·12개월 연간 현금흐름 추이 차트",
        detail: "월별 수입·지출·순저축률 장기 추세를 한눈에 비교하는 연간 결산 뷰 확장",
      },
      {
        phase: "Next 03 · Accounts",
        title: "결제수단(체크·신용카드/계좌) 분리 관리",
        detail: "신용카드 익월 결제 예정액과 실시간 출금을 분리 집계해 실질 가용 현금흐름 정밀도 강화",
      },
    ],
    techStackDetails: [
      { name: "Next.js 15 · TypeScript", role: "App Router, OAuth Route Handlers, 자연어 파서, 고정비·리포트 엔진 및 단위 테스트 16건" },
      { name: "Dexie.js · Google Drive API v3", role: "`StorageAdapter` 로컬 영속화 + AES-256-GCM Refresh Token 자동 갱신 및 LWW·Tombstone 동기화" },
      { name: "CSS Semantic Tokens · SVG · Canvas", role: "4종 솔리드 매트 팔레트(8조합), 커스텀 SVG 차트, 무잘림 달력, 1080×1350 PNG·A4 벡터 PDF 리포트" },
      { name: "PWA · Service Worker", role: "192/512/maskable PNG 네이티브 설치, 모바일 하단 엄지 독, 오프라인 폴백 및 `?q=` 딥링크" },
    ],
  },

  "archive-cat": {
    participation: "Solo Project (AI 파이프라인 · 봇 아키텍처 설계 및 구현)",
    overview:
      "디스코드 채널과 로컬 문서의 지식을 실시간 인덱싱하고 자연어로 질의응답하는 하이브리드 RAG 어시스턴트입니다. 로컬 다국어 임베딩과 영구 벡터 저장소(`ChromaDB`)에 Gemini 생성과 LIFO 롤백을 결합했습니다.",
    purpose:
      "단순 LLM 호출을 넘어 문서 인덱싱·로컬 임베딩·영구 벡터 검색·근거 프롬프팅·운영 롤백까지 이어지는 실용적 RAG 구조를 직접 설계하기 위해 개발했습니다.",
    role: "AI Pipeline & RAG System Architecture",
    metrics: [
      { label: "Embedding", value: "Local MiniLM-L12-v2" },
      { label: "Vector Store", value: "Persistent ChromaDB" },
      { label: "Knowledge Control", value: "Live Index & LIFO Rollback" },
    ],
    highlights: [
      "로컬 다국어 임베딩 모델(`MiniLM-L12-v2`) 도입으로 임베딩 API 비용 절감 및 저지연 벡터 검색 구현",
      "디스크 영구 벡터 저장소(`PersistentClient`) 설계로 재시작 후에도 지식 영속성 확보",
      "실시간 지식 인덱싱, 로컬 문서 동기화 및 LIFO 기반 롤백(`!학습취소`) 커맨드 파이프라인 구축",
    ],
    problem: {
      discovered:
        "메신저와 로컬 문서에 쌓인 정보는 시간이 지날수록 회수하기 어렵고, 일반 LLM은 해당 맥락을 몰라 환각 답변을 생성했습니다.",
      painPoint:
        "재인덱싱이 잦은 아카이브에서 클라우드 임베딩 API를 매번 쓰면 비용·지연이 누적되고, 잘못 학습된 문서를 운영 중 되돌릴 수단이 없었습니다.",
      value:
        "임베딩과 영구 벡터 DB를 로컬로 분리하고 운영용 롤백을 갖추면 낮은 비용으로 신뢰 가능한 근거 기반 검색 시스템을 만들 수 있었습니다.",
    },
    productThinking: {
      targetUser:
        "디스코드 채널과 로컬 문서를 지식 저장소로 쓰며 대화 흐름 안에서 과거 기록을 정확히 검색하려는 개인·소규모 팀",
      targetExperience:
        "별도 대시보드 전환 없이 디스코드 커맨드로 학습·동기화·질의하고 오학습도 `!학습취소`로 즉시 복구하는 운영 경험",
      featureCriteria:
        "임베딩 비용 통제, 재시작 영속성, 근거 프롬프팅, 오학습 롤백 등 실제 운영 안정성에 직결되는 기능을 우선 구현했습니다.",
    },
    architectureFlow: [
      { label: "Discord.py Router", sublabel: "질의 · 학습 · 동기화 · !학습취소" },
      { label: "MiniLM-L12-v2", sublabel: "로컬 다국어 임베딩 벡터화" },
      { label: "ChromaDB Persistent", sublabel: "디스크 영구 저장 · 코사인 Top-K" },
      { label: "LIFO Rollback Stack", sublabel: "학습 단위 ID 추적 · 정밀 삭제" },
      { label: "Gemini Grounded Prompt", sublabel: "근거 컨텍스트 주입 답변 생성" },
    ],
    architecture: [
      {
        layer: "Interface",
        title: "Discord.py Async Command Router",
        detail:
          "자연어 질의, 문서 학습, 로컬 파일 동기화, `!학습취소` 롤백 명령을 비동기 이벤트 루프로 처리",
      },
      {
        layer: "Embedding",
        title: "Sentence-Transformers (Local)",
        detail:
          "`paraphrase-multilingual-MiniLM-L12-v2`로 한국어·영문 문서를 외부 API 호출 없이 벡터화",
      },
      {
        layer: "Retrieval",
        title: "ChromaDB `PersistentClient`",
        detail:
          "디스크 영구 저장소에서 코사인 유사도 기반 Top-K 컨텍스트 청크를 저지연 검색",
      },
      {
        layer: "Generation",
        title: "Gemini API Grounded Prompting",
        detail:
          "검색된 컨텍스트를 프롬프트에 주입해 환각을 억제한 근거 기반 답변 생성",
      },
    ],
    decisions: [
      {
        topic: "임베딩 파이프라인 위치",
        considered: "외부 클라우드 임베딩 API 전량 호출",
        chosen: "로컬 다국어 임베딩(`MiniLM-L12-v2`) + Gemini 생성 하이브리드",
        rationale:
          "청킹과 재인덱싱이 잦은 아카이브 특성상 임베딩을 로컬에서 처리하면 비용을 크게 줄이면서 빠른 검색 응답을 유지할 수 있습니다.",
      },
      {
        topic: "벡터 저장소 영속화",
        considered: "인메모리 임시 인덱스(재시작 시 재임베딩)",
        chosen: "ChromaDB `PersistentClient` 디스크 영구 저장 + LIFO 이력 관리",
        rationale:
          "재시작 기동 시간을 단축하고, 잘못 학습된 데이터를 운영 중 즉시 되돌릴 수 있는 안전한 지식 관리 흐름을 확보했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "운영 중 오탈자나 잘못된 문서를 학습시켰을 때 전체 벡터 DB를 초기화해야 하는 비효율",
        cause:
          "문서가 여러 청크 벡터로 분할 저장되면 직전 학습으로 삽입된 레코드만 식별해 제거할 기준이 없습니다.",
        considered: "컬렉션 전체 초기화 후 재인덱싱 vs 인덱싱 단위 문서 ID 스택 추적",
        solution:
          "인덱싱 시점의 문서 ID 스택을 추적하는 LIFO 기반 `!학습취소` 롤백 커맨드를 설계해 직전 학습 단위를 정밀하게 삭제했습니다.",
        outcome:
          "전체 DB 재구축 없이 운영 중 오학습 데이터를 즉시 원복할 수 있게 되었습니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "RAG 품질과 운영 안정성은 LLM 모델 자체보다 임베딩·영속화·오류 데이터 롤백 같은 검색 데이터 파이프라인이 좌우함을 체감했습니다.",
        "반복 비용이 큰 임베딩 계층과 품질이 중요한 생성 계층을 분리하는 하이브리드 설계가 실용적임을 확인했습니다.",
      ],
      limitations: [
        "순수 밀집 벡터 검색(`MiniLM`)만으로는 고유명사·코드 식별자 매칭 정밀도가 떨어질 수 있어 BM25 하이브리드 보강이 필요합니다.",
        "검색 품질(Recall@K, Faithfulness)을 정량 추적하는 자동 평가(Eval) 세트가 아직 없습니다.",
      ],
    },
    roadmap: [
      {
        phase: "Next 01 · Hybrid Search",
        title: "BM25 + Vector 하이브리드 검색 및 유사도 임계값 도입",
        detail: "고유명사·코드 키워드 정밀도를 높이고 무관한 컨텍스트 주입을 조기 차단",
      },
      {
        phase: "Next 02 · Evaluation",
        title: "RAG 검색·생성 품질 정량 평가 세트 구축",
        detail: "대표 질의셋 기준 Top-K 적중률과 근거 일치도를 측정해 파이프라인 개선 효과를 검증",
      },
      {
        phase: "Next 03 · Local Inference",
        title: "로컬 LLM 추론 연동 확장 검토",
        detail: "외부 생성 API 의존도를 선택적으로 낮출 수 있도록 로컬 추론 어댑터 인터페이스 분리",
      },
    ],
    techStackDetails: [
      { name: "Python · Discord.py", role: "비동기 이벤트 루프 기반 커맨드 라우팅 및 문서 동기화 봇 런타임" },
      { name: "Sentence-Transformers", role: "`MiniLM-L12-v2` 기반 한국어·영문 로컬 임베딩 생성" },
      { name: "ChromaDB (`PersistentClient`)", role: "디스크 영구 벡터 저장, 코사인 유사도 Top-K 검색 및 ID 기반 삭제" },
      { name: "Gemini API", role: "검색된 근거 컨텍스트를 결합한 Grounded Prompting 답변 생성" },
    ],
  },

  "nsmc-sentiment-lab": {
    participation: "Team Project (Team Lead · NLP 모델링 · Custom Transformer 구현 · 10종 통제 실험)",
    overview:
      "한국어 영화 리뷰(NSMC 199,992건)에서 사전학습 `klue/bert-base`(1.11억) 미세 조정과 PyTorch로 바닥부터 직접 구현한 경량 Post-LN Transformer(437만, A의 4.0%)를 10종 통제 실험(`E00~E09`)으로 비교한 연구입니다. Test 49,997건을 SHA-256으로 완전 격리해 최종 1회만 평가했으며, 파라미터 분해·하위 집단·신뢰도·4-헤드 어텐션 시각화로 오류 메커니즘을 규명했습니다.",
    purpose:
      "단순 정확도 경쟁을 넘어, 사전학습 대형 모델과 경량 직접 구현 모델의 성능·효율 격차가 토큰화·인코더 깊이·데이터 규모·대조 구문·확신도 과신 중 어디에서 비롯되는지 정량적으로 증명하기 위해 수행했습니다.",
    role: "Team Lead, NLP Modeling, Custom Transformer & Ablation Architecture",
    metrics: [
      { label: "Baseline A (110.6M)", value: "90.33% Test Acc" },
      { label: "Custom B (4.37M)", value: "83.24% Test Acc" },
      { label: "Efficiency", value: "25.3× Lighter · 5.6× Faster" },
    ],
    highlights: [
      "PyTorch로 Scaled Dot-Product/Multi-Head Attention(H=4), 학습 가능 위치 임베딩(64×128), Post-LN 2층 인코더 + final LayerNorm 및 Masked Mean Pooling을 직접 구현해 A 대비 4.0% 파라미터·5.6배 짧은 시간으로 Test 83.24%(Macro-F1 0.8324, 일반화 격차 0.26%p) 달성",
      "한 번에 1개 변수만 바꾼 3종 통제 실험(`E00~E09`): ① 문자 토크나이저(6.8배 경량·잘림률 3배↑ → 79.45%), ② 층 수 L=1/2/4 포화(임베딩 93.7% 편중으로 L=2 83.24% 최적), ③ 데이터 1/24(5k) 축소 시 A−B 격차 +7.09%p → +15.53%p 확대 입증",
      "Val 29,999건 심층 진단: 순수 대조·역접 접속어(n=4,492) 분리 시 A−B 격차 +6.63%p → +9.11%p 확대, 전체 오답 전수 집계로 BERT 고신뢰(≥0.9) 과신 45.31%(B 15.23%) 규명 및 4-헤드 어텐션 히트맵으로 대조 구문 실패 원인 시각화",
    ],
    problem: {
      discovered:
        "단순 정확도 숫자 비교만으로는 사전학습 모델과 경량 모델이 한국어 구문에서 왜 다르게 실패하고, 파라미터가 어디에 병목되는지 설명하기 어렵습니다.",
      painPoint:
        "토크나이저나 분할 기준이 어긋나면 공정 비교가 깨지고, 광범위 키워드나 예시 몇 건만 발췌하면 대조 문장 취약성·과신 비율이 왜곡될 수 있습니다.",
      value:
        "SHA-256 격리·파라미터 분해·순수 대조 접속어 분리·전수 오답 신뢰도·어텐션 시각화를 결합해, 실측 수치에 정직하게 맞춘 해석 체계를 완성했습니다.",
    },
    productThinking: {
      targetUser:
        "OTT·영화 플랫폼의 실시간 리뷰 감성 집계에서 높은 정확도(A)와 초경량·저지연(B) 사이의 배포 트레이드오프를 근거 기반으로 결정하려는 ML/AI 엔지니어",
      targetExperience:
        "실험 번호(`E00~E09`) 자동 집계, 임베딩/비임베딩 파라미터 분해, 길이·대조 하위 집단 및 4-헤드 어텐션 히트맵으로 모델 약점을 즉시 진단하는 재현 가능한 실험 파이프라인",
      featureCriteria:
        "Test 49,997건 SHA-256 격리(최종 1회 평가), `keep_default_na=False`·7종 텐서 무결성 검증, Colab/로컬 GPU 자동 분기 및 `FP16 AMP` 체크포인트 자동 복원을 핵심 기준으로 삼았습니다.",
    },
    architectureFlow: [
      { label: "NSMC Cleaning & SHA-256", sublabel: "Train 120K / Val 30K / Test 50K 격리" },
      { label: "Controlled Tokenizer", sublabel: "Subword 32k vs Character 2.87k" },
      { label: "Track A vs Track B", sublabel: "klue/bert-base vs Post-LN Custom" },
      { label: "3-Way Ablation (E00~E09)", sublabel: "토큰화 · 층 수(L=1/2/4) · 규모(5k/20k)" },
      { label: "Diagnostics & Attention", sublabel: "순수 대조 · 과신 전수 · 4-헤드 히트맵" },
    ],
    architecture: [
      {
        layer: "Data Integrity",
        title: "NSMC Cleaning, Duplicate Audit & SHA-256 Test Isolation",
        detail:
          "커밋 `cc0670e8` 고정, `keep_default_na=False`로 빈 문장(8건)만 제거(199,992건), `SEED=42` 8:2 층화 분할, Train–Val 중복 898행(2.99%) 투명 감사, `test_reserved.csv` SHA-256 격리",
      },
      {
        layer: "Track A (Baseline)",
        title: "`klue/bert-base` Fine-Tuning (110.62M)",
        detail:
          "12층 인코더(임베딩 22.2% / 비임베딩 77.8%) `[CLS]` 분류 헤드 전체 미세 조정 (`LR=2e-5`, Warmup 10%, EP=3, `AMP FP16` → Test 90.33%)",
      },
      {
        layer: "Track B (Custom)",
        title: "From-Scratch PyTorch Post-LN Transformer (4.37M)",
        detail:
          "Token Embedding + Learned Positional Embedding(64×128) → L층(1/2/4) Post-LN 4-헤드 인코더(`d_model=128`, `d_ff=256`, GELU) → final LayerNorm & Masked Mean Pooling → Linear 분류기 (임베딩 93.7% / 비임베딩 6.3% → Test 83.24%)",
      },
      {
        layer: "Ablation & Diagnostics",
        title: "10-Experiment Suite (`E00~E09`) & 4-Head Attention Analysis",
        detail:
          "토큰화(`E03`)·깊이(`E04~E05`)·데이터 규모(`E06~E09`) 통제 비교, 길이 5구간·순수 대조 접속어(n=4,492)·전체 오답 신뢰도 전수 집계 및 어텐션 가중치 시각화",
      },
    ],
    decisions: [
      {
        topic: "파라미터 분해와 인코더 깊이(L=2) 확정",
        considered: "인코더 층 수 확장(L=4)을 통한 경량 모델 표현력 강화",
        chosen: "총 파라미터 대비 임베딩(93.7%)·비임베딩(6.3%) 분해 후 `L=2`를 최적 균형점으로 채택",
        rationale:
          "층을 L=1→4로 4배 늘려도 비임베딩 6% 구간만 변해 총 파라미터 증가가 +9.4%에 그쳤고, 학습 시간은 2.4배 늘어난 반면 Test 정확도는 `L=2(83.24%) ≥ L=1(83.23%) > L=4(83.21%)`로 포화되었습니다.",
      },
      {
        topic: "수치–가설 정합성 교정 (순수 대조 분리 · 오답 전수 집계)",
        considered: "부정어(`안/못/없`)가 섞인 광범위 키워드 비교 및 고신뢰 예시 발췌",
        chosen: "순수 대조·역접 접속어(n=4,492) 별도 분리 + 전체 오답 2,849건 전수 신뢰도 집계",
        rationale:
          "광범위 키워드는 A−B 격차 차이가 없었으나(+6.87 vs +7.06%p) 순수 대조 접속어 분리 시 +6.63%p → +9.11%p(+2.47%p 확대)를 실증했고, BERT 오답 중 45.31%가 신뢰도 ≥0.90 과신임을 왜곡 없이 입증했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "FP16 혼합 정밀도 학습 시 패딩 마스크에 `-1e9`를 대입하면 FP16 범위(±65,504)를 초과해 `NaN`/오버플로우가 발생할 위험과 Colab GPU 백엔드 할당 제한 발생",
        cause:
          "FP16 상한이 `65,504`로 제한되어 FP32 상수 마스킹이 오버플로우를 유발하며, 10종 전체 실험 연속 실행 시 클라우드 GPU 백엔드 할당이 중단될 수 있습니다.",
        considered: "FP32 강제 캐스팅 vs `dtype` 안전 마스킹 + Colab/로컬 GPU 자동 분기 및 RNG 체크포인트 복원",
        solution:
          "어텐션 마스킹에 `torch.finfo(scores.dtype).min`과 AMP 기울기 가드를 적용하고, Colab Drive/로컬 자동 분기 구조로 로컬 RTX 4070 Ti SUPER(16GB)에서 `SEED=42` 1회 연속 실행(22분 9초)을 완료했습니다.",
        outcome:
          "NaN 발동 0회로 `E00~E09` 및 격리 Test 49,997건 평가를 완주했고, 동일 노트북이 Colab에서도 코드 수정 없이 재현됩니다.",
      },
      {
        problem:
          "중간 진단에서 '장문일수록 B가 절대 하락한다', '광범위 부정어에서 B가 대조에 약하다'는 초기 가설이 실측 숫자와 어긋나는 착시 발견",
        cause:
          "길이 61~120자까지 E02 자체 정확도는 오히려 상승(83.51%→85.81%)했고, 광범위 키워드에 단순 부정어(`안/못/없`)가 섞여 순수 역접 구문의 난이도가 희석되었습니다.",
        considered: "초기 가설 유지 vs 하위 집단 재설계 및 어텐션 가중치 직접 검증",
        solution:
          "길이 해석을 'B 자체 상승 vs A−B 상대 격차 확대(+4.52%p→+10.17%p) 및 121자+ 잘림'으로 교정하고, 순수 대조 접속어 분리(+9.11%p)와 4-헤드 어텐션 시각화로 실패 메커니즘을 확인했습니다.",
        outcome:
          "'남미 영화에 익숙하지 않겠지만 구성이 알찬 영화다.'에서 B가 `'남미'`(0.22)·`'않'`(0.08)에 묶여 `'알찬'`(0.048)을 놓치는 원인을 시각적으로 증명했습니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "사전학습 모델(A)은 저자원(5k: +15.53%p 우위)과 대조 문맥 해석에서 압도적이지만, 25배 크기와 높은 오답 과신(45.3% ≥0.9)을 동반하므로 실무 자동 제재 등에 단독 적용 시 Calibration이 필수입니다.",
        "처음부터 학습하는 경량 트랜스포머(B)는 파라미터의 93.7%가 임베딩에 집중되어 있어 단순 층 수 확장보다 적절한 서브워드 토큰화(+3.79%p)와 입력 잘림 억제가 성능을 좌우합니다.",
        "가설에 숫자를 끼워 맞추기보다 순수 대조 접속어 분리·전수 오답 신뢰도·어텐션 시각화로 정직하게 검증할 때 모델의 진짜 병목이 드러납니다.",
      ],
      limitations: [
        "공통 오답 1,810건(6.03%) 중 작품 외적 맥락·별점 노이즈 존재, Train–Val 중복 텍스트 898행(2.99%) 및 단일 시드(42) 실행, `MAX_LEN=64` 초과 장문(4.51%) 잘림 손실이 향후 개선 과제로 남습니다.",
      ],
    },
    roadmap: [
      {
        phase: "Follow-up 01 · Compact Vocab",
        title: "도메인 특화 소형 BPE 어휘 사전(V=8k~12k) 구축",
        detail: "임베딩 93.7% 편중과 저빈도 희소 어휘 문제를 완화해 경량 모델의 파라미터 효율 개선",
      },
      {
        phase: "Follow-up 02 · Calibration",
        title: "Temperature Scaling 및 Label Smoothing 적용",
        detail: "기준선 A의 고신뢰 오답 비율(45.31%)을 정확도 손실 없이 보정(ECE 개선)",
      },
      {
        phase: "Follow-up 03 · Context & Seeds",
        title: "`MAX_LEN=128` 확장 및 다중 시드 분산 검증",
        detail: "121자+ 장문 잘림 손실 해소 및 다중 시드 기반 통계적 신뢰구간 확보",
      },
    ],
    techStackDetails: [
      { name: "Python · PyTorch", role: "Scaled Dot-Product/Multi-Head Attention, Learned PE 및 Post-LN Custom Transformer 직접 구현" },
      { name: "Hugging Face · `klue/bert-base`", role: "사전학습 한국어 기준선 파인튜닝 및 32k WordPiece 통제 토크나이저" },
      { name: "FP16 AMP (`torch.amp`) · CUDA", role: "RTX 4070 Ti SUPER / Colab T4 호환 혼합 정밀도 가속, 안전 마스킹 및 RNG 체크포인트 복원" },
    ],
  },

  penbridge: {
    participation: "Solo Project (시스템 아키텍처 · 크로스플랫폼 통신 · 스트리밍)",
    overview:
      "유료 앱이나 커널 드라이버 없이 Galaxy Tab과 iPad를 Windows 120Hz 액정 타블렛·서브모니터로 연결하는 크로스플랫폼 브리지입니다. 순수 Rust 호스트(1.47 MB)에 GPU Zero-Copy 인코더, Windows Ink 주입, 내장 HTTP/WebSocket·QR Safari PWA를 통합했습니다.",
    purpose:
      "보유한 태블릿의 고주사율 화면과 스타일러스 필압을 Windows에서 저지연으로 활용하고, GPU 파이프라인부터 웹 스트리밍 폴백까지 로우레벨 시스템 난제를 해결하기 위해 개발했습니다.",
    role: "Systems Architecture & Cross-Platform Native/Web Engineering (Rust · Kotlin · Web)",
    metrics: [
      { label: "Video Pipeline", value: "DXGI 0-Copy · 120Hz NVENC" },
      { label: "Host Binary", value: "1.47 MB Pure Rust Tray" },
      { label: "Clients", value: "Android APK · iPad Safari PWA" },
    ],
    highlights: [
      "DXGI → D3D11VideoProcessor(`BGRA→NV12`) → H.264 MFT(NVIDIA/Intel/AMD 자동 매칭 + SW 폴백) GPU Zero-Copy 120fps 파이프라인",
      "32바이트 Little-Endian 프로토콜과 Win32 `CreateSyntheticPointerDevice(PT_PEN)`으로 S Pen·Apple Pencil 필압·틸트·제스처 단축키 주입",
      "순수 Rust HTTP/WebSocket 브리지(`:7881`)와 내장 QR로 iPad Safari 무설치 PWA(`WebCodecs` + 배칭 `ManagedMediaSource` fMP4) 및 Android 3단계 자동 탐색 지원",
    ],
    problem: {
      discovered:
        "기존 태블릿 확장 모니터 앱은 유료 구독이나 불안정한 가상 드라이버·iPad 사이드로딩 같은 높은 설치 장벽이 있었습니다.",
      painPoint:
        "120Hz 영상과 240Hz+ 필압 입력을 동시에 처리할 때 CPU 복사, GC 스터터, 듀얼 GPU/모니터 좌표 충돌, HTTP LAN 브라우저 디코더 제약이 복합 발생했습니다.",
      value:
        "GC 없는 경량 Rust 호스트와 User-Mode Windows Ink, 무설치 Safari PWA를 결합하면 설치 부담 없는 저지연 브리지를 구현할 수 있었습니다.",
    },
    productThinking: {
      targetUser:
        "추가 액정 타블렛 구매나 유료 구독 없이 기존 Galaxy Tab/iPad를 Windows 필압 타블렛으로 쓰려는 사용자",
      targetExperience:
        "트레이 앱 실행 후 Android는 자동 탐색, iPad는 QR 스캔 한 번으로 즉시 연결되어 클립스튜디오·원노트에서 바로 필압이 동작하는 Zero-Config 경험",
      featureCriteria:
        "저지연(GPU Zero-Copy · 32B 프레이밍), 설치 마찰 제거(커널 드라이버 배제 · 무설치 PWA), 이기종 PC 호환성(HW 매칭 + SW 폴백)을 최우선으로 삼았습니다.",
    },
    architectureFlow: [
      { label: "DXGI Capture", sublabel: "VRAM BGRA 프레임 획득" },
      { label: "D3D11 + H.264 MFT", sublabel: "NV12 변환 · NVENC/HW/SW 인코딩" },
      { label: "TCP :7879 / WS :7881", sublabel: "Annex-B · fMP4 스트림 & QR 브리지" },
      { label: "Android / iPad PWA", sublabel: "MediaCodec · WebCodecs/MSE 디코딩" },
      { label: "32B Binary → Win Ink", sublabel: "SM_XVIRTUALSCREEN 보정 · PT_PEN 주입" },
    ],
    architecture: [
      {
        layer: "GPU Capture & Encode",
        title: "DXGI Desktop Duplication → D3D11VideoProcessor → HW/SW H.264 MFT",
        detail:
          "VRAM 내 `NV12` 링 버퍼 변환 후 B-프레임 없는 저지연 CBR(`AVLowLatencyMode`) H.264 스트림을 TCP `:7879`로 송출 (비지원 노트북은 Staging SW MFT 폴백)",
      },
      {
        layer: "Stylus & Shortcuts",
        title: "32-Byte Binary Framing → Windows Ink (`PT_PEN`) & `SendInput`",
        detail:
          "Android `MotionEvent.historySize` 및 브라우저 `getCoalescedEvents()` 샘플을 `SM_XVIRTUALSCREEN` 보정 후 Windows Ink 필압·틸트·단축키로 주입",
      },
      {
        layer: "Zero-Config Discovery & Web Bridge",
        title: "ADB / UDP `:7880` Resolver + Pure Rust HTTP/WebSocket (`:7881`) & QR",
        detail:
          "Android는 ADB → USB 테더링 → LAN 3단계 탐색, iPad·브라우저는 트레이 QR 스캔으로 앱 설치 없이 즉시 연결",
      },
      {
        layer: "Clients & Packaging",
        title: "Kotlin `MediaCodec` · iPad Safari PWA · 1.47 MB Win32 Tray App",
        detail:
          "안드로이드 `SurfaceView`, 브라우저 2단계 디코더(`WebCodecs` / 배칭 fMP4 MSE), 콘솔 없는 Windows 트레이 앱(`.exe`) 단일 저장소 패키징",
      },
    ],
    decisions: [
      {
        topic: "커널 드라이버 개발 vs User-Mode 네이티브 조합",
        considered: "커스텀 UMDF2 가상 디스플레이 + KMDF Virtual HID 펜 드라이버 직접 구현",
        chosen: "Win32 `CreateSyntheticPointerDevice(PT_PEN)` + 오픈소스 `Virtual-Display-Driver` 연동",
        rationale:
          "커널 드라이버의 EV 코드 서명·WHQL 인증 비용과 BSOD 리스크를 피하면서도 클립스튜디오·원노트 실사용 완성도를 확보했습니다.",
      },
      {
        topic: "호스트 런타임 및 UI 아키텍처",
        considered: "C#(.NET) 또는 Tauri/Electron 웹뷰 기반 데스크톱 호스트",
        chosen: "GC 없는 순수 Rust(`windows-rs`) 코어 + 내장 HTTP/WebSocket + Win32 트레이(`PenBridge.exe`)",
        rationale:
          "120Hz 캡처와 240Hz+ 펜 루프에서 GC 스터터를 차단하고, 단일 1.47 MB 바이너리에 트레이·인코더·웹 브리지를 모두 내장했습니다.",
      },
      {
        topic: "iPadOS 지원 전략 (사이드로딩 vs 무설치 웹)",
        considered: "Swift `.ipa` + `usbmuxd` + Sideloadly/AltStore 7일 재서명 배포",
        chosen: "호스트 내장 HTTP/WebSocket 브리지 + QR 스캔 Safari PWA (`WebCodecs` / `ManagedMediaSource` fMP4)",
        rationale:
          "사이드로딩과 7일 갱신 장벽을 없애고, QR 스캔 한 번으로 Safari에서 Apple Pencil 필압과 H.264 디코딩이 즉시 동작하게 설계했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "듀얼 GPU(Ryzen 내장 Radeon + RTX 4070 Ti SUPER)에서 `MFTEnumEx` 첫 인코더(`AMDh264Encoder`)가 NVIDIA `ID3D11Device` 바인딩을 `E_FAIL (0x80004005)`로 거부하고, 백그라운드 세션에서 DXGI `DuplicateOutput`이 `E_ACCESSDENIED`를 반환하는 문제",
        cause:
          "열거된 첫 하드웨어 MFT와 현재 D3D11 어댑터 벤더가 불일치하고, 캡처 스레드가 활성 입력 데스크톱 컨텍스트에 연결되지 않았습니다.",
        considered: "특정 GPU 벤더 하드코딩 vs 전체 MFT 순회 어댑터 자동 매칭 및 SW 폴백",
        solution:
          "`OpenInputDesktop`/`SetThreadDesktop`으로 활성 입력 데스크톱에 연결(GDI→NVENC 폴백 포함)하고, 모든 H.264 MFT 후보를 순회해 일치하는 어댑터를 자동 선택(미지원 노트북은 Staging SW MFT 폴백)했습니다.",
        outcome:
          "듀얼 GPU 데스크탑과 내장 그래픽 노트북 모두에서 안정적인 캡처·인코딩 초기화를 달성했습니다.",
      },
      {
        problem:
          "주 모니터(`0..2560`) 왼쪽에 보조 모니터(`-2560..0`)를 둔 듀얼 QHD 환경에서 `InjectSyntheticPointerInput` 좌표가 뒤바뀌고 음수 좌표가 우측 끝으로 클램핑되는 현상",
        cause:
          "Windows 가상 데스크톱은 좌측 보조 모니터를 음수 좌표로 표현하지만, `InjectSyntheticPointerInput`은 가상 데스크톱 좌상단 기준 0-기반 좌표와 DPI 인식을 요구합니다.",
        considered: "주 모니터 단독 제한 vs DPI 인식 활성화 + 가상 데스크톱 원점 오프셋 보정",
        solution:
          "`PER_MONITOR_AWARE_V2` DPI 인식을 활성화하고 `x - SM_XVIRTUALSCREEN`, `y - SM_YVIRTUALSCREEN` 오프셋 보정을 적용했습니다.",
        outcome:
          "음수 좌표 보조 모니터에서도 실시간 모니터 전환(`M1/2 ⇄`)과 1:1 스타일러스 매핑이 동작했습니다.",
      },
      {
        problem:
          "HTTP LAN 환경에서 `WebCodecs` 비활성화 후 폴백된 MSE fMP4 플레이어가 120fps 개별 `appendBuffer` 호출 중 P-프레임 드랍, 잦은 강제 시크, 500ms 하트비트 간격으로 끊기는 현상",
        cause:
          "고주사율 프레임마다 개별 `appendBuffer`를 호출해 큐 경합과 참조 P-프레임 누락이 발생했고, 강제 시크가 버퍼를 반복 플러시했습니다.",
        considered: "HTTPS 인증서 수동 설치 강제 vs HTTP LAN 호환 배칭 MSE + `playbackRate` 추격 최적화",
        solution:
          "대기 중인 fMP4 세그먼트를 1회 `appendBuffer`로 일괄 배칭하고, 강제 시크 대신 `playbackRate`(1.08x~1.25x) 추격·50ms 캡핑·B-프레임 0 설정을 적용했습니다.",
        outcome:
          "HTTPS 인증서 설치 없이 일반 HTTP LAN의 iPad Safari에서도 매끄러운 실시간 스트리밍을 확보했습니다.",
      },
      {
        problem:
          "Android `Socket`의 `connect()` 이전 `tcpNoDelay = true` 예외 및 클립스튜디오에서 Windows Ink 필압이 마우스 클릭으로 강등되는 문제",
        cause:
          "연결 전 소켓 옵션 설정 오류와, `DOWN` 직전 `INRANGE` 호버 전이 및 버튼 플래그 시퀀스 누락이 원인이었습니다.",
        considered: "마우스 에뮬레이션 유지 vs Windows Ink 상태 머신 규격 준수",
        solution:
          "`connect()` 직후 소켓 옵션을 적용하고 `POINTER_FLAG_FIRSTBUTTON`·`ButtonChangeType` 및 `INRANGE` 호버 전이를 보강했습니다.",
        outcome:
          "클립스튜디오(`Tablet PC` 모드)에서 정상 필압과 지우개 입력을 검증했습니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "저지연 시스템에서는 OS 경계(DPI, 가상 데스크톱 원점, 데스크톱 세션, 브라우저 보안 컨텍스트) 규격을 정확히 맞추는 것이 체감 품질을 결정합니다.",
        "네이티브 앱과 무설치 PWA 클라이언트를 단일 호스트 브리지로 통합해 플랫폼 진입 장벽을 크게 낮추는 설계를 경험했습니다.",
      ],
      limitations: [
        "TCP 스트리밍은 유선/로컬 LAN에서 안정적이지만 패킷 손실이 잦은 혼잡 Wi-Fi에서는 Head-of-Line Blocking 지연이 생길 수 있습니다.",
        "User-Mode `PT_PEN` 주입은 Windows UIPI 정책상 관리자 권한(UAC) 창 위에서는 입력이 제한될 수 있습니다.",
      ],
    },
    roadmap: [
      {
        phase: "Next 01 · Virtual Display",
        title: "16:10 전용 가상 모니터 원클릭 토글 내장",
        detail: "`Virtual-Display-Driver` 프리셋(`2800×1752 @ 120Hz`)을 트레이 메뉴에서 직접 토글",
      },
      {
        phase: "Next 02 · Gestures & Stylus",
        title: "멀티터치 핀치 줌·회전 및 사이드 버튼 매핑",
        detail: "두 손가락 핀치 줌·팬 제스처와 스타일러스 버튼의 앱별 단축키 설정 추가",
      },
      {
        phase: "Next 03 · Codec & Transport",
        title: "HEVC(H.265) 10-bit 및 Wi-Fi 적응형 비트레이트",
        detail: "무선 대역폭 변화 대응 동적 비트레이트 튜닝 및 HEVC 4:4:4 / 10-bit 확장",
      },
    ],
    techStackDetails: [
      { name: "Rust (`windows-rs`)", role: "GC 없는 1.47 MB Windows 트레이 호스트, GPU 캡처/인코딩 및 내장 HTTP/WebSocket 서버" },
      { name: "Win32 / DXGI · NVENC MFT", role: "VRAM Zero-Copy 화면 캡처, `BGRA→NV12` 변환 및 저지연 H.264 하드웨어/SW 인코딩" },
      { name: "Windows Ink (`PT_PEN`)", role: "32바이트 스타일러스 패킷을 필압·틸트·호버가 포함된 OS 네이티브 펜 입력으로 주입" },
      { name: "Kotlin · Android `MediaCodec`", role: "Android 저지연 하드웨어 H.264 디코딩, S Pen 고빈도 샘플 추출 및 3단계 자동 탐색" },
      { name: "WebCodecs / MSE · WebSocket", role: "iPad Safari 무설치 PWA 실시간 디코딩(배칭 fMP4 폴백 포함) 및 Apple Pencil 전송" },
    ],
  },

  "chan-fridge": {
    participation: "Solo Project (기획 · 디자인 · 개발 · 배포)",
    overview:
      "한 줄 자연어 입력으로 식재료·소비기한(D-day)을 등록하고, 소비·폐기 후 장보기 리스트로 이어지는 생활 순환을 지원하는 129 kB Local-First 모바일 PWA입니다.",
    purpose:
      "1~2인 가구의 식재료 폐기를 줄이기 위해 주방·마트에서 오프라인으로 즉시 동작하고 기기 캘린더(`.ics`) 알림까지 연결되는 경량 도구를 만들었습니다.",
    role: "Product Design, Brand Identity & Frontend Architecture",
    metrics: [
      { label: "Quick Parser", value: "0ms Korean NL Engine" },
      { label: "Storage Layer", value: "Repository + LocalStorage" },
      { label: "Bundle Size", value: "129 kB First Load JS" },
    ],
    highlights: [
      '"삼겹살 냉동 3팩 14일", "두부 2모 내일" 등 자연어 한 줄에서 재료·수량·보관위치·소비기한을 0ms 추출하는 파서 구현',
      "보관→소비/폐기(Undo)→장보기 담기→일괄 재등록 순환 UX, 월간 소비율 리포트, JSON 백업/복원 구축",
      "커스텀 오프라인 Service Worker, Anti-FOUC 3모드 다크 UI 및 RFC 5545 `.ics` 캘린더 알림 내보내기 구현",
    ],
    problem: {
      discovered:
        "1~2인 가구에서는 냉장고 안쪽 식재료의 소비기한을 놓쳐 버리는 일이 잦지만, 기존 앱은 품목 등록이 번거로워 손이 잘 가지 않았습니다.",
      painPoint:
        "지하 마트·주방의 오프라인 환경에서도 즉시 열려야 했고, 별도 푸시 서버 없이 소비기한 알림을 받을 수단이 필요했습니다.",
      value:
        "한 줄 입력, 소비→장보기 순환 루프, 기기 기본 캘린더(`.ics`)를 결합하면 가벼운 PWA만으로 낭비를 줄일 수 있었습니다.",
    },
    productThinking: {
      targetUser:
        "식재료 소비기한과 장보기 목록을 스마트폰에서 빠르게 관리하려는 자취생·1~2인 가구",
      targetExperience:
        "3초 한 줄 등록 → D-day 신호 확인 → 소비/폐기 토스트 원탭 장보기 담기 → 장본 뒤 일괄 재등록으로 이어지는 순환 흐름",
      featureCriteria:
        "무로그인 즉시 실행, 오프라인 셸 캐싱, 스키마 하위 호환성, 서버 없는 `.ics` 알림을 MVP 핵심 기준으로 삼았습니다.",
    },
    architectureFlow: [
      { label: "One-Line Parser", sublabel: "위치 · 날짜 · 수량 0ms 추출" },
      { label: "FridgeRepository", sublabel: "Promise 인터페이스 + 스키마 정규화" },
      { label: "Shopping Cycle", sublabel: "소비/폐기(Undo) ↔ 장보기 일괄 등록" },
      { label: "RFC 5545 .ics", sublabel: "하루 전 09:00 VALARM 캘린더 연동" },
      { label: "Custom sw.js", sublabel: "오프라인 앱 셸 캐싱 (129 kB)" },
    ],
    architecture: [
      {
        layer: "Quick Parser",
        title: "Korean Natural-Language Rule Engine",
        detail:
          "보관위치(냉장/냉동/실온) → 절대·상대 날짜(`YYYY-MM-DD`·내일·N일) → 수량·단위(`3팩`·`2모`) 순차 추출 및 기본값 자동 보정",
      },
      {
        layer: "Data Layer",
        title: "`FridgeRepository` → LocalStorage Adapter",
        detail:
          "Promise 기반 Repository 인터페이스로 영속 계층을 분리해 오프라인 CRUD와 하위 호환 스키마 정규화, 추후 DB 교체 대비",
      },
      {
        layer: "Core Loop & ICS",
        title: "Shopping Cycle & RFC 5545 Calendar Export",
        detail:
          "소비·폐기 토스트에서 장보기 목록으로 연결하고, 임박 재료 일정을 하루 전 오전 9시 `VALARM` 포함 `.ics`로 내보내기",
      },
      {
        layer: "PWA & Theme",
        title: "Offline Service Worker & Anti-FOUC Dark Mode",
        detail:
          "정적 앱 셸 캐싱으로 비행기 모드 동작 지원 및 인라인 테마 초기화 스크립트로 다크/라이트 깜빡임 차단",
      },
    ],
    decisions: [
      {
        topic: "초기 MVP 영속화 및 백엔드 전략",
        considered: "초기부터 인증·중앙 DB 서버 및 Web Push 서버 운영",
        chosen: "Repository 패턴 + LocalStorage + JSON 백업 + 클라이언트 `.ics` 알림",
        rationale:
          "설치 즉시 마트·주방에서 오프라인으로 쓰는 속도를 우선하고, 비동기 Repository 인터페이스로 향후 클라우드 동기화 확장을 열어두었습니다.",
      },
      {
        topic: "PWA 캐싱 구성 방식",
        considered: "빌드 플러그인 기반 Workbox/Serwist 번들링",
        chosen: "표준 Web App Manifest + 경량 커스텀 Service Worker (`sw.js`)",
        rationale:
          "Next.js 15 App Router 환경에서 플러그인 호환 이슈를 배제하고 Network-First 및 Stale-While-Revalidate 정책을 명료하게 제어했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "`new Date('YYYY-MM-DD')`의 UTC 자정 파싱으로 KST(+09:00) D-day가 하루 어긋나거나 SSR/CSR 하이드레이션 불일치가 발생하는 문제",
        cause:
          "ISO 날짜 문자열의 UTC 파싱 규칙과 서버(UTC)·클라이언트(KST) 기준 날짜 차이로 오전 시간대 D-day가 어긋났습니다.",
        considered: "외부 날짜 라이브러리 도입 vs 로컬 정수 기반 날짜 유틸 및 클라이언트 마운트 분리",
        solution:
          "로컬 연·월·일 정수 기반 `parseDateKey` / `startOfLocalDay` 유틸로 타임존 오차를 차단하고 마운트 이후 스토리지를 하이드레이션했습니다.",
        outcome:
          "시간대와 무관하게 일관된 D-day 계산과 하이드레이션 경고 0건을 확보했습니다.",
      },
      {
        problem:
          "구버전 저장 데이터에 v1.1 신규 필드(`quantity`, `isOpened`, 장보기 목록)가 없어 런타임 오류가 발생할 위험",
        cause:
          "LocalStorage JSON은 서버 DB처럼 일괄 마이그레이션을 돌릴 수 없습니다.",
        considered: "버전 불일치 시 스토리지 초기화 vs 읽기 경계 스키마 정규화 계층 도입",
        solution:
          "로드 및 JSON 백업 복원 경로에 `normalizeItem` / `normalizeShopping` 정규화 계층을 도입했습니다.",
        outcome:
          "기존 사용자 데이터 손실 없이 v1.1 신규 필드를 하위 호환으로 확장했습니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "로컬 저장소 기반 앱이라도 읽기 경계에 스키마 정규화 계층을 두어야 기능 확장 시 기존 사용자를 깨뜨리지 않습니다.",
        "UTC/KST 타임존 차이는 SSR/CSR 혼합 환경에서 하이드레이션 버그로 직결되므로 로컬 날짜 정규화가 필수임을 확인했습니다.",
      ],
      limitations: [
        "`.ics` 알림은 사용자가 내보내기를 한 번 실행해야 캘린더에 등록되는 반자동 구조입니다.",
        "2인 이상 공유 냉장고 실시간 동기화는 추후 백엔드 Repository 어댑터 연동이 필요합니다.",
      ],
    },
    roadmap: [
      {
        phase: "Next 01 · Cloud Sync",
        title: "가족·룸메이트 공유 냉장고 (`SupabaseRepository`)",
        detail: "분리된 `FridgeRepository`에 백엔드 어댑터를 연결해 2인 이상 가구 실시간 동기화 지원",
      },
      {
        phase: "Next 02 · AI Recipe",
        title: "임박 재료 기반 AI 자취 메뉴 추천",
        detail: "D-3 이내 임박 재료 선별 후 조리 가능한 레시피와 부족 재료 장보기 원클릭 연동",
      },
      {
        phase: "Next 03 · Vision OCR",
        title: "마트 영수증 촬영 일괄 등록",
        detail: "영수증 사진에서 구매 식재료와 예상 소비기한을 추출해 확인 후 일괄 등록",
      },
    ],
    techStackDetails: [
      { name: "Next.js 15 · TypeScript", role: "129 kB 경량 모바일 퍼스트 UI, 자연어 파서 및 Repository 타입 계약" },
      { name: "Service Worker · PWA", role: "Network-First / Stale-While-Revalidate 오프라인 앱 셸 캐싱" },
      { name: "RFC 5545 ICS", role: "푸시 서버 없이 기기 기본 캘린더에 소비기한 전날 09:00 알림 등록" },
    ],
  },

  "cafe-de-receipt": {
    participation: "Solo Project (기획 · 에디토리얼 UI · Web Audio 엔지니어링)",
    overview:
      "Web Audio API 3트랙 앰비언트 믹서와 아날로그 감열지 영수증 프린터를 결합한 100% 클라이언트 완결형 집중 웹 앱입니다. 오늘의 집중 목표나 짧은 편지를 2배수 고해상도 PNG 영수증으로 소장할 수 있습니다.",
    purpose:
      "로그인이나 외부 API 없이 접속 즉시 부드러운 백색소음을 조합하고, 감각적인 출력 경험으로 집중의 시작을 기록하는 정적 웹 앱을 구현하기 위해 제작했습니다.",
    role: "Product Design, Frontend & Audio Engineering",
    metrics: [
      { label: "Architecture", value: "100% Client-Side" },
      { label: "Audio Engine", value: "Web Audio Node Graph" },
      { label: "Export Output", value: "2x High-DPI PNG" },
    ],
    highlights: [
      "Web Audio API 3트랙 독립 `GainNode` 그래프 및 지수 감쇠(`setTargetAtTime`) 무잡음 크로스페이드",
      "Paper & Sunlight 에디토리얼 리디자인: 출력 대기 트레이, 하단 플로팅 사운드 독, 슬라이드오버 Archive(ALL/FOCUS/LETTER)",
      "Focus Goal / Café Letter 독립 초안 보존, CSS `clip-path` 출력 모션 및 `data-html2canvas-ignore` 2x PNG 내보내기",
    ],
    problem: {
      discovered:
        "기존 집중용 백색소음 사이트들은 광고·로그인 유도나 경직된 UI로 작업 시작 전 몰입을 깨는 경우가 많았습니다.",
      painPoint:
        "단순 `<audio>` 볼륨 제어는 모바일 제약과 급조작 시 팝핑 잡음이 나고, 사전 미리보기 UI는 출력 특유의 기대감을 약화시켰습니다.",
      value:
        "Zero-Backend Web Audio 그래프와 대기 트레이 출력 UX를 결합해 기능적 집중 도구에 정서적 몰입감을 더했습니다.",
    },
    productThinking: {
      targetUser:
        "작업 전 카페 백색소음을 빠르게 조합하고, 오늘의 목표나 짧은 기록을 영수증 이미지로 남기고 싶은 사용자",
      targetExperience:
        "1초 진입 → 3트랙 사운드 무잡음 믹싱 → 작성 후 프린터 슬롯에서 감열지가 출력되는 아날로그 감성 경험",
      featureCriteria:
        "무잡음 오디오 보간, Focus/Letter 독립 초안, 편집 UI가 제외된 2배수 PNG 소장 품질을 핵심 기준으로 삼았습니다.",
    },
    architectureFlow: [
      { label: "3-Track Audio", sublabel: "Rain · Drip · Cafe 소스" },
      { label: "Web Audio GainNode", sublabel: "`setTargetAtTime` 무잡음 보간" },
      { label: "Dual Mode Composer", sublabel: "Focus Goal / Café Letter 초안 분리" },
      { label: "CSS clip-path Printer", sublabel: "대기 트레이 감열지 출력 모션" },
      { label: "html2canvas & Archive", sublabel: "2x PNG 내보내기 · localStorage 보관" },
    ],
    architecture: [
      {
        layer: "Audio Graph",
        title: "`MediaElementSource` → `GainNode` → `Destination`",
        detail:
          "빗소리·드립 커피·카페 소음 3트랙에 독립 `GainNode`를 연결하고 프리셋 전환 시 `setTargetAtTime`으로 보간",
      },
      {
        layer: "Workspace & Archive",
        title: "Dual Mode Composer & Slide-over Archive",
        detail:
          "Focus Goal과 Café Letter 초안을 독립 관리하며 출력 대기 트레이와 `localStorage` 필터링 보관함 제공",
      },
      {
        layer: "Visual Output",
        title: "CSS `clip-path` Receipt & `html2canvas`",
        detail:
          "감열지 출력 모션을 CSS `clip-path`로 구현하고 삭제 UI를 제외한 영수증 노드만 2배수 PNG로 래스터라이징",
      },
    ],
    decisions: [
      {
        topic: "오디오 제어 방식",
        considered: "HTML5 `<audio>` 요소의 단순 `volume` 속성 제어",
        chosen: "Web Audio API `AudioContext` + `GainNode` 그래프",
        rationale:
          "모바일 제약을 회피하고 `setTargetAtTime` 보간으로 아날로그 믹서 수준의 무잡음 사운드 전환을 구현했습니다.",
      },
      {
        topic: "에디토리얼 UX 리디자인 (Paper & Sunlight)",
        considered: "다크 2단 카드 레이아웃과 사전 실시간 프리뷰 노출",
        chosen: "출력 대기 페이퍼 트레이 + 플로팅 오디오 독 + 슬라이드오버 Archive",
        rationale:
          "인쇄 전 영수증을 숨겨 출력 기대감을 살리고, 오디오 조작부와 보관함을 작성 흐름에서 분리했습니다.",
      },
      {
        topic: "클라이언트 완결형 구조",
        considered: "서버 측 렌더링 및 세션 저장 API",
        chosen: "Zero-Backend 정적 웹 아키텍처 + `localStorage`",
        rationale:
          "로그인 마찰 없이 접속 즉시 집중을 시작하는 사용성과 안정적인 정적 배포 효율을 우선했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "볼륨 슬라이더 급조작 또는 음소거 전환 시 파형 불연속으로 팝핑(Clicking) 잡음 발생",
        cause:
          "게인 값 즉시 대입 시 오디오 샘플 파형이 급락해 고주파 클릭 노이즈가 생깁니다.",
        considered: "JS `requestAnimationFrame` 수동 보간 vs 오디오 스레드 `setTargetAtTime` 지수 감쇠",
        solution:
          "`gain.setTargetAtTime` 지수 감쇠 보간을 모든 볼륨·프리셋 전환 경로에 적용했습니다.",
        outcome:
          "슬라이더 급조작과 프리셋 전환 모두에서 매끄러운 아날로그 페이드 품질을 확보했습니다.",
      },
      {
        problem:
          "브라우저 Autoplay Policy로 초기 재생이 차단되고 페이지 이탈 시 오디오 컨텍스트가 잔류하는 문제",
        cause:
          "첫 사용자 제스처 이전 `AudioContext`가 `suspended` 상태이며, 명시적 종료 없이는 SPA 전환 후에도 오디오 리소스가 남습니다.",
        considered: "자동 재생 재시도 루프 vs 제스처 `resume()` 및 언마운트 `close()` 생명주기 관리",
        solution:
          "첫 사용자 제스처 시 `AudioContext.resume()`을 호출하고 언마운트 시 `ctx.close()`로 정리했습니다.",
        outcome:
          "브라우저 정책을 준수하며 리소스 누수 없는 안정적인 재생 생명주기를 확보했습니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "Web Audio API 활용 시 기능 구현만큼 오디오 스레드 보간과 컨텍스트 생명주기 정리가 품질을 가른다는 점을 배웠습니다.",
        "대기 트레이·플로팅 독 분리처럼 정보 배치만으로도 같은 기능의 체감 몰입도가 크게 달라짐을 확인했습니다.",
      ],
      limitations: [
        "클라이언트 `localStorage` 전용 구조이므로 기기 간 영수증 보관함 동기화는 지원하지 않습니다.",
      ],
    },
    techStackDetails: [
      { name: "Next.js 14 · TypeScript", role: "Zero-Backend 정적 앱 구조 및 Focus/Letter 상태 관리" },
      { name: "Web Audio API", role: "3트랙 `GainNode` 믹싱 그래프 및 `setTargetAtTime` 무잡음 크로스페이드" },
      { name: "Tailwind CSS · `clip-path`", role: "Paper & Sunlight 에디토리얼 UI 및 감열지 출력 애니메이션" },
      { name: "html2canvas", role: "`data-html2canvas-ignore` 적용 2x High-DPI 영수증 PNG 내보내기" },
    ],
  },

  "bowone-portfolio": {
    participation: "Collaboration (초기 아키텍처 · 데이터 마이그레이션 · 보안 리뷰 전담)",
    overview:
      "멀티미디어 아티스트(BOWONE)와의 협업 포트폴리오 리뉴얼 프로젝트입니다. 270+ 비정형 미디어 자산을 정규화 JSON 스키마로 마이그레이션하고, 자율 운영 가능한 CI/CD와 보안 경계를 인수인계했습니다.",
    purpose:
      "방대한 시각 작업물을 안정적으로 서빙하고, 협업자가 개발자 의존 없이 스스로 작품과 UI·CMS를 확장할 수 있는 기반을 구축하기 위해 진행했습니다.",
    role: "Initial Architecture, Data Migration & Security Review",
    credits: "Editorial UI/UX & CMS Implementation by BOWONE",
    metrics: [
      { label: "Migrated Assets", value: "270+ Media Items" },
      { label: "Collaboration", value: "Architecture & Handoff" },
      { label: "Security Scope", value: "Repo Split & OAuth Audit" },
    ],
    highlights: [
      "270여 개 기존 미디어 자산과 메타데이터를 정규화된 JSON 스키마로 마이그레이션",
      "GitHub–Vercel CI/CD 파이프라인 및 비개발자 인수인계 가이드 구축으로 협업자의 자율적 UI/CMS 확장 지원",
      "퍼블릭/프라이빗 레포지토리 분리 구조 설계 및 OAuth 세션 가드·리다이렉트 보안 취약점 점검",
    ],
    problem: {
      discovered:
        "270여 개 이상의 작품 미디어가 일관된 스키마 없이 관리되어 작품 추가와 리뉴얼 비용이 컸습니다.",
      painPoint:
        "개발자 전담 유지보수는 작품 업데이트 병목을 만들었고, 관리자 CMS 확장 과정에서 퍼블릭 레포 노출과 리다이렉트 취약점이 발견되었습니다.",
      value:
        "데이터 스키마·배포·보안 경계를 먼저 단단히 인수인계하면 협업자가 자율적으로 확장하는 자생적 구조를 만들 수 있었습니다.",
    },
    productThinking: {
      targetUser:
        "작품을 지속적으로 업데이트하고 에디토리얼 UI를 직접 다듬는 아티스트(BOWONE) 및 포트폴리오 방문자",
      targetExperience:
        "대용량 시각 자산에서도 레이아웃 흔들림 없는 탐색 경험과 아티스트 스스로 안전하게 배포하는 운영 경험",
      featureCriteria:
        "타입 안전한 데이터 정규화, 비개발자 친화적 CI/CD 인수인계, 인증·리다이렉트 보안 검증을 담당 범위의 최우선 기준으로 삼았습니다.",
    },
    architectureFlow: [
      { label: "270+ Legacy Assets", sublabel: "비정형 미디어/메타데이터 수집" },
      { label: "Normalized Schema", sublabel: "일관된 타입 JSON 구조화" },
      { label: "Next.js Core", sublabel: "CLS 방지 반응형 그리드 스캐폴딩" },
      { label: "Security Audit", sublabel: "Public/Private 분리 · Redirect 검증" },
      { label: "CI/CD Handoff", sublabel: "Vercel 자동 배포 · 협업자 자율 확장" },
    ],
    architecture: [
      {
        layer: "Data Layer",
        title: "Normalized Artwork JSON Schema",
        detail:
          "270+ 작품의 카테고리·미디어 경로·크레딧·연도를 일관된 타입 스키마로 구조화",
      },
      {
        layer: "Frontend Core",
        title: "Next.js App Router + Responsive Grid",
        detail:
          "대용량 시각 작업물 환경에서도 레이아웃 시프트 없이 탐색 가능한 컴포넌트 스캐폴딩",
      },
      {
        layer: "Security & Ops",
        title: "Public/Private Repo Split & Vercel CI/CD",
        detail:
          "민감 운영 로직 분리, OAuth 세션 가드 및 리다이렉트 취약점 검증, 자동 배포 파이프라인 구축",
      },
    ],
    decisions: [
      {
        topic: "협업자 인수인계 구조",
        considered: "개발자 전담 유지보수 구조",
        chosen: "정규화 JSON 스키마 + 자동 배포 CI/CD + 단계별 운영 가이드",
        rationale:
          "아티스트가 작품 추가마다 개발자를 기다리지 않고 스스로 콘텐츠와 에디토리얼 UI를 확장할 수 있는 자생적 구조를 설계했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "관리자 CMS 인증 흐름에서 비정상 리다이렉트 파라미터와 퍼블릭 레포 노출 시 보안 설정 유출 위험 발견",
        cause:
          "리다이렉트 대상 검증이 미흡하면 외부 URL 이동(Open Redirect)이 가능하고, 공개 레포에 운영 로직이 혼재하면 민감 구조가 노출됩니다.",
        considered: "단순 경로 prefix 확인 vs 레포 경계 분리 + 내부 허용 경로 검증 및 세션 가드 보강",
        solution:
          "퍼블릭/프라이빗 레포지토리 경계를 재설계하고, 인증 세션 가드와 허용된 내부 경로만 통과시키는 리다이렉트 검증 로직을 적용했습니다.",
        outcome:
          "보안 경계를 분리한 상태에서 협업자의 CMS 운영 안정성을 높였습니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "협업에서는 모든 영역을 쥐고 있기보다 협업자가 자율 확장할 수 있는 스키마와 배포·보안 가드레일을 남기는 것이 장기적 가치를 만듭니다.",
        "리다이렉트 검증과 레포 공개 경계 같은 보안 기본기를 실제 운영 관점에서 점검하는 경험을 쌓았습니다.",
      ],
      limitations: [
        "초기 아키텍처와 인수인계 이후 최종 UI/UX 및 CMS 고도화는 협업자가 주도하여 운영 중입니다.",
      ],
    },
    techStackDetails: [
      { name: "Next.js · TypeScript", role: "초기 App Router 스캐폴딩 및 270+ 작품 정규화 스키마 타입 정의" },
      { name: "Tailwind CSS", role: "대용량 미디어 탐색을 위한 반응형 그리드 기반 스타일링" },
      { name: "GitHub · Vercel CI/CD", role: "Public/Private 레포 분리 기반 자동 배포 및 협업자 인수인계 파이프라인" },
    ],
  },

  "exam-hub": {
    participation: "Solo Project (기획 · UI/UX · 프론트엔드 구현)",
    overview:
      "PDF와 필기에 흩어진 전공 시험 예상 문제를 타입 안전 구조로 모델링하고, 즉시 채점·셔플·오답 집중 복습을 제공하는 무로그인 웹 퀴즈 플랫폼입니다.",
    purpose:
      "시험 직전 통학·이동 중에도 링크만 열면 바로 문제를 풀고, 틀린 문항만 자동으로 모아 개념 중심으로 회독하기 위해 개발했습니다.",
    role: "Product Planning, UI/UX & Frontend Engineering",
    metrics: [
      { label: "Core Loop", value: "Quiz → Mistake Note → Retry" },
      { label: "Quiz Modes", value: "MCQ · OX · Calc · Essay" },
      { label: "Deployment", value: "Next.js 15 Static (Vercel)" },
    ],
    highlights: [
      "기존 과목별 개별 HTML 파일(v1)을 Next.js App Router 통합 구조(v2)로 전환하고 기존 파일을 archive로 분리해 유지보수 일원화",
      "과목별 출제 유형에 맞춘 4종 풀이 모드(4지선다 · 함정 OX · 수식 계산 입력 · 서술형 키워드 자가채점)와 시험 직전 1장 치트시트 모달 구성",
      "동일한 과목 데이터셋에서 웹 퀴즈와 태블릿 필기·인쇄용 A4 학습 PDF 문제집을 함께 생성해 활용",
    ],
    problem: {
      discovered:
        "전공 시험 대비 시 PDF·노트에 흩어진 문제를 반복 풀이하고 오답만 추려내는 수작업 비용이 컸습니다.",
      painPoint:
        "고정된 순서의 문제집을 회독하면 개념을 이해하기보다 문제 순서와 보기 위치를 암기하게 되었습니다.",
      value:
        "진입 마찰 없는 정적 웹 퀴즈에 셔플과 오답 자동 수집을 결합하면 자투리 시간의 회독 효율을 높일 수 있었습니다.",
    },
    productThinking: {
      targetUser:
        "전공 시험 직전 모바일·데스크탑에서 예상 문제를 빠르게 회독하고 오답만 집중 복습하려는 대학생",
      targetExperience:
        "무로그인 즉시 진입 → 셔플 퀴즈 → 즉시 해설 확인 → 오답 큐 누적 및 재응시로 이어지는 경량 학습 루프",
      featureCriteria:
        "로그인 제거, 타입 안전 과목 확장성, 위치 암기를 막는 문제·보기 셔플과 오답 필터를 핵심 기능으로 선정했습니다.",
    },
    architectureFlow: [
      { label: "Typed Question Bank", sublabel: "과목 · 단원 · 정답 · 해설 JSON" },
      { label: "Shuffle Engine", sublabel: "문제/보기 순서 무작위화" },
      { label: "Quiz Session State", sublabel: "즉시 채점 · 정답률 통계" },
      { label: "Mistake Queue", sublabel: "오답 자동 수집 · 브라우저 영속화" },
      { label: "Wrong-Answer Retry", sublabel: "취약 문항 집중 재풀이 루프" },
    ],
    architecture: [
      {
        layer: "Question Schema",
        title: "Typed Subject / Unit Bank",
        detail:
          "과목·챕터·정답·해설을 정규화해 새로운 과목 문제집을 선언적으로 추가 가능",
      },
      {
        layer: "Quiz Engine",
        title: "Session State & Mistake Queue",
        detail:
          "풀이 진행률, 정답률 통계, 틀린 문제 필터링 상태를 클라이언트에서 즉각 계산·보존",
      },
      {
        layer: "UX Layer",
        title: "Distraction-Free Mobile-First UI",
        detail:
          "빠른 반복 학습에 최적화된 명료한 시각 위계와 즉시 해설 토글 지원",
      },
    ],
    decisions: [
      {
        topic: "정적 HTML 다중 파일(v1) → Next.js 통합 구조(v2) 전환",
        considered: "과목마다 단일 HTML 파일을 복제해 관리하는 기존 정적 페이지 방식",
        chosen: "공통 퀴즈 엔진 + 과목별 선언적 데이터 분리 (`Next.js App Router`)",
        rationale:
          "과목마다 객관식·OX·계산·서술형 등 시험 성격이 달라 파일 복제 방식의 유지보수 한계가 컸습니다. UI와 오답 저장 로직을 통합하고 과목 데이터만 분리해 기말 4과목에 빠르게 대응했습니다.",
      },
      {
        topic: "학습 상태 유지 방식",
        considered: "회원가입 및 서버 DB 기반 학습 이력 저장",
        chosen: "로그인 없는 브라우저 로컬 영속화 + 구조화 문제 은행",
        rationale:
          "시험 직전 링크만 열면 곧바로 문제를 풀 수 있도록 진입 마찰을 완전히 제거했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "문제 수가 늘어날수록 같은 순서를 기계적으로 외우게 되어 실제 시험 전이 효과가 떨어지는 문제",
        cause:
          "고정된 문항·보기 배열을 반복 노출하면 개념 인출 대신 위치 패턴 암기가 발생했습니다.",
        considered: "문제 순서만 무작위화 vs 문항·보기 동시 셔플 + 오답 전용 재응시 필터 결합",
        solution:
          "문제 및 보기 셔플 모드와 오답 전용 재응시 필터를 결합해 개념 인출 중심 반복 학습으로 개선했습니다.",
        outcome:
          "짧은 시험 대비 기간 동안 취약 문항의 개념 인출 효율을 높였습니다.",
      },
    ],
    learningAndNextSteps: {
      learnings: [
        "실제 학습 문제에서 출발한 도구일수록 불필요한 로그인·관리자 기능을 덜어내는 판단이 사용성을 크게 높인다는 점을 체감했습니다.",
      ],
      limitations: [
        "정적 파일 관리 구조라 비개발자가 UI에서 직접 문제 세트를 올리려면 추후 업로더가 필요합니다.",
        "문제 규모가 커질 경우 과목별 지연 로드(Lazy Load)로 번들을 분리할 필요가 있습니다.",
      ],
    },
    techStackDetails: [
      { name: "Next.js · TypeScript", role: "타입 안전 과목/단원 문제 스키마 및 정적 퀴즈 앱 구현" },
      { name: "Tailwind CSS", role: "모바일 한 손 풀이 및 즉시 해설 확인에 최적화한 반응형 UI" },
      { name: "Vercel", role: "시험 기간 트래픽에도 지연 없는 정적 Edge 배포" },
    ],
  },
};
