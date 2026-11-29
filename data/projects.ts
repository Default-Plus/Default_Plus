export type ProjectFilterCategory =
  | "All"
  | "Product & Web"
  | "AI & Research"
  | "Collaboration";

export type ProjectStatus = "Live" | "Active" | "In Progress";

export type ProjectAccent = "blue" | "emerald" | "purple" | "amber";

export interface ArchitectureStep {
  layer: string;
  title: string;
  detail: string;
}

export interface EngineeringDecision {
  topic: string;
  considered: string;
  chosen: string;
  rationale: string;
}

export interface TroubleshootingItem {
  problem: string;
  solution: string;
}

export interface RoadmapItem {
  phase: string;
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, "All">;
  status: ProjectStatus;
  accent: ProjectAccent;
  year: string;
  description: string;
  overview: string;
  role: string;
  credits?: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  architecture: ArchitectureStep[];
  decisions: EngineeringDecision[];
  troubleshooting: TroubleshootingItem[];
  roadmap?: RoadmapItem[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  releaseUrl?: string;
  downloadApiPath?: string;
  notionUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "01",
    slug: "yeobaek",
    title: "여백 (Yeobaek)",
    subtitle: "Local-First Minimal Writing & Personal Productivity App",
    category: "Local-First / Cross-Platform App",
    filterCategory: "Product & Web",
    status: "Live",
    accent: "emerald",
    year: "2026",
    description:
      "타이포그래피 중심의 Local-First 미니멀 글쓰기 & 개인 생산성 앱 (Web · Windows · Android/iOS)",
    overview:
      "메모·할 일·캘린더·리마인더를 방해 요소 없는 차분한 글쓰기 경험 속에 통합한 개인 생산성 앱입니다. 별도의 중앙 DB 서버 운영 비용 없이 사용자의 Google Drive를 개인 클라우드 저장소로 활용해 데이터 소유권과 오프라인 즉시성을 동시에 확보했습니다.",
    role: "Solo Product Design, Architecture & Multi-Platform Engineering",
    metrics: [
      { label: "Platforms", value: "Web · Win · Android · iOS" },
      { label: "Sync Backend", value: "Google Drive AppData" },
      { label: "Sync Strategy", value: "4s Debounce 3-Way Diff" },
    ],
    highlights: [
      "Dexie.js(IndexedDB) 로컬 우선 저장소와 Google Drive API v3(appDataFolder) 3-Way 메타데이터 Diff 동기화 엔진 구축 및 오프라인 동시 수정 시 충돌 사본 자동 보존",
      "웹/데스크탑(GIS)과 네이티브 모바일(RFC 7636 OAuth 2.0 PKCE + 시스템 브라우저) 크로스플랫폼 인증 및 Tiptap 인라인 체크리스트·날짜 트리거 에디터 구현",
      "단일 Next.js 코드베이스 기반 Electron(로컬 정적 서버·자동 업데이트) 및 Capacitor(Android/iOS) 패키징과 GitHub Actions 서명 릴리즈(.exe / Release Keystore 서명 .apk) 자동화",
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
          "개인 노트는 프라이버시와 장기 지속성이 핵심입니다. 사용자 본인의 Google Drive 앱 전용 숨김 폴더를 저장소로 삼아 서버 유지 비용 없이 멀티 디바이스 동기화를 구현했습니다.",
      },
      {
        topic: "멀티 플랫폼 전략",
        considered: "플랫폼별 개별 네이티브 코드베이스",
        chosen: "단일 Next.js 정적 번들 + Electron + Capacitor",
        rationale:
          "타이포그래피와 에디터 일관성, 유지보수 속도를 높이기 위해 웹 코어를 공유하고 인증(PKCE)·알림·자동 업데이트만 플랫폼 브릿지로 분리했습니다.",
      },
      {
        topic: "앱 서명 및 릴리즈 보안 파이프라인",
        considered: "CI 기본 `assembleDebug` 임시 키 빌드 또는 키스토어 저장소 직접 포함",
        chosen: "외부 격리 Release Keystore(`.jks`) + GitHub Secrets(Base64) 런타임 주입·즉시 파기",
        rationale:
          "원본 키스토어는 저장소와 물리적으로 격리 보관하고, CI 빌드 시에만 임시 디코딩 후 `if: always()` 단계로 즉시 삭제해 보안을 유지하면서 고정 SHA-1/SHA-256 지문과 무중단 덮어쓰기 업데이트를 확보했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "모바일 WebView 내부에서는 Google 정책상 OAuth 팝업이 차단되며, 토큰 만료 시 재로그인이 반복되는 문제",
        solution:
          "Capacitor `Browser` + 커스텀 URI 스킴(`app.defaultplus.yeobaek:/oauth2redirect`) 기반의 RFC 7636 Authorization Code + PKCE 플로우를 구현하고 Refresh Token 자동 갱신을 연동했습니다.",
      },
      {
        problem:
          "오프라인 상태에서 PC와 모바일에서 같은 노트를 동시 수정한 뒤 동기화할 때 데이터가 덮어씌워질 위험",
        solution:
          "마지막 동기화 스냅샷(`baseIndex`) 대비 로컬·원격 양쪽 모두 변경된 경우 최신 `updatedAt`을 본문으로 유지하고, 이전 버전은 `(충돌 사본)`으로 자동 복제·업로드해 데이터 유실을 차단했습니다.",
      },
      {
        problem:
          "CI의 `assembleDebug` 빌드는 러너마다 임시 키가 달라져 새 버전 APK 업데이트 시 기존 앱과 서명이 충돌(로컬 데이터 유실)하고 Android Google OAuth SHA-1 인증이 깨지는 문제",
        solution:
          "전용 PKCS#12 Release Keystore와 `assembleRelease` 파이프라인으로 전환하고, `build.gradle`이 `package.json`의 SemVer 버전을 파싱해 `versionCode`를 자동 동기화하며 고정 SHA-1/SHA-256 지문을 Google OAuth·Android Developer Console에 연동해 해결했습니다.",
      },
    ],
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Dexie.js",
      "Tiptap",
      "Google Drive API",
      "Electron",
      "Capacitor",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/Default-Plus/yeobaek",
    demoUrl: "https://yeobaek-theta.vercel.app/",
    releaseUrl: "https://github.com/Default-Plus/yeobaek/releases",
    downloadApiPath: "/api/download/yeobaek",
  },
  {
    id: "02",
    slug: "sem-ledger",
    title: "셈 (Sem)",
    subtitle: "3-Second Natural-Language Quick Entry & Local-First Personal Ledger PWA",
    category: "Fintech Utility / Local-First PWA",
    filterCategory: "Product & Web",
    status: "Live",
    accent: "blue",
    year: "2026",
    description:
      "결제 직후 3초 만에 한 줄로 기록하는 Local-First 개인 가계부 PWA (자연어 파서 · 소비 캘린더 · 커스텀 SVG 차트)",
    overview:
      "카테고리·날짜·결제수단을 매번 선택해야 하는 기존 가계부의 입력 마찰을 줄이고, 개인 금융 데이터를 외부 서버에 맡기지 않기 위해 설계한 오프라인 우선(Local-First) 가계부 PWA입니다. 외부 LLM API 없이 0ms로 동작하는 한국어 자연어 파서와 Dexie(IndexedDB) 기반 StorageAdapter 추상화를 결합해, 모바일 3초 기록과 데스크탑 월간 분석을 단일 웹 앱에서 완결했습니다.",
    role: "Solo Product Design, Brand Identity & Frontend Architecture",
    metrics: [
      { label: "Quick Parser", value: "0ms Client Rule Engine" },
      { label: "Storage Layer", value: "IndexedDB + Adapter Pattern" },
      { label: "Bundle Size", value: "159 kB First Load JS" },
    ],
    highlights: [
      "\"어제 초밥 1.8만\", \"+18.5만 급여\", \"#모임 선물 3만\" 등 한국어 구어체·단위(만/천)·상대 날짜를 외부 API 없이 0ms로 분해하는 클라이언트 자연어 퀵 입력 파서 구현",
      "모든 데이터 접근을 StorageAdapter 인터페이스로 추상화한 Dexie(IndexedDB) 로컬 저장소 설계 및 JSON 백업/복원(병합·덮어쓰기)·UTF-8 BOM CSV 내보내기 지원",
      "차트 라이브러리 의존 없는 반응형 커스텀 SVG 일별 막대·카테고리 도넛 차트, 토스 스타일 월간 소비 캘린더(무지출 데이 집계), 옵시디언 미니멀 SVG 브랜드 아이콘 직접 제작",
    ],
    architecture: [
      {
        layer: "Quick Parser",
        title: "Zero-Latency Korean NL Rule Engine",
        detail:
          "날짜 토큰(오늘/어제/MM월 DD일) 선추출 → 복합 금액 단위(1.8만·18만5천) 파싱 → 키워드·해시태그 기반 카테고리/수입·지출 자동 추론",
      },
      {
        layer: "Storage Abstraction",
        title: "StorageAdapter → IndexedDB (Dexie.js)",
        detail:
          "UI와 영속 계층을 인터페이스로 분리해 현재는 브라우저 IndexedDB로 무비용 오프라인 동작하며 향후 클라우드 어댑터 교체 대비",
      },
      {
        layer: "Analytics & Calendar",
        title: "Custom SVG Charts & Monthly Calendar",
        detail:
          "월 예산 진척률·하루 권장 가용액, 클릭 필터링 연동 일별 지출 추이·도넛 차트 및 날짜별 수입/지출 소비 캘린더 제공",
      },
      {
        layer: "PWA & Theme",
        title: "Offline Service Worker & Anti-FOUC Dark UI",
        detail:
          "모바일 홈 화면 설치용 Web App Manifest·서비스 워커 및 하이드레이션 깜빡임 없는 다크/라이트 테마 시스템 구성",
      },
    ],
    decisions: [
      {
        topic: "자연어 입력 파싱 방식",
        considered: "LLM API 호출 기반 텍스트 분류",
        chosen: "클라이언트 정규식·키워드 점수 기반 규칙 엔진",
        rationale:
          "결제 직후 3초 기록 UX에서는 네트워크 지연(1~2초)과 API 비용·키 관리가 가장 큰 병목입니다. 클라이언트 0ms 파싱 + 실시간 미리보기 칩 오버라이드 조합으로 속도와 정확도를 동시에 확보했습니다.",
      },
      {
        topic: "초기 데이터 저장 전략",
        considered: "초기부터 인증·중앙 DB 서버(Supabase 등) 연동",
        chosen: "Local-First IndexedDB + StorageAdapter 추상화 + JSON 백업",
        rationale:
          "로그인 마찰 없이 즉시 실행·체험할 수 있는 완성도를 우선하고, 저장 계층을 어댑터 인터페이스로 격리해 향후 Google Drive API나 Supabase 동기화를 UI 수정 없이 붙일 수 있도록 설계했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "\"GS25 생수 1200\"이나 \"11/24 넷플릭스 13500\"처럼 브랜드명·날짜에 포함된 숫자가 금액으로 오인식되는 엣지 케이스",
        solution:
          "날짜 표현식을 금액 파싱 전에 선제 추출·제거하고, 금액 매칭을 공백 경계 독립 토큰과 단위 우선순위(복합 만/천 → 단일 단위 → 원/부호 포함 숫자)로 분리해 오인식을 차단했습니다.",
      },
      {
        problem:
          "Next.js 프로덕션 빌드 시 외부 Google Fonts 다운로드 의존성으로 인해 오프라인·제한 네트워크 환경에서 빌드가 실패하는 문제",
        solution:
          "오프라인 안전 Pretendard + 시스템 폰트 폴백과 CSS `tabular-nums` 정렬로 전환해 어떤 환경에서도 정적 프리렌더링 빌드가 안정적으로 통과하도록 개선했습니다.",
      },
    ],
    roadmap: [
      {
        phase: "Next 01 · Sync",
        title: "멀티 디바이스 클라우드 동기화 (`StorageAdapter` 확장)",
        detail:
          "여백(Yeobaek)에서 검증한 Google Drive `appDataFolder` 동기화 어댑터 또는 Supabase 어댑터를 연결해 PC와 모바일 간 실시간 데이터 동기화 지원",
      },
      {
        phase: "Next 02 · Automation",
        title: "고정비·정기 구독 자동 반복 등록",
        detail:
          "통신비·교통 정기권·구독료 등 매월 반복 지출의 예정일 관리 및 월 예산 가용액(Safe-to-Spend) 사전 차감 로직 추가",
      },
      {
        phase: "Next 03 · Mobile Frictionless",
        title: "안드로이드 루틴·단축어 기반 원탭 입력 연동",
        detail:
          "결제 알림 발생 시 URL 쿼리 파라미터로 금액·가맹점 텍스트를 PWA 입력창에 자동 프리필하는 모바일 퀵 런처 워크플로우 확장",
      },
    ],
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Dexie.js",
      "IndexedDB",
      "PWA",
    ],
    githubUrl: "https://github.com/Default-Plus/sem-ledger",
    demoUrl: "https://sem-ledger.vercel.app/",
  },
  {
    id: "03",
    slug: "chan-fridge",
    title: "찬 (Chan)",
    subtitle: "One-Line Natural-Language Fridge, Expiry D-Day & Shopping Loop PWA",
    category: "Everyday Utility / Local-First PWA",
    filterCategory: "Product & Web",
    status: "Live",
    accent: "emerald",
    year: "2026",
    description:
      "한 줄 자연어 입력으로 식재료·소비기한(D-day)·장보기 순환까지 챙기는 Local-First 모바일 PWA",
    overview:
      "자취생과 1~2인 가구가 냉장고 속 식재료의 소비기한을 놓쳐 폐기하는 낭비를 줄이기 위해 설계한 모바일 퍼스트 PWA 웹앱입니다. 외부 API 호출 없이 즉시 동작하는 한국어 자연어 퀵 입력 파서, 소비 완료·폐기 시 장보기 리스트로 이어지는 순환 루프, 기기 기본 캘린더 연동(.ics), 그리고 추후 클라우드 DB 교체가 용이한 Repository 추상화 레이어를 경량 번들 안에 완결했습니다.",
    role: "Solo Product Design, Brand Identity & Frontend Architecture",
    metrics: [
      { label: "Quick Parser", value: "0ms Korean NL Engine" },
      { label: "Storage Layer", value: "Repository + LocalStorage" },
      { label: "Bundle Size", value: "129 kB First Load JS" },
    ],
    highlights: [
      "\"삼겹살 냉동 3팩 14일\", \"두부 2모 내일\", \"계란 10구 2026-12-10\" 등 자연어 한 줄에서 재료명·수량·단위·보관위치·소비기한과 카테고리를 0ms로 추출하는 클라이언트 파서 및 실시간 프리뷰 구현",
      "보관→소비/폐기(Undo 지원)→장보기 담기→일괄 냉장고 재등록으로 이어지는 생활 순환 UX와 월간 소비율 리포트, 원클릭 커스텀 프리셋, JSON 백업/복원 구축",
      "오프라인 셸 캐싱 Service Worker, 시스템 연동 3모드 다크 UI(FOUC 방지), RFC 5545 .ics 캘린더 알림 내보내기 및 '열린 냉장고 빛' 모티프의 정밀 SVG 브랜드 아이덴티티 직접 제작",
    ],
    architecture: [
      {
        layer: "Quick Parser",
        title: "Korean Natural-Language Rule Engine",
        detail:
          "보관위치(냉장/냉동/실온) → 절대·상대 날짜(YYYY-MM-DD·내일·N일·N주) → 수량·단위(3팩·2모)를 순차 추출하고 기본값(냉장·+7일) 자동 보정",
      },
      {
        layer: "Data Layer",
        title: "FridgeRepository → LocalStorage Adapter",
        detail:
          "Promise 기반 Repository 인터페이스로 영속 계층을 분리해 무비용 오프라인 CRUD와 하위 호환 스키마 정규화, 추후 Supabase 교체 대비",
      },
      {
        layer: "Core Loop & ICS",
        title: "Shopping Cycle & RFC 5545 Calendar Export",
        detail:
          "소비·폐기 토스트에서 장보기 목록으로 즉시 연결하고, 임박 재료 일정을 하루 전 오전 9시 VALARM 포함 .ics 파일로 내보내기",
      },
      {
        layer: "PWA & Theme",
        title: "Offline Service Worker & Anti-FOUC Dark Mode",
        detail:
          "정적 앱 셸 캐싱으로 비행기 모드에서도 완전 동작하며, 인라인 테마 초기화 스크립트와 상태 배지 대비 보정으로 다크/라이트 전환 완성도 확보",
      },
    ],
    decisions: [
      {
        topic: "초기 MVP 영속화 및 백엔드 전략",
        considered: "초기부터 인증·중앙 DB 서버 및 Web Push 서버 운영",
        chosen: "Repository 패턴 + LocalStorage + JSON 백업 + 클라이언트 .ics 알림",
        rationale:
          "로그인 마찰 없이 설치 즉시 오프라인 마트·주방에서 사용할 수 있는 속도를 우선하고, 데이터 접근을 비동기 Repository 인터페이스로 격리해 향후 Supabase 동기화 확장을 용이하게 했습니다.",
      },
      {
        topic: "PWA 캐싱 구성 방식",
        considered: "빌드 플러그인 기반 Workbox/Serwist 번들링",
        chosen: "표준 Web App Manifest + 경량 커스텀 Service Worker (`sw.js`)",
        rationale:
          "Next.js 15 App Router와 Vercel 정적 배포 환경에서 플러그인 호환 이슈를 배제하면서도 네비게이션 Network-First 및 정적 에셋 Stale-While-Revalidate 캐싱을 명료하게 제어했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "브라우저에서 `new Date('YYYY-MM-DD')`가 UTC 자정으로 파싱되어 한국 시간(KST, +09:00) 기준 D-day가 하루 어긋나거나 SSR/CSR 하이드레이션 불일치가 발생하는 문제",
        solution:
          "로컬 연·월·일 정수 기반 `parseDateKey` / `startOfLocalDay` 유틸리티로 타임존 오차를 원천 차단하고, 클라이언트 마운트 이후 스토리지를 하이드레이션하도록 분리했습니다.",
      },
      {
        problem:
          "기존 저장 데이터에 수량(`quantity`)·개봉 여부(`isOpened`)·장보기 목록 필드가 없는 상태로 v1.1 기능을 추가할 때 런타임 오류가 발생할 위험",
        solution:
          "LocalStorage 로드 및 JSON 백업 복원 경로에 스키마 정규화(`normalizeItem` / `normalizeShopping`) 계층을 도입해 이전 버전 데이터도 안전하게 마이그레이션되도록 처리했습니다.",
      },
    ],
    roadmap: [
      {
        phase: "Next 01 · Cloud Sync",
        title: "가족·룸메이트 공유 냉장고 (`SupabaseRepository`)",
        detail:
          "분리된 `FridgeRepository` 인터페이스에 Supabase 어댑터를 연결해 2인 이상 가구의 실시간 냉장고·장보기 동기화 지원",
      },
      {
        phase: "Next 02 · AI Recipe",
        title: "임박 재료 기반 AI 자취 메뉴 추천 (Gemini API)",
        detail:
          "D-3 이내 임박 재료를 자동 선별해 15분 내 조리 가능한 레시피와 부족한 재료 장보기 원클릭 연동 제공",
      },
      {
        phase: "Next 03 · Vision OCR",
        title: "마트 영수증 촬영 일괄 등록",
        detail:
          "장본 영수증 사진 한 장에서 구매 식재료와 예상 소비기한을 일괄 추출해 체크 후 한 번에 냉장고로 등록",
      },
    ],
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "PWA",
      "Service Worker",
      "RFC 5545 ICS",
    ],
    githubUrl: "https://github.com/Default-Plus/chan-fridge",
    demoUrl: "https://chan-fridge.vercel.app/",
  },
  {
    id: "04",
    slug: "penbridge",
    title: "PenBridge",
    subtitle: "120Hz Low-Latency Secondary Display & Windows Ink Stylus Bridge",
    category: "Systems / Cross-Platform Native",
    filterCategory: "Product & Web",
    status: "Live",
    accent: "blue",
    year: "2026",
    description:
      "iPad(Apple Pencil 무설치 Safari PWA)와 Galaxy Tab(S Pen)을 120Hz 저지연 확장 서브모니터 및 Windows Ink 액정 타블렛으로 전환하는 네이티브 브리지 (Rust · Kotlin · WebCodecs)",
    overview:
      "유료 서드파티 앱이나 커스텀 커널 드라이버 설치 없이 Galaxy Tab과 iPad를 Windows PC/노트북에 연결해 120Hz 액정 타블렛으로 활용하기 위해 설계한 크로스플랫폼 프로젝트입니다. 순수 Rust 호스트에서 DXGI Desktop Duplication·D3D11 VideoProcessor·하드웨어 H.264 MFT(NVENC/QuickSync/AMF + CPU SW 폴백)를 직결하고, 안드로이드 네이티브 클라이언트(MediaCodec)와 앱 설치가 전혀 필요 없는 내장 QR·Safari PWA(WebCodecs / ManagedMediaSource fMP4) 클라이언트를 단일 1.47 MB 트레이 바이너리에 통합했습니다.",
    role: "Solo Systems Architecture, Brand Identity & Cross-Platform Engineering (Rust · Kotlin · Web)",
    metrics: [
      { label: "Video Pipeline", value: "DXGI 0-Copy · 120Hz NVENC" },
      { label: "Host Binary", value: "1.47 MB Pure Rust Tray" },
      { label: "Clients", value: "Android APK · iPad Safari PWA" },
    ],
    highlights: [
      "DXGI Desktop Duplication → D3D11VideoProcessor(BGRA→NV12) → Media Foundation H.264 MFT(NVIDIA/Intel/AMD 자동 매칭 + NV12 Staging SW 폴백) GPU Zero-Copy 120fps 파이프라인 구축",
      "32바이트 고정 Little-Endian 프로토콜과 Win32 `CreateSyntheticPointerDevice(PT_PEN)`으로 S Pen·Apple Pencil 필압(감마 커브)·틸트·호버·지우개 및 2/3손가락 탭 실행취소(`Ctrl+Z`/`Ctrl+Y`) 주입 구현",
      "외부 크레이트 없는 순수 Rust HTTP/RFC 6455 WebSocket 브리지(`:7881`)와 내장 SVG QR 페이지로 iPad Safari 무설치 PWA(`WebCodecs` + HTTP LAN `ManagedMediaSource` fMP4) 지원 및 Android 3단계 자동 탐색(ADB·USB 테더링·LAN) 통합",
    ],
    architecture: [
      {
        layer: "GPU Capture & Encode",
        title: "DXGI Desktop Duplication → D3D11VideoProcessor → HW/SW H.264 MFT",
        detail:
          "데스크톱 프레임을 VRAM에서 `NV12` 링 버퍼로 변환해 B-프레임 없는 저지연 CBR(`AVLowLatencyMode`) H.264 스트림으로 TCP `:7879` 송출 (비지원 노트북은 Staging SW MFT 자동 폴백)",
      },
      {
        layer: "Stylus & Shortcuts",
        title: "32-Byte Binary Framing → Windows Ink (PT_PEN) & SendInput",
        detail:
          "Android `MotionEvent.historySize` 및 브라우저 `PointerEvent.getCoalescedEvents()` 샘플을 수신해 가상 데스크톱 원점(`SM_XVIRTUALSCREEN`) 보정 후 Windows Ink 필압·틸트·단축키로 주입",
      },
      {
        layer: "Zero-Config Discovery & Web Bridge",
        title: "ADB / UDP :7880 Resolver + Pure Rust HTTP/WebSocket (:7881) & QR",
        detail:
          "Android는 ADB → USB 테더링 → Wi-Fi LAN 3단계 자동 탐색, iPad·브라우저는 트레이 QR 스캔(Wi-Fi / Windows 5GHz 모바일 핫스팟 / Tailscale)으로 앱 설치 없이 즉시 연결",
      },
      {
        layer: "Clients & Packaging",
        title: "Kotlin MediaCodec · iPad Safari PWA · 1.47 MB Win32 Tray App",
        detail:
          "안드로이드 네이티브 `SurfaceView`, 브라우저 2단계 디코더(`WebCodecs` / 배칭 fMP4 MSE), 콘솔 없는 Windows 트레이 앱(`.exe`)을 단일 저장소로 패키징",
      },
    ],
    decisions: [
      {
        topic: "커널 드라이버 개발 vs User-Mode 네이티브 조합",
        considered: "커스텀 UMDF2 가상 디스플레이 + KMDF Virtual HID 펜 드라이버 직접 구현",
        chosen: "Win32 `CreateSyntheticPointerDevice(PT_PEN)` + 오픈소스 `Virtual-Display-Driver` 연동",
        rationale:
          "커스텀 커널 드라이버는 배포 시 유료 EV 코드 서명과 WHQL 인증이 필수이며 시스템 안정성 리스크가 큽니다. User-Mode Win32 Ink API와 기존 검증된 IDD를 조합해 1인 개발로도 클립스튜디오·원노트 등에서 즉시 동작하는 실사용 완성도를 확보했습니다.",
      },
      {
        topic: "호스트 런타임 및 UI 아키텍처",
        considered: "C#(.NET) 또는 Tauri/Electron 웹뷰 기반 데스크톱 호스트",
        chosen: "GC 없는 순수 Rust(`windows-rs`) 코어 + 내장 HTTP/WebSocket + Win32 트레이(`PenBridge.exe`)",
        rationale:
          "120Hz 화면 캡처와 240Hz+ 펜 입력 파이프라인에서는 가비지 컬렉션 스터터를 원천 차단하는 것이 핵심입니다. 외부 런타임이나 추가 크레이트 없이 단일 1.47 MB 바이너리에 트레이·인코더·웹 브리지를 모두 내장했습니다.",
      },
      {
        topic: "iPadOS 지원 전략 (사이드로딩 vs 무설치 웹)",
        considered: "Swift `.ipa` + Windows `usbmuxd` + Sideloadly/AltStore 7일 재서명 배포",
        chosen: "호스트 내장 HTTP/WebSocket 브리지 + QR 스캔 Safari PWA (`WebCodecs` / `ManagedMediaSource` fMP4)",
        rationale:
          "비개발자 iPad 사용자에게 iTunes 드라이버·Apple ID 사이드로딩·개발자 모드 재부팅·7일 갱신을 요구하면 진입 장벽이 지나치게 높아집니다. QR 스캔 한 번으로 Safari에서 Apple Pencil 필압과 하드웨어 H.264 디코딩이 바로 동작하도록 설계했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "Ryzen 7800X3D(내장 Radeon iGPU) + RTX 4070 Ti SUPER 듀얼 GPU 환경에서 `MFTEnumEx` 첫 번째 하드웨어 인코더(`AMDh264Encoder`)가 NVIDIA `ID3D11Device` 바인딩을 `E_FAIL (0x80004005)`로 거부하고, 백그라운드 세션에서 DXGI `DuplicateOutput`이 `E_ACCESSDENIED`를 반환하는 문제",
        solution:
          "캡처 스레드 시작 시 `OpenInputDesktop`/`SetThreadDesktop`으로 활성 입력 데스크톱에 연결(GDI→NVENC 자동 폴백 포함)하고, 모든 하드웨어 H.264 MFT 후보를 순회하며 일치하는 어댑터를 자동 선택(미지원 노트북은 NV12 Staging SW MFT 폴백)하도록 개선했습니다.",
      },
      {
        problem:
          "주 모니터(`0..2560`) 왼쪽에 보조 모니터(`-2560..0`)가 배치된 듀얼 QHD 환경에서 `InjectSyntheticPointerInput` 좌표가 모니터 간 뒤바뀌고 음수 좌표가 우측 끝으로 클램핑되는 현상",
        solution:
          "`PER_MONITOR_AWARE_V2` DPI 인식을 활성화하고, `InjectSyntheticPointerInput`이 요구하는 0-기반 가상 데스크톱 원점(`x - SM_XVIRTUALSCREEN`, `y - SM_YVIRTUALSCREEN`)으로 좌표를 변환해 듀얼 모니터 실시간 전환(`M1/2 ⇄`) 시 픽셀 오차 없이 1:1 매칭되도록 해결했습니다.",
      },
      {
        problem:
          "일반 HTTP LAN 환경에서 `WebCodecs`가 비활성화되어 폴백된 브라우저 MSE fMP4 플레이어가 120fps 개별 `appendBuffer` 호출 중 P-프레임 드랍, 잦은 `currentTime` 강제 시크 플러시, 500ms 정지 하트비트 간격으로 인해 화면이 뚝뚝 끊기는 현상",
        solution:
          "대기 중인 fMP4 세그먼트를 1회 `appendBuffer`로 일괄 배칭해 P-프레임 드랍을 차단하고, 강제 시크 대신 `playbackRate`(1.08x~1.25x) 추격·50ms 프레임 간격 캡핑·B-프레임 0 설정을 적용해 모바일 브라우저에서도 매끄러운 실시간 스트리밍을 확보했습니다.",
      },
      {
        problem:
          "Android `Socket`에서 `connect()` 이전 `tcpNoDelay = true` 설정으로 연결 예외가 발생하고, Windows Ink 필압이 클립스튜디오에서 일반 마우스 클릭으로 강등되는 문제",
        solution:
          "`connect()` 직후 소켓 옵션을 적용하고, `POINTER_FLAG_FIRSTBUTTON`·`ButtonChangeType(FIRSTBUTTON_DOWN/UP)` 및 `DOWN` 직전 `INRANGE` 호버 상태 머신을 보강해 Windows Ink 스타일러스 테스트와 클립스튜디오(`Tablet PC` 모드) 필압을 정상 검증했습니다.",
      },
    ],
    roadmap: [
      {
        phase: "Next 01 · Virtual Display",
        title: "16:10 전용 가상 모니터 원클릭 토글 내장",
        detail:
          "현재 제공 중인 `Virtual-Display-Driver` 자동 프리셋 스크립트(`2800×1752 @ 120Hz`)를 트레이 메뉴에서 직접 켜고 끌 수 있도록 통합",
      },
      {
        phase: "Next 02 · Gestures & Stylus",
        title: "멀티터치 핀치 줌·캔버스 회전 및 사이드 버튼 커스터마이징",
        detail:
          "두 손가락 핀치 줌·팬 제스처와 S Pen·Apple Pencil 사이드 버튼의 앱별 단축키(스포이드·지우개·우클릭) 매핑 설정 추가",
      },
      {
        phase: "Next 03 · Codec & Transport",
        title: "HEVC(H.265) 10-bit 및 Wi-Fi 적응형 비트레이트 제어",
        detail:
          "무선 LAN·핫스팟 대역폭 변화에 따른 동적 비트레이트 튜닝과 색 재현력 강화를 위한 HEVC 4:4:4 / 10-bit 프로파일 확장",
      },
    ],
    techStack: [
      "Rust",
      "Win32 / DXGI",
      "NVIDIA NVENC",
      "Windows Ink",
      "Kotlin",
      "WebCodecs / MSE",
      "WebSocket",
    ],
    githubUrl: "https://github.com/Default-Plus/PenBridge",
    releaseUrl: "https://github.com/Default-Plus/PenBridge/releases",
  },
  {
    id: "05",
    slug: "cafe-de-receipt",
    title: "Café De Receipt",
    subtitle: "Interactive Web Audio Ambient Mixer & Receipt Printer",
    category: "Interactive / Web Audio",
    filterCategory: "Product & Web",
    status: "Live",
    accent: "blue",
    year: "2026",
    description:
      "Web Audio API 멀티트랙 앰비언트 믹서와 에디토리얼 감열지 영수증 프린터를 결합한 클라이언트 완결형 집중 웹 앱",
    overview:
      "햇살 드는 카페의 백색소음과 영수증·편지 출력 감성을 결합한 클라이언트 완결형 집중 웹 앱입니다. 외부 백엔드나 API 키 없이 브라우저의 Web Audio API만으로 3트랙 앰비언트 믹싱과 분위기 프리셋 전환을 수행하고, 오늘의 집중 목표나 짧은 편지를 한 장의 감열지 PNG로 소장할 수 있습니다.",
    role: "Solo Product Design, Frontend & Audio Engineering",
    metrics: [
      { label: "Architecture", value: "100% Client-Side" },
      { label: "Audio Engine", value: "Web Audio Node Graph" },
      { label: "Export Output", value: "2x High-DPI PNG" },
    ],
    highlights: [
      "Web Audio API 3트랙 독립 GainNode 그래프 구축 및 지수 감쇠(setTargetAtTime) 기반 무잡음 볼륨·프리셋 크로스페이드",
      "Paper & Sunlight 에디토리얼 리디자인: 출력 대기 페이퍼 트레이, 하단 플로팅 사운드 독, 슬라이드오버 Archive 드로어(ALL/FOCUS/LETTER 필터)",
      "Focus Goal / Café Letter 독립 초안 보존, CSS clip-path 감열지 출력 모션 및 data-html2canvas-ignore 적용 고해상도 PNG 내보내기",
    ],
    architecture: [
      {
        layer: "Audio Graph",
        title: "MediaElementSource → GainNode → Destination",
        detail:
          "빗소리·드립 커피·카페 소음 3트랙에 독립 GainNode를 연결하고 Atmosphere Presets 전환 시 setTargetAtTime으로 부드럽게 보간",
      },
      {
        layer: "Workspace & Archive",
        title: "Dual Mode Composer & Slide-over Archive",
        detail:
          "Focus Goal과 Café Letter 초안을 독립 관리하며, 출력 대기 트레이와 localStorage 기반 필터링 보관함 드로어 제공",
      },
      {
        layer: "Visual Output",
        title: "CSS Clip-Path Receipt & html2canvas",
        detail:
          "프린터 슬롯에서 출력되는 감열지 모션을 CSS clip-path로 구현하고 삭제 UI를 제외한 영수증 노드만 2배수 PNG로 래스터라이징",
      },
    ],
    decisions: [
      {
        topic: "오디오 제어 방식",
        considered: "HTML5 `<audio>` 요소의 단순 `volume` 속성 제어",
        chosen: "Web Audio API `AudioContext` + `GainNode` 그래프",
        rationale:
          "모바일 브라우저 제약을 회피하고 `setTargetAtTime` 기반의 부드러운 볼륨·프리셋 보간으로 아날로그 믹서 수준의 사운드 전환을 구현하기 위해 선택했습니다.",
      },
      {
        topic: "에디토리얼 UX 리디자인 (Paper & Sunlight)",
        considered: "기존 다크 2단 카드 레이아웃과 사전 실시간 프리뷰 노출",
        chosen: "출력 대기 페이퍼 트레이 + 하단 플로팅 오디오 독 + 슬라이드오버 Archive",
        rationale:
          "인쇄 버튼을 누르기 전에는 영수증을 숨겨 아날로그 프린터 특유의 출력 기대감을 살리고, 오디오 조작부와 보관함을 작성 흐름에서 분리해 몰입감을 높였습니다.",
      },
      {
        topic: "클라이언트 완결형 구조",
        considered: "서버 측 렌더링 및 세션 저장 API",
        chosen: "Zero-Backend 정적 웹 아키텍처 + localStorage",
        rationale:
          "로그인 마찰 없이 접속 즉시 집중을 시작할 수 있는 사용성과 안정적인 정적 배포 효율을 우선했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "볼륨 슬라이더를 빠르게 조작하거나 음소거 전환 시 파형 불연속으로 인한 팝핑(Clicking) 잡음 발생",
        solution:
          "직접 값 대입 대신 `gain.setTargetAtTime` 지수 감쇠 보간을 적용해 모든 볼륨 전환 구간에서 잡음을 제거했습니다.",
      },
      {
        problem:
          "브라우저 Autoplay Policy로 인한 초기 재생 차단 및 페이지 이탈 시 오디오 컨텍스트 잔류 문제",
        solution:
          "첫 사용자 제스처 시 `AudioContext.resume()`을 호출하고 언마운트 시 `ctx.close()`로 생명주기를 명확히 정리했습니다.",
      },
    ],
    techStack: ["Next.js 14", "TypeScript", "Web Audio API", "Tailwind CSS", "html2canvas"],
    githubUrl: "https://github.com/Default-Plus/Cafe_De_Receipt",
    demoUrl: "https://cafe-de-receipt.vercel.app/",
  },
  {
    id: "06",
    slug: "archive-cat",
    title: "ARCHIVE_CAT",
    subtitle: "Hybrid RAG Knowledge Assistant & Persistent Vector Archive",
    category: "AI / Local RAG Engine",
    filterCategory: "AI & Research",
    status: "Active",
    accent: "purple",
    year: "2026",
    description:
      "로컬 벡터 DB(ChromaDB)와 Gemini API 기반의 도큐먼트 아카이브 및 런타임 지식 검색 어시스턴트",
    overview:
      "디스코드 채널과 로컬 문서에 축적된 지식을 실시간으로 인덱싱하고 자연어로 질의응답하는 하이브리드 RAG 봇입니다. 임베딩 연산과 벡터 저장소를 로컬에 내재화해 반복적인 API 비용과 지연을 줄이고, 운영 중 안전하게 지식을 되돌릴 수 있는 롤백 파이프라인을 구현했습니다.",
    role: "Solo AI Pipeline & Bot Architecture",
    metrics: [
      { label: "Embedding", value: "Local MiniLM-L12-v2" },
      { label: "Vector Store", value: "Persistent ChromaDB" },
      { label: "Knowledge Control", value: "Live Index & LIFO Rollback" },
    ],
    highlights: [
      "로컬 다국어 임베딩 모델(MiniLM-L12-v2) 도입으로 임베딩 API 비용 절감 및 저지연 벡터 검색 구현",
      "디스크 기반 영구 벡터 저장소(PersistentClient) 설계로 프로세스 재시작 후에도 지식 영속성 확보",
      "실시간 지식 인덱싱, 로컬 문서 동기화 및 LIFO 기반 롤백(!학습취소) 커맨드 파이프라인 구축",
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
        title: "ChromaDB PersistentClient",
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
          "문서 청킹과 재인덱싱이 잦은 아카이브 특성상 임베딩을 로컬에서 처리하면 비용을 크게 줄이면서도 빠른 검색 응답을 유지할 수 있습니다.",
      },
      {
        topic: "벡터 저장소 영속화",
        considered: "인메모리 임시 인덱스(재시작 시 재임베딩)",
        chosen: "ChromaDB `PersistentClient` 디스크 영구 저장 + LIFO 이력 관리",
        rationale:
          "프로세스 재시작 시 초기 기동 시간을 단축하고, 잘못 학습된 데이터를 운영 중 즉시 되돌릴 수 있는 안전한 지식 관리 흐름을 확보했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "운영 중 오탈자나 잘못된 문서를 학습시켰을 때 전체 벡터 DB를 초기화해야 하는 비효율",
        solution:
          "인덱싱 시점의 문서 ID 스택을 추적하는 LIFO 기반 `!학습취소` 롤백 커맨드를 설계해 직전 학습 단위를 정밀하게 삭제할 수 있도록 개선했습니다.",
      },
    ],
    techStack: ["Python", "ChromaDB", "Sentence-Transformers", "Gemini API", "Discord.py", "RAG"],
    githubUrl: "https://github.com/Default-Plus/archive-cat-rag",
  },
  {
    id: "07",
    slug: "bowone-portfolio",
    title: "BOWONE Portfolio",
    subtitle: "Artist Portfolio Renewal, Data Schema & CI/CD Security Architecture",
    category: "Web Architecture / Collaboration",
    filterCategory: "Collaboration",
    status: "Live",
    accent: "amber",
    year: "2026",
    description:
      "멀티미디어 아티스트 포트폴리오 리뉴얼을 위한 확장형 데이터 스키마 설계 및 배포·보안 파이프라인 구축",
    overview:
      "멀티미디어 아티스트(BOWONE)와의 협업으로 진행한 포트폴리오 리뉴얼 프로젝트입니다. 270여 개에 달하는 대량의 비정형 미디어 자산을 정규화된 데이터 스키마로 마이그레이션하고, 아티스트가 향후 자율적으로 작품과 UI를 확장할 수 있도록 GitHub–Vercel CI/CD 파이프라인과 보안 구조를 설계·인수인계했습니다.",
    role: "Initial Architecture, Data Migration & Security Review",
    credits: "Editorial UI/UX & CMS Implementation by BOWONE",
    metrics: [
      { label: "Migrated Assets", value: "270+ Media Items" },
      { label: "Collaboration", value: "Architecture & Handoff" },
      { label: "Security Scope", value: "Repo Split & OAuth Audit" },
    ],
    highlights: [
      "270여 개 기존 미디어 자산과 메타데이터를 정규화된 JSON 스키마로 마이그레이션하여 유지보수성 극대화",
      "GitHub–Vercel CI/CD 파이프라인 및 비개발자 인수인계 가이드 구축으로 디자이너의 자율적 UI/CMS 확장 지원",
      "퍼블릭/프라이빗 레포지토리 분리 구조 설계 및 OAuth 세션 가드·리다이렉트 보안 취약점 점검",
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
          "대용량 시각 작업물 환경에서도 레이아웃 시프트 없이 탐색 가능한 컴포넌트 기반 스캐폴딩",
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
          "아티스트가 작품이 추가될 때마다 개발자를 기다리지 않고 스스로 콘텐츠와 에디토리얼 UI를 확장할 수 있는 자생적 구조를 설계했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "관리자 CMS 인증 흐름에서 비정상 리다이렉트 파라미터와 퍼블릭 레포 노출 시 보안 설정이 유출될 위험 발견",
        solution:
          "퍼블릭/프라이빗 레포지토리 경계를 재설계하고, 인증 세션 가드와 허용된 내부 경로만 통과시키는 안전한 리다이렉트 검증 로직을 적용했습니다.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "CI/CD"],
    demoUrl: "https://portfolio-bowone.vercel.app/",
  },
  {
    id: "08",
    slug: "exam-hub",
    title: "Exam Hub",
    subtitle: "Structured Exam Quiz & Mistake Review Platform",
    category: "EdTech / Web App",
    filterCategory: "Product & Web",
    status: "Live",
    accent: "blue",
    year: "2026",
    description:
      "전공 시험 대비를 위한 구조화 퀴즈 풀이, 오답 노트 및 반복 학습 최적화 웹 플랫폼",
    overview:
      "PDF와 필기에 흩어진 예상 문제를 반복 학습하기 어려운 비효율을 해결하기 위해 제작한 웹 퀴즈 플랫폼입니다. 과목·단원별 문제 데이터를 구조화하고 즉각적인 채점 피드백과 오답 집중 복습 흐름을 제공해 시험 대비 회독 효율을 높였습니다.",
    role: "Solo Planning, UI/UX & Frontend Engineering",
    metrics: [
      { label: "Core Loop", value: "Quiz → Mistake Note → Retry" },
      { label: "Deployment", value: "Vercel Edge Static" },
      { label: "Focus", value: "Fast Mobile & Keyboard UX" },
    ],
    highlights: [
      "과목·단원별 객관식/단답형 문제 데이터를 타입 안전한 JSON 구조로 모델링해 신규 시험 세트 확장성 확보",
      "오답 자동 수집 및 취약 문항 재풀이(Wrong-Answer Loop) UX 설계로 짧은 시간 내 회독 효율 극대화",
      "모바일 환경에서도 빠르게 문제를 풀고 해설을 확인할 수 있는 경량 반응형 인터페이스 구현",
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
        topic: "학습 상태 유지 방식",
        considered: "회원가입 및 서버 DB 기반 학습 이력 저장",
        chosen: "로그인 없는 브라우저 로컬 영속화 + 구조화 문제 은행",
        rationale:
          "시험 직전 링크만 열면 곧바로 문제를 풀 수 있도록 진입 마찰을 완전히 제거하는 방향으로 설계했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "문제 수가 늘어날수록 같은 순서를 기계적으로 외우게 되어 실제 시험 전이 효과가 떨어지는 문제",
        solution:
          "문제 및 보기 셔플 모드와 오답 전용 재응시 필터를 결합해 위치 암기가 아닌 개념 인출 중심의 반복 학습이 가능하도록 개선했습니다.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    demoUrl: "https://exam-hub-gold.vercel.app/",
  },
  {
    id: "09",
    slug: "nsmc-sentiment-lab",
    title: "NSMC Sentiment Lab",
    subtitle: "Pretrained klue/bert-base vs. From-Scratch Transformer Comparative Study",
    category: "AI / NLP Research",
    filterCategory: "AI & Research",
    status: "In Progress",
    accent: "purple",
    year: "2026",
    description:
      "한국어 영화 리뷰(NSMC 20만 건) 기반 klue/bert-base(90.30%)와 직접 구현 경량 트랜스포머(83.54%, 25.3배 경량) 비교 연구",
    overview:
      "한국어 영화 리뷰 데이터셋(NSMC 20만 건)을 대상으로 사전학습 모델(`klue/bert-base`, 1.11억 파라미터) 미세 조정과 PyTorch로 바닥부터 직접 구현한 경량 트랜스포머(437만 파라미터, 25.3배 경량)를 대조 실험하는 NLP 비교 연구입니다. 시험 데이터 49,997건을 엄격히 격리한 검증 파이프라인(Train 119,996 / Val 29,999)에서 성능·학습 효율뿐만 아니라 문장 길이·대조 구문·오분류 확신도 패턴의 구조적 차이를 정량 분석하고 있습니다.",
    role: "Team Lead, NLP Modeling & Custom Transformer Implementation",
    metrics: [
      { label: "Baseline A (110.6M)", value: "90.30% Val Acc" },
      { label: "Custom B (4.37M)", value: "83.54% Val Acc" },
      { label: "Efficiency", value: "25.3× Lighter · 7.3× Faster" },
    ],
    highlights: [
      "PyTorch로 Scaled Dot-Product/Multi-Head Attention, Learnable Positional Embedding, 2층 인코더 및 Masked Mean Pooling 분류기를 바닥부터 직접 구현해 5에폭(2분 57초) 만에 검증 정확도 83.54%(Macro-F1 0.8354) 달성",
      "`klue/bert-base` 전체 미세 조정 기준선(3에폭, 21분 34초, 검증 정확도 90.30% · Macro-F1 0.9030) 및 0번 기준(최빈 클래스 50.12% · Macro-F1 0.3338)과 동일 분할·토크나이저 환경에서 공정 비교",
      "검증 29,999건 길이 구간·구문별 오류 진단을 통해 긴 문장(33~64토큰)에서의 A−B 격차 확대(+5.77%p → +7.89%p), 대조 구문 취약 사례(A 정답·B 오답 3,087건) 및 BERT 후반 에폭 과신 패턴을 실측 규명",
    ],
    architecture: [
      {
        layer: "Data Pipeline",
        title: "NSMC Cleaning, Stratified Split & Test Isolation",
        detail:
          "결측·공백 정제(학습 149,995건), `SEED=42` 8:2 계층 분할, 시험 49,997건 메모리 격리 및 `klue/bert-base` 서브워드 일괄 텐서 토큰화(`MAX_LEN=64`)",
      },
      {
        layer: "Track A (Baseline)",
        title: "klue/bert-base Fine-Tuning (110.6M)",
        detail:
          "`AutoModelForSequenceClassification` `[CLS]` 헤드 전체 미세 조정 (`LR=2e-5`, Linear Warmup 10%, `AMP FP16`, 에폭별 Google Drive 체크포인트 복원)",
      },
      {
        layer: "Track B (Custom)",
        title: "From-Scratch PyTorch Transformer (4.37M)",
        detail:
          "Token + Learnable Positional Embedding → 2층 4헤드 인코더(`d_model=128`, `d_ff=256`, GELU) → 패딩 제외 Masked Mean Pooling → Linear 분류기",
      },
      {
        layer: "Diagnostics",
        title: "Learning Curves & Subgroup Error Analysis",
        detail:
          "실험 번호(`E00~E02`) 자동 집계 표, 학습 곡선 시각화, 토큰 길이 구간별 정확도 및 불일치·공통 오답(1,851건) 정량 진단",
      },
    ],
    decisions: [
      {
        topic: "토크나이저 통제 및 평가 공정성",
        considered: "모델별 상이한 토크나이저 선적용",
        chosen: "기준선 A·팀 모델 B 동일 서브워드 토크나이저(32k) 고정 후 후속 Ablation 분리",
        rationale:
          "중간 비교(`E01` vs `E02`)에서 입력 표현 변수를 통제해야 사전학습 유무와 인코더 깊이(12층 vs 2층)의 순수한 차이를 검증할 수 있으며, 파라미터의 93.7%(410만 개)가 임베딩에 집중된 구조를 확인해 음절 단위 비교 실험(`E03`)의 근거를 확보했습니다.",
      },
      {
        topic: "문장 표현 풀링 및 혼합 정밀도 학습",
        considered: "단순 평균 풀링 + FP32 단정밀도 학습",
        chosen: "Masked Mean Pooling + `torch.amp.autocast(FP16)` + 체크포인트 자동 복원",
        rationale:
          "사전학습 없는 2층 모델에서 패딩 토큰 희석을 막기 위해 `attention_mask` 기반 마스킹 평균 풀링을 적용했고, Colab 무료 T4의 30분 제한 안에서 전체 파이프라인을 26분 19초 만에 안정적으로 완주했습니다.",
      },
    ],
    troubleshooting: [
      {
        problem:
          "Colab T4에서 `torch.amp.autocast(FP16)` 혼합 정밀도를 적용할 때 어텐션 패딩 마스크 값으로 흔히 쓰는 `-1e9`를 대입하면 FP16 표현 범위(±65,504)를 초과해 `NaN`/오버플로우가 발생할 위험",
        solution:
          "`scaled_dot_product_attention` 내부 마스킹에 `torch.finfo(scores.dtype).min`을 적용해 FP16/FP32 어떤 정밀도에서도 안전하게 패딩 어텐션을 0으로 차단하도록 구현했습니다.",
      },
      {
        problem:
          "초기 가설과 달리 팀 모델 B는 5에폭까지 Val Loss(`0.4321→0.3707`)가 지속 하락해 과적합보다 대조 구문·장문 문맥 표현력 한계가 드러났고, 반대로 기준선 A(BERT)는 1→3에폭 Val Loss(`0.2455→0.2734`)가 상승하며 오분류에서도 신뢰도 `0.95~0.99`로 과신하는 현상 발견",
        solution:
          "길이 구간별·부정/대조 구문별·불일치/공통 오답(3,087건 / 1,851건) 자동 진단 파이프라인을 구축해 원인을 실측으로 분리하고, 음절 토크나이저·인코더 층 수·데이터 규모 축소 비교 실험으로 후속 검증 계획을 구체화했습니다.",
      },
    ],
    roadmap: [
      {
        phase: "Next 01 · Tokenization (E03)",
        title: "서브워드(32k) vs 음절 단위 토크나이저 비교",
        detail:
          "파라미터의 93.7%를 차지하는 서브워드 임베딩 희소성이 팀 모델 B 성능에 미치는 영향을 음절 단위 모델과 정량 비교",
      },
      {
        phase: "Next 02 · Depth & Scale (E04~E09)",
        title: "인코더 깊이(1·2·4층) 및 데이터 규모(5K·20K·120K) Ablation",
        detail:
          "층 수 증가에 따른 대조·장문 정확도 변화와 데이터 축소 시 사전학습 유무(A vs B)별 성능 하락 폭 측정",
      },
      {
        phase: "Next 03 · Interpretability & Test",
        title: "어텐션 가중치 시각화 및 격리 Test(49,997건) 최종 평가",
        detail:
          "대조·반어 문장의 멀티 헤드 어텐션 히트맵 분석을 완료하고, 격리된 시험 데이터에 대한 최종 1회 평가 결과로 리포트 마무리",
      },
    ],
    techStack: [
      "Python",
      "PyTorch",
      "Hugging Face",
      "klue/bert-base",
      "Transformer",
      "FP16 AMP",
    ],
  },
];

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All",
  "Product & Web",
  "AI & Research",
  "Collaboration",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1],
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0],
  };
}
