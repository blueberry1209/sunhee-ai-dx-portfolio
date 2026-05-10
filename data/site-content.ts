export const siteMeta = {
  name: "최선희",
  role: "AI 리터러시 · DX 교육 강사",
  tagline: "생성형 AI를 현업에 바로 적용하는 실습형 워크숍",
  intro:
    "기업, 공공기관, 사회서비스 현장의 업무 흐름에 맞춰 비전공자도 쉽게 따라오는 AI·DX 교육을 설계하고 운영합니다.",
  email: "amyk87851@gmail.com"
};

export const contactMailto = `mailto:${siteMeta.email}?subject=${encodeURIComponent(
  "교육 문의드립니다"
)}&body=${encodeURIComponent(`이름:
소속:
연락처:
교육 주제:
희망 일정:

문의 내용:
`)}`;

export const navItems = [
  { label: "교육 프로그램", href: "#programs" },
  { label: "교육 과제 설계", href: "#design" },
  { label: "운영 사례", href: "#experience" },
  { label: "교육 산출물", href: "#outcomes" },
  { label: "신뢰 근거", href: "#trust" },
  { label: "교육 문의", href: "#contact" }
];

export const seoKeywords = [
  "최선희",
  "AI 리터러시 강사",
  "DX 교육",
  "생성형 AI 활용 교육",
  "업무 자동화 교육",
  "공공기관 AI 교육",
  "기업 교육 강사"
];

export const heroLabel = "Hands-on DX Training Specialist";

export const heroTitle = ["조직의 AI 활용 역량을 높이는", "실습형 DX 교육"];

export const heroBadges = [
  "AI 리터러시",
  "생성형 AI 실습",
  "업무 자동화",
  "공공기관·기업 교육",
  "Google Workspace 협업 도구"
];

export const heroStats = [
  { value: "96.5점", label: "만족도 평가" },
  { value: "50개+", label: "학교·공공기관 출강" },
  { value: "5년+", label: "AI·DX 교육 경력" }
];

export const strengths = [
  {
    title: "비전공자 친화형",
    description: "낯선 기술도 쉽게 이해하고 직접 활용할 수 있도록 설명합니다."
  },
  {
    title: "현장 맞춤형 설계",
    description: "기관 성격과 교육 목적에 맞춰 주제, 난이도, 실습 흐름을 조정합니다."
  },
  {
    title: "결과물 중심 운영",
    description: "듣고 끝나는 교육이 아니라 실제 문서, 콘텐츠, 프로젝트 결과물을 남깁니다."
  }
];

export const lecturePrograms = [
  {
    label: "공공기관·기업 실무자 교육",
    title: "생성형 AI 활용 교육",
    description: "문서 작성, 프롬프트 설계, 콘텐츠 제작을 중심으로 실무에 바로 적용하는 AI 활용 교육"
  },
  {
    label: "복지기관 및 교육 현장",
    title: "AI 리터러시 및 위험 인식 교육",
    description: "AI의 원리와 한계, 할루시네이션, 개인정보, 저작권, 편향 리스크를 이해하고 안전하게 활용하는 교육"
  },
  {
    label: "기업·기관 실무자",
    title: "업무 자동화 워크숍",
    description: "반복 문서 작업과 업무 흐름을 개선하는 실습형 자동화 교육"
  },
  {
    label: "비개발자 실습 교육",
    title: "바이브코딩 워크숍",
    description: "비개발자도 AI와 함께 웹서비스 프로토타입을 만들어보는 제작형 워크숍"
  }
];

export const designTasks = [
  {
    id: "제1교육 과제",
    title: "생성형 AI 실무 활용 교육",
    status: "운영 중",
    content: ["프롬프트 설계", "문서 작성 자동화", "보고서·안내문·홍보문 작성 실습"],
    painPoints: [
      "AI를 어디에 써야 할지 모름",
      "결과물을 그대로 믿어도 되는지 판단이 어려움",
      "업무에 적용하는 구체적 방법이 부족함"
    ],
    outputs: ["업무용 프롬프트 템플릿", "문서 작성 예시", "AI 활용 체크리스트"]
  },
  {
    id: "제2교육 과제",
    title: "AI 리터러시 및 위험 인식 교육",
    status: "운영 중",
    content: ["AI 원리와 한계 이해", "할루시네이션 탐지", "개인정보·저작권·편향 리스크 점검"],
    painPoints: [
      "AI 답변의 오류를 검토하기 어려움",
      "민감정보와 저작권 위험을 판단하기 어려움",
      "조직 내 안전한 활용 기준이 부족함"
    ],
    outputs: ["AI 위험 인식 체크리스트", "할루시네이션 탐지 활동지", "개인정보·저작권 점검표"]
  },
  {
    id: "제3교육 과제",
    title: "업무 자동화·바이브코딩·데이터 활용",
    status: "확장 중",
    content: ["업무 자동화 실습", "데이터 탐구 및 시각화", "바이브코딩 기반 웹페이지 제작"],
    painPoints: [
      "디지털 도구를 업무나 프로젝트에 연결하기 어려움",
      "데이터와 AI를 활용한 결과물 제작 경험이 부족함",
      "비개발자가 웹서비스 제작을 어렵게 느낌"
    ],
    outputs: ["자동화 실습 예시", "데이터 시각화 결과물", "바이브코딩 기반 웹페이지"]
  }
];

export const experienceItems = [
  {
    date: "2026.05",
    title: "SK하이닉스 하인슈타인 전문강사",
    audience: "경기도 중·고등학생",
    topic: "SDGs 기반 데이터 탐구 및 AI 프로젝트",
    format: "바이브코딩 중심 프로젝트형 수업",
    output: "데이터 기반 문제 해결 웹 프로젝트"
  },
  {
    date: "2025.06 · 2026.04",
    title: "여주시사회복지협의회",
    audience: "사회서비스 종사자",
    topic: "생성형 AI·Canva·Google 협업 도구 기반 디지털 실무 교육",
    format: "회차별 실습형 워크숍",
    output: "공문·보고서·홍보 콘텐츠·뉴스레터"
  },
  {
    date: "2025.04",
    title: "한국정신재활시설협회",
    audience: "복지기관 실무자",
    topic: "클로바노트·Gemini 활용 상담기록 및 보고서 작성 교육",
    format: "업무 사례 기반 실습",
    output: "상담기록 정리 예시·보고서 초안"
  },
  {
    date: "2024.09",
    title: "파주여성새로일하기센터",
    audience: "AI융합코딩 진로 예비강사",
    topic: "생성형 AI 기반 콘텐츠 제작 및 활용 교육",
    format: "강사양성과정 실습",
    output: "교육 콘텐츠 제작 결과물"
  },
  {
    date: "2024 ~ 2026",
    title: "경기도 중·고등학교",
    audience: "중·고등학생",
    topic: "생성형 AI 기반 디지털 콘텐츠 제작 교육",
    format: "교과 연계 실습형 교육",
    output: "AI 기반 콘텐츠 결과물"
  },
  {
    date: "2024.11",
    title: "경기도 초등학교",
    audience: "초등학생",
    topic: "인터넷 윤리 및 딥페이크 예방교육",
    format: "사례 이해 중심 참여형 수업",
    output: "디지털 시민성 활동지"
  },
  {
    date: "2023.06",
    title: "SK 장애청소년 정보화 역량 강화교육",
    audience: "특수학교 장애 청소년",
    topic: "정보화 역량 강화 및 디지털 활용 교육",
    format: "대상 맞춤 실습형 교육",
    output: "디지털 활용 결과물"
  },
  {
    date: "2021 ~ 2026",
    title: "서울·경기·인천 초·중·고 50개교 이상",
    audience: "학생 및 교사",
    topic: "AI·디지털 리터러시 교육",
    format: "학교 맞춤형 출강",
    output: "실습 활동지 및 프로젝트 결과물"
  }
];

export const sectionImages = {
  experience: {
    src: "/portfolio-photos/students.jpg",
    alt: "교육생이 참여 중인 디지털 교육 현장"
  },
  heinstein: {
    src: "/portfolio-photos/heinstein-class.jpg",
    alt: "하인슈타인 수업 현장"
  },
  classroom: {
    src: "/portfolio-photos/my-class.png",
    alt: "생성형 AI 실습 수업 현장"
  },
  banner: {
    src: "/portfolio-photos/banner.jpg",
    alt: "사회서비스 종사자 디지털 역량강화교육 배너"
  }
};

export const outcomes = [
  "AI 프롬프트 설계안",
  "업무 문서 자동화 예시",
  "AI 위험 인식 체크리스트",
  "카드뉴스·뉴스레터 콘텐츠",
  "생성형 AI 이미지·영상 콘텐츠",
  "데이터 탐구·시각화 결과물",
  "바이브코딩 기반 웹페이지",
  "프로젝트 발표 자료",
  "기관 맞춤형 실습 활동지"
];

export const trustHighlights = [
  "공공기관, 기업 현장에도 잘 맞는 안정적인 진행",
  "비전공자도 부담 없이 따라오는 실습 중심 구성",
  "교육 목적에 맞춰 주제와 난이도 조정 가능"
];

export const testimonials = [
  "교육 내용이 업무와 직접 연결되어 매우 도움이 되었습니다.",
  "상세하고 이해하기 쉬운 설명이 좋았습니다.",
  "전문성 있는 강사님의 교육이라 좋았습니다.",
  "친절한 설명과 안정적인 진행이 인상적이었습니다."
];

export const certificates = [
  "Google 공인 교육 전문가 레벨 1·2 · 제미나이 교육자 인증 / Google for Education",
  "정보처리기사 / 한국산업인력공단",
  "데이터 분석 준전문가 ADsP / 한국데이터산업진흥원",
  "AI-POT 2급 AI 프롬프트 활용능력 / 한국생산성본부",
  "ITQ OA 마스터 / 한국생산성본부",
  "컴퓨터활용능력 2급 / 대한상공회의소",
  "COS PRO 2급 Python / YBM"
];
