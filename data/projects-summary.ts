import type {
  ProjectFilterCategory,
  ProjectSection,
  ProjectSectionMeta,
  ProjectSummary,
} from "./project-types";

export const PROJECTS_SUMMARY: ProjectSummary[] = [
  {
    id: "01",
    slug: "yeobaek",
    title: "여백 (Yeobaek)",
    subtitle: "Local-First Minimal Writing & Personal Productivity App",
    section: "featured",
    category: "Product Engineering",
    filterCategory: "Featured",
    status: "Live",
    accent: "emerald",
    year: "2026",
    description:
      "타이포그래피 중심의 Local-First 미니멀 글쓰기 & 개인 생산성 앱 (Web · Windows · Android/iOS)",
    problemSummary:
      "메모·할 일·캘린더가 여러 앱에 흩어지고, 개인 노트를 외부 서버에 종속시키거나 오프라인 지연이 생기는 문제",
    focusAreas: [
      "Product Design",
      "Frontend Engineering",
      "Data Management",
      "Local-first Architecture",
      "Data Synchronization",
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
    section: "featured",
    category: "Product Engineering / Data",
    filterCategory: "Featured",
    status: "Live",
    accent: "blue",
    year: "2026",
    description:
      "결제 직후 3초 만에 한 줄로 기록하는 Local-First 달력 메인 개인 가계부 PWA (자연어 파서 · Google Drive 무중단 동기화 · 4종 색감 프리셋 · 월간 리포트)",
    problemSummary:
      "카테고리·날짜·금액을 여러 단계로 선택해야 하는 입력 마찰과, 모바일 한 손 조작 및 좁은 달력 시인성 한계로 기록이 중단되는 문제",
    focusAreas: [
      "Natural Language Input",
      "HCI & Mobile Ergonomics",
      "Local-First Cloud Sync",
      "Financial Reporting",
    ],
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Dexie.js",
      "Google Drive API",
      "PWA",
    ],
    githubUrl: "https://github.com/Default-Plus/sem-ledger",
    demoUrl: "https://sem-ledger.vercel.app/",
  },
  {
    id: "03",
    slug: "archive-cat",
    title: "ARCHIVE_CAT",
    subtitle: "Hybrid RAG Knowledge Assistant & Persistent Vector Archive",
    section: "featured",
    category: "AI Engineering",
    filterCategory: "Featured",
    status: "Active",
    accent: "purple",
    year: "2026",
    description:
      "로컬 벡터 DB(ChromaDB)와 Gemini API 기반의 도큐먼트 아카이브 및 런타임 지식 검색 어시스턴트",
    problemSummary:
      "디스코드 채널과 문서에 흩어진 지식을 다시 찾기 어렵고, 외부 임베딩 API 비용과 오학습 롤백 문제가 발생하는 문제",
    focusAreas: [
      "Retrieval-Augmented Generation",
      "Embedding",
      "Vector Search",
      "Document Processing",
      "AI Application Architecture",
    ],
    techStack: [
      "Python",
      "ChromaDB",
      "Sentence-Transformers",
      "Gemini API",
      "Discord.py",
      "RAG",
    ],
    githubUrl: "https://github.com/Default-Plus/archive-cat-rag",
  },
  {
    id: "04",
    slug: "nsmc-sentiment-lab",
    title: "NSMC Sentiment Lab",
    subtitle: "Pretrained klue/bert-base vs. From-Scratch Transformer Comparative Study",
    section: "research",
    category: "Machine Learning / NLP",
    filterCategory: "AI & Research",
    status: "Completed",
    accent: "purple",
    year: "2026",
    description:
      "한국어 영화 리뷰(NSMC 20만 건) 기반 klue/bert-base(Test 90.33%)와 직접 구현 경량 트랜스포머(Test 83.24%, 25.3배 경량) 10종 통제 비교 연구",
    problemSummary:
      "사전학습 대형 모델과 경량 직접 구현 모델 간 정확도·효율·오류 패턴(대조 구문·고신뢰 과신)의 구조적 차이를 10종 통제 실험으로 규명한 연구",
    focusAreas: [
      "Machine Learning",
      "NLP",
      "Model Evaluation",
      "Custom Transformer",
      "Error Diagnostics",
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
  {
    id: "05",
    slug: "penbridge",
    title: "PenBridge",
    subtitle: "120Hz Low-Latency Secondary Display & Windows Ink Stylus Bridge",
    section: "technical",
    category: "Systems Engineering",
    filterCategory: "Technical Challenges",
    status: "Live",
    accent: "blue",
    year: "2026",
    description:
      "iPad(Apple Pencil 무설치 Safari PWA)와 Galaxy Tab(S Pen)을 120Hz 저지연 확장 서브모니터 및 Windows Ink 액정 타블렛으로 전환하는 네이티브 브리지 (Rust · Kotlin · WebCodecs)",
    problemSummary:
      "유료 앱이나 커널 드라이버 설치 없이 태블릿(Galaxy Tab · iPad)을 Windows 120Hz 저지연 액정 타블렛으로 연결하는 시스템 통신 과제",
    focusAreas: [
      "Systems Engineering",
      "Cross-platform Communication",
      "Streaming",
      "GPU Zero-Copy",
      "Windows Ink",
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
    id: "06",
    slug: "chan-fridge",
    title: "찬 (Chan)",
    subtitle: "One-Line Natural-Language Fridge, Expiry D-Day & Shopping Loop PWA",
    section: "other",
    category: "Everyday Utility / Local-First PWA",
    filterCategory: "Other Experiments",
    status: "Live",
    accent: "emerald",
    year: "2026",
    description:
      "한 줄 자연어 입력으로 식재료·소비기한(D-day)·장보기 순환까지 챙기는 Local-First 모바일 PWA",
    problemSummary:
      "냉장고 식재료의 소비기한을 놓쳐 폐기하고, 다 쓴 재료가 장보기 목록으로 이어지지 않는 생활 불편",
    focusAreas: [
      "Natural Language Input",
      "Repository Pattern",
      "Offline PWA",
      "Calendar Export (.ics)",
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
    id: "07",
    slug: "cafe-de-receipt",
    title: "Café De Receipt",
    subtitle: "Interactive Web Audio Ambient Mixer & Receipt Printer",
    section: "other",
    category: "Interactive / Web Audio",
    filterCategory: "Other Experiments",
    status: "Live",
    accent: "blue",
    year: "2026",
    description:
      "Web Audio API 멀티트랙 앰비언트 믹서와 에디토리얼 감열지 영수증 프린터를 결합한 클라이언트 완결형 집중 웹 앱",
    problemSummary:
      "로그인이나 복잡한 설정 없이 즉시 집중 분위기를 만들고, 오늘의 목표를 감성적인 오브제로 기록하고 싶은 니즈",
    focusAreas: [
      "Web Audio API",
      "Interactive UX",
      "Client-Side Architecture",
      "High-DPI Export",
    ],
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Web Audio API",
      "Tailwind CSS",
      "html2canvas",
    ],
    githubUrl: "https://github.com/Default-Plus/Cafe_De_Receipt",
    demoUrl: "https://cafe-de-receipt.vercel.app/",
  },
  {
    id: "08",
    slug: "bowone-portfolio",
    title: "BOWONE Portfolio",
    subtitle: "Artist Portfolio Renewal, Data Schema & CI/CD Security Architecture",
    section: "other",
    category: "Web Architecture / Collaboration",
    filterCategory: "Other Experiments",
    status: "Live",
    accent: "amber",
    year: "2026",
    description:
      "멀티미디어 아티스트 포트폴리오 리뉴얼을 위한 확장형 데이터 스키마 설계 및 배포·보안 파이프라인 구축",
    problemSummary:
      "270+ 비정형 미디어 자산의 유지보수 한계와 비개발자 협업자의 자율 운영·인증 보안 구조 확보 과제",
    focusAreas: [
      "Data Schema Migration",
      "Collaboration & Handoff",
      "CI/CD Pipeline",
      "Security Review",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "CI/CD"],
    demoUrl: "https://portfolio-bowone.vercel.app/",
  },
  {
    id: "09",
    slug: "exam-hub",
    title: "Exam Hub",
    subtitle: "Structured Exam Quiz & Mistake Review Platform",
    section: "other",
    category: "EdTech / Web App",
    filterCategory: "Other Experiments",
    status: "Live",
    accent: "blue",
    year: "2026",
    description:
      "전공 시험 대비를 위한 구조화 퀴즈 풀이, 오답 노트 및 반복 학습 최적화 웹 플랫폼",
    problemSummary:
      "PDF와 필기에 흩어진 시험 예상 문제를 모바일에서 반복 회독하고 오답만 모아 복습하기 어려운 불편",
    focusAreas: [
      "Data Modeling",
      "Learning UX",
      "Client State Persistence",
      "Mobile-First UI",
    ],
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Vercel"],
    demoUrl: "https://exam-hub-gold.vercel.app/",
  },
];

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All",
  "Featured",
  "AI & Research",
  "Technical Challenges",
  "Other Experiments",
];

export const PROJECT_SECTIONS: ProjectSectionMeta[] = [
  {
    key: "featured",
    filter: "Featured",
    index: "01",
    title: "Featured Projects",
    subtitle:
      "문제 정의부터 데이터 설계·AI 파이프라인·실제 배포까지 제품 완성도를 대표하는 핵심 프로젝트",
  },
  {
    key: "research",
    filter: "AI & Research",
    index: "02",
    title: "AI & Research",
    subtitle:
      "모델 구조 구현, 공정한 실험 통제, 정량 오류 진단을 통해 AI/ML 원리를 검증하는 연구 프로젝트",
  },
  {
    key: "technical",
    filter: "Technical Challenges",
    index: "03",
    title: "Technical Challenges",
    subtitle:
      "OS 경계, GPU Zero-Copy 스트리밍, 크로스플랫폼 통신 등 로우레벨 엔지니어링 난제를 해결한 프로젝트",
  },
  {
    key: "other",
    filter: "Other Experiments",
    index: "04",
    title: "Other Experiments",
    subtitle:
      "일상의 불편 해결, 브라우저 API 실험, 외부 협업 아키텍처와 보안 점검을 수행한 보조 프로젝트",
  },
];

export function getFeaturedProjects(): ProjectSummary[] {
  return PROJECTS_SUMMARY.filter((p) => p.section === "featured");
}

export function getProjectsBySection(section: ProjectSection): ProjectSummary[] {
  return PROJECTS_SUMMARY.filter((p) => p.section === section);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectSummary | null;
  next: ProjectSummary | null;
} {
  const index = PROJECTS_SUMMARY.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev:
      index > 0
        ? PROJECTS_SUMMARY[index - 1]
        : PROJECTS_SUMMARY[PROJECTS_SUMMARY.length - 1],
    next:
      index < PROJECTS_SUMMARY.length - 1
        ? PROJECTS_SUMMARY[index + 1]
        : PROJECTS_SUMMARY[0],
  };
}
