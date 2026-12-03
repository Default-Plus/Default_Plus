export interface TimelineItem {
  period: string;
  badge: string;
  title: string;
  subtitle?: string;
  summary: string;
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  levelNote: string;
  items: string[];
}

export interface InterestItem {
  index: string;
  title: string;
  detail: string;
}

export interface GrowthDirectionItem {
  index: string;
  area: string;
  title: string;
  detail: string;
}

export const SITE_CONFIG = {
  brand: "DEFAULT_PLUS",
  url: "https://default-plus.vercel.app",
  handle: "Default_Plus",
  role: "Product Engineer & Designer",
  secondaryStrengths: [
    "Frontend & UI/UX",
    "AI / Machine Learning",
    "Backend Engineering",
  ],
  slogan: "Beyond the Default.",
  tagline: "Adding Value to the Default.",
  introStatement: "문제를 정의하고, 작동하는 제품까지.",
  location: "Seoul / KR",
  email: "default_plus@naver.com",
  githubUrl: "https://github.com/Default-Plus",
  githubHandle: "@DEFAULT_PLUS",
  discordHandle: "@DEFAULT_PLUS",
  discordCopyValue: "DEFAULT_PLUS",
  version: "v2.2",
} as const;

export const ABOUT_INTRO = {
  eyebrow: "Product Engineer & Designer",
  headline: "Beyond the Default.",
  lead: "문제를 정의하고, 디자인하고, 작동하는 제품까지 완성합니다.",
  body: "UI/UX와 프론트엔드 감각을 바탕으로 사용자의 불편을 구조화하고, 문제에 맞는 데이터 설계·백엔드·AI 파이프라인을 연결해 실제 손에 잡히는 제품을 만드는 엔지니어를 지향합니다.",
} as const;

export const ENGINEERING_INTERESTS: InterestItem[] = [
  {
    index: "01",
    title: "Product Engineering",
    detail:
      "문제 정의, 정보 구조, 인터랙션, 데이터 영속화와 배포까지 하나의 제품 경험을 끝까지 책임지는 엔지니어링",
  },
  {
    index: "02",
    title: "AI / Machine Learning",
    detail:
      "RAG 검색 파이프라인, 임베딩·벡터 검색, NLP 모델 비교 실험과 오류 진단을 통해 AI 기능의 원리와 한계를 이해하고 제품에 연결",
  },
  {
    index: "03",
    title: "Backend Engineering",
    detail:
      "데이터 모델링, 동기화·인증 흐름, 보안 경계(OAuth·리다이렉트 검증) 등 신뢰성 있는 서버·데이터 계층 학습 및 실전 적용",
  },
  {
    index: "04",
    title: "User Experience",
    detail:
      "빠른 초기 응답, 오프라인 즉시성, 절제된 타이포그래피와 여백을 통해 사용자가 방해받지 않고 목적을 달성하는 경험 설계",
  },
  {
    index: "05",
    title: "Software Architecture",
    detail:
      "문제 규모에 맞는 단순하고 명료한 경계(Adapter/Repository 패턴, 플랫폼 브릿지 분리)를 선택해 유지보수성을 높이는 구조 설계",
  },
];

export const CORE_PRINCIPLES = [
  {
    index: "01",
    title: "Redefine, Don't Repeat",
    description:
      "기존의 관성을 그대로 복제하지 않습니다. 사용자가 당연하게 참아온 입력 마찰과 구조적 불편을 다시 정의해 더 나은 기본값(Default)을 만듭니다.",
  },
  {
    index: "02",
    title: "Pragmatic Architecture",
    description:
      "과도한 복잡함을 경계합니다. 문제의 규모와 목적에 맞춰 유지보수하기 쉽고 검증 가능한 기술 구조를 선택합니다.",
  },
  {
    index: "03",
    title: "Basics & Narrative",
    description:
      "화려한 장식보다 빠른 로딩, 예외 상황에서도 무너지지 않는 기본기, 그리고 여백과 마이크로카피까지 일관된 제품 서사를 중요하게 봅니다.",
  },
] as const;

export const GROWTH_DIRECTIONS: GrowthDirectionItem[] = [
  {
    index: "01",
    area: "Core Focus",
    title: "Product Engineering 중심 역량 심화",
    detail:
      "기획·UX 판단과 프론트엔드·데이터 아키텍처 구현을 유기적으로 연결해, 실제 사용자가 지속적으로 쓰는 완성도 높은 제품을 만드는 역량을 핵심 축으로 다지고 있습니다.",
  },
  {
    index: "02",
    area: "Expanding",
    title: "Backend Engineering 학습 및 실전 적용",
    detail:
      "현재까지 Local-First·클라이언트 중심 제품 경험이 많았기 때문에, 데이터 모델링·API 설계·인증·동기화·인프라 등 백엔드 엔지니어링 기초를 실제 프로젝트에 단계적으로 적용하며 확장하고 있습니다.",
  },
  {
    index: "03",
    area: "Deepening",
    title: "AI / ML 기능의 원리 이해와 품질 평가",
    detail:
      "단순 API 호출을 넘어 임베딩·검색 품질·모델 구조(Transformer)·오류 진단을 직접 실험하며, AI 기능이 실제로 언제 잘 작동하고 언제 실패하는지 정량적으로 평가하는 능력을 키우고 있습니다.",
  },
  {
    index: "04",
    area: "Engineering Habit",
    title: "AI 도구를 활용하되 스스로 이해하고 검증하는 개발",
    detail:
      "AI 코딩 도구를 생산성 레버리지로 적극 활용하지만, 생성된 구조와 트러블슈팅 원인을 직접 코드 레벨에서 역추적하고 테스트·검증해 온전히 내 지식으로 소화하는 개발 방식을 원칙으로 삼고 있습니다.",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: "2024 — Present",
    badge: "Independent",
    title: "Independent Product Engineer",
    subtitle: "Default_Plus",
    summary:
      "웹·크로스플랫폼 프로덕트 기획·설계·개발, AI/RAG 실험 및 외부 협업 아키텍처·보안 리뷰 수행",
  },
  {
    period: "2024.12 — 2025.01",
    badge: "Experience",
    title: "IT Operations & Web/Graphic Design",
    subtitle: "Contract",
    summary:
      "사내 IT 시스템 운영 지원 및 웹·그래픽 디자인 실무 수행",
  },
  {
    period: "2022 — Present",
    badge: "Education",
    title: "B.S. in AI Convergence",
    subtitle: "AI Engineering · MIS",
    summary:
      "인공지능공학(주트랙)과 경영정보시스템(부트랙)을 기반으로 AI 모델링·데이터 파이프라인과 프로덕트 설계를 병행 학습",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Product & Frontend Engineering",
    subtitle: "실제 배포 제품에서 반복적으로 설계·구현한 핵심 웹 스택",
    levelNote: "Core Applied",
    items: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "IndexedDB / Dexie.js",
      "PWA / Service Worker",
      "Tiptap",
      "Web Audio API",
      "React Three Fiber",
    ],
  },
  {
    category: "AI / ML & Data Pipelines",
    subtitle: "RAG 애플리케이션 및 학부 NLP 비교 연구에 적용한 스택",
    levelNote: "Applied & Researching",
    items: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "ChromaDB",
      "Sentence-Transformers",
      "Gemini API",
      "Discord.py",
    ],
  },
  {
    category: "Backend, Cross-Platform & Infra",
    subtitle: "동기화·인증·멀티플랫폼 배포 및 시스템 도전에 사용한 스택",
    levelNote: "Expanding in Practice",
    items: [
      "Next.js Route Handlers",
      "Google Drive API v3",
      "OAuth 2.0 / PKCE",
      "Electron",
      "Capacitor (Android)",
      "Vercel",
      "GitHub Actions CI/CD",
      "Rust (PenBridge)",
      "Kotlin (PenBridge)",
    ],
  },
];
