/** 퀴즈에서 선택지에 노출되는 텍스트와, 결과 집계용 언어 태그 (화면에는 태그 미표시) */
export type QuizOption = {
  text: string;
  /** 파트너 id와 동일한 문자열. `c`만 예외로 계산 시 `cpp`에 합산 */
  languages: readonly string[];
};

export type QuizQuestion = {
  id: number;
  question: string;
  options: readonly [QuizOption, QuizOption];
};

export const quizQuestions: readonly QuizQuestion[] = [
  {
    id: 1,
    question: "연인의 옷 스타일이 매번 다르다면?",
    options: [
      { text: "예측할 수 없어서 더 끌려..", languages: ["javascript", "swift"] },
      {
        text: "변함없는 게 더 좋아. 10년째 변함없는 수트 스타일이 더 좋은걸?",
        languages: ["java", "csharp"],
      },
    ],
  },
  {
    id: 2,
    question: "연인과 대화 스타일은?",
    options: [
      { text: "말하지 않아도 다 알아. 넌 내 마음의 가독성 1위니까.", languages: ["python", "javascript"] },
      {
        text: "모호한 말 대신 명확하게 말해줘. 애매한 말은 Syntax Error 일 뿐.",
        languages: ["cpp", "rust", "typescript"],
      },
    ],
  },
  {
    id: 3,
    question: "단둘이 있을 때의 유머는?",
    options: [
      { text: "선을 가끔 넘지만 웃겨. 후회는 나중에", languages: ["javascript"] },
      { text: "예의 없는 드립은 내 사전엔 없어. 농담도 선을 지켜서 해줘.", languages: ["java", "typescript"] },
    ],
  },
  {
    id: 4,
    question: "우리만의 '비밀 암호'?",
    options: [
      { text: "오직 너와 나만 부를 수 있는 암호가 있다면 너무 설레.. 🔐", languages: ["cpp", "swift"] },
      { text: "그런 건 유치해.", languages: ["python"] },
    ],
  },
  {
    id: 5,
    question: "싸웠을 때 연인의 태도는?",
    options: [
      { text: "미안해, 내가 다 잘못했어.", languages: ["python"] },
      {
        text: "왜 화가 난거야? 이유를 말해줘. 근본 원인 없는 사과는 안 받아.",
        languages: ["cpp", "rust"],
      },
    ],
  },
  {
    id: 6,
    question: "연인이 나에게 잔소리를 한다면?",
    options: [
      { text: "오타 하나도 그냥 못 넘어감. 말투 하나, 눈빛 하나에도 엄격한 타입.", languages: ["typescript", "rust"] },
      { text: "결과만 좋으면 됐지. 사소한 경고는 우리 사랑을 멈출 수 없어.", languages: ["javascript", "python"] },
    ],
  },
  {
    id: 7,
    question: "갑작스러운 돌발 상황이 생겼을 때?",
    options: [
      { text: "그 자리에서 고쳐줄게. 난 실시간으로 사랑을 Hotfix 하거든.", languages: ["javascript"] },
      { text: "이미 모든 경우의 수를 다 따져봤지. 플랜 B, C, D까지 있어. 걱정마.", languages: ["java", "csharp"] },
    ],
  },
  {
    id: 8,
    question: "연인이 나를 구속하는 정도는?",
    options: [
      {
        text: "어디서 누구와 뭘 하는지 전부 알려줘. 숨기는 게 있는 사랑은 취약할 뿐.",
        languages: ["rust", "cpp"],
      },
      { text: "널 믿어. 그렇지만, 네 행동은 네가 책임져.", languages: ["javascript", "python"] },
    ],
  },
  {
    id: 9,
    question: "데이트 코스 스타일은?",
    options: [
      {
        text: "요즘 핫한 건 내가 다 찾아뒀어. 두쫀쿠? 봄동비빔밥? 버터떡? 말만 해.",
        languages: ["javascript", "swift"],
      },
      {
        text: "난 이미 검증된 맛집만 데려가. 괜한 시도하다가 데이트를 망칠 순 없잖아?",
        languages: ["java", "csharp"],
      },
    ],
  },
  {
    id: 10,
    question: "연인의 취미 생활은?",
    options: [
      { text: "이것저것 다 해보는 호기심 많은 스타일 — 완성은 나중에", languages: ["python", "javascript"] },
      { text: "한 분야의 끝판왕. 전문가인 나 어때?", languages: ["cpp", "swift"] },
    ],
  },
  {
    id: 11,
    question: "기념일 챙기는 방식은?",
    options: [
      { text: "널 감동시킬 서프라이즈 이벤트 계획서 10장 준비완료.", languages: ["csharp", "swift"] },
      { text: "내 진심을 담아 밤새 직접 널 위한 편지를 작성했어.", languages: ["python", "java"] },
    ],
  },
  {
    id: 12,
    question: "여행 스타일은?",
    options: [
      { text: "무계획이 계획. 발길이 닿는 대로 가는거야.", languages: ["javascript"] },
      { text: "분 단위 일정표를 A4용지로 출력해 전달. 수정 시 여행은 종료야.", languages: ["typescript", "java"] },
    ],
  },
  {
    id: 13,
    question: "경제 관념은?",
    options: [
      { text: "인생은 한번뿐! 일단 질러!", languages: ["javascript"] },
      { text: "새는 구멍없이 자산 관리. 적금은 확실하게.", languages: ["java", "csharp"] },
    ],
  },
  {
    id: 14,
    question: "연인의 커리어는?",
    options: [
      { text: "대기업의 안정적인 연봉 어때? 절대 짤리지 않는 안정감을 줄게.", languages: ["java", "csharp"] },
      { text: "지금은 작은 스타트업이지만, 내 가치는 무궁무진해. 나를 Import 해볼래?", languages: ["python", "swift"] },
    ],
  },
  {
    id: 15,
    question: "함께 성장하는 방식은?",
    options: [
      { text: "네 실수는 내가 Code Review 해줄게. 우린 서로를 최적화하는 사이니까.", languages: ["typescript", "rust"] },
      { text: "잘했어. 응원이 최고의 성능 향상이지. 넌 존재 자체로 뛰어나.", languages: ["python"] },
    ],
  },
  {
    id: 16,
    question: '"나 사랑해?" 라는 질문에 대한 연인의 대답은?',
    options: [
      { text: "당연하지. 내 마음은 immutable이야. 절대 변하지 않아.", languages: ["java", "csharp"] },
      {
        text: "어제보다 오늘 1.25배 더. 부동소수점 오차만큼 조금 더 널 좋아해.",
        languages: ["python", "javascript"],
      },
    ],
  },
  {
    id: 17,
    question: "연인이 갑자기 암호 같은 카톡을 보낸다면?",
    options: [
      { text: "나도 암호로 답장한다.", languages: ["javascript"] },
      { text: "무슨 말이야?", languages: ["cpp", "rust"] },
    ],
  },
  {
    id: 18,
    question: "데이트 중 길을 잃었다면?",
    options: [
      { text: "길을 잃은 게 아냐. 우린 지금 새로운 영역을 탐험하는 중인거야.", languages: ["python"] },
      { text: "이 경로는 내 설계엔 없었는데? 이 접근은 사절이야.", languages: ["cpp", "java"] },
    ],
  },
  {
    id: 19,
    question: "내가 연인의 생일을 잊어버렸을 때 연인의 반응은..?",
    options: [
      { text: "서운하지만 다음엔 캘린더 API 연동해줘..", languages: ["typescript"] },
      {
        text: "요새 신경 쓸 틈이 없었나봐? 시간을 내던지 뇌 용량을 업그레이드 해봐.",
        languages: ["cpp", "rust"],
      },
    ],
  },
  {
    id: 20,
    question: "우리 궁합을 점수로 매긴다면?",
    options: [
      { text: "99점. 나머지 1점은 같이 채워가는 거지.", languages: ["python", "java"] },
      { text: "0x64점. 즉 100점임. 설명 끝.", languages: ["cpp", "csharp"] },
    ],
  },
  {
    id: 21,
    question: "연인에게 가장 듣고 싶은 말은?",
    options: [
      {
        text: "너는 내 인생의 main() 함수야. 너 없이는 나라는 시스템은 구동조차 안 돼.",
        languages: ["c", "java"],
      },
      {
        text: "너라는 라이브러리 없이는 나는 그저 텅빈 Hello World야.",
        languages: ["python", "javascript"],
      },
    ],
  },
];

function scoreTagToPartnerId(tag: string): string {
  return tag === "c" ? "cpp" : tag;
}

type Gender = "male" | "female";

type Gendered<T> = T | { male: T; female: T };

export function pickGendered<T extends string>(value: Gendered<T>, gender: Gender): T {
  return typeof value === "string" ? value : value[gender];
}

/** 8유형 + 랜덤 유니콘 404 (약 10%) */
export const UNICORN_RESULT_CHANCE = 0.1;

const resultCopyBase = {
  python: {
    nameEn: "Python",
    archetype: "다정다감 해결사",
    tagline: "이거 import 하면 나랑 사귀는 거다?",
    detailDescription:
      "당신의 복잡하고 얽힌 일상을 단 몇 줄의 대화로 심플하게 정리해 줄 만능 해결사입니다. 누구에게나 친절하고 이해하기 쉬운 성격으로, 당신이 힘들 때마다 필요한 위로와 해결책을 척척 import 해서 선물해 줄 거예요. \"코드는 읽기 쉬워야 한다\"는 철학처럼, 당신의 마음을 읽는 데에도 천부적인 재능이 있습니다. 가끔은 너무 여유로워 보여 긴장감이 없을 수 있지만, 그건 당신을 위해 자신의 내부적인 복잡함을 모두 추상화하여 숨겼기 때문이랍니다. 언제 어디서든 당신이 호출만 하면 달려와 줄 가장 따뜻한 인터프리터 같은 연인입니다.",
    resultWarning:
      "너무 편한 위로만 기대하면 상대의 속마음은 영영 블랙박스로 남을 수 있어요. 가끔은 당신이 먼저 깊은 대화를 요청해 보세요.",
  },
  javascript: {
    nameEn: "JavaScript",
    archetype: "트렌디한 자유영혼",
    tagline: "이 Event 안에 너 있다.",
    detailDescription:
      "매일 새로운 프레임워크처럼 변신하며 당신을 지루할 틈 없게 만드는 트렌드 세터입니다. 웹의 어디에나 존재하듯 당신의 일상 모든 곳에 스며들어 활력을 불어넣죠. 당신의 아주 작은 반응(Event)에도 실시간으로 응답하며, 때로는 비동기적으로 예상치 못한 감동을 주기도 합니다. 유연함이 무기라 어떤 상황에서도 당신에게 맞춰줄 준비가 되어 있지만, 가끔은 너무 많은 이벤트가 발생해 당신을 정신없게 만들지도 몰라요. 하지만 그 역동적인 에너지와 화려한 퍼포먼스는 당신의 세상을 누구보다 화려한 인터랙티브 아트로 만들어 줄 것입니다.",
    resultWarning:
      "이벤트가 한꺼번에 터지면 감정 버퍼가 넘칠 수 있어요. ‘잠깐만 동기 모드’로 쉬어 가는 약속도 연애 스펙에 넣어 두세요.",
  },
  java: {
    nameEn: "Java",
    archetype: "확신의 결혼상",
    tagline: {
      male: "저 남자가 내 Object 다, 저 남자가 내 Class 다. 왜 말을 못하냐고!",
      female: "저 여자가 내 Object 다, 저 여자가 내 Class 다. 왜 말을 못하냐고!",
    },
    detailDescription:
      "가벼운 만남보다는 튼튼한 미래를 설계하는 데 진심인 타입입니다. 첫인상은 다소 딱딱하고 규칙이 많아 고지식해 보일 수 있지만, 한 번 시작한 관계(Project)는 절대 중도 포기하지 않는 강직한 책임감을 가졌죠. \"한 번 작성하면 어디서든 돌아간다\"는 원칙처럼, 당신이 어디에 있든 변치 않는 사랑을 줄 준비가 되어 있습니다. 당신과의 미래를 객체지향적으로 꼼꼼하게 설계하고, 예기치 못한 갈등(Exception)조차 완벽하게 핸들링하며 안정적인 배포(결혼)까지 책임질 가장 듬직한 인생의 파트너입니다.",
    resultWarning:
      "모든 갈등을 Exception 처리하려 들면 ‘설명 없는 감정’은 스택에 쌓이기만 해요. 규칙 밖의 수다도 가끔은 릴리즈 노트에 적어 주세요.",
  },
  csharp: {
    nameEn: "C#",
    archetype: "엘리트 완벽주의자",
    tagline: "우리 인터페이스 완벽하지않아? 너랑 나랑 Build 한 번 눌러볼까.",
    detailDescription:
      "세련된 정장처럼 깔끔하고 스마트한 매너를 자랑합니다. 당신과의 데이트 코스부터 기념일 챙기기까지, 모든 과정을 닷넷 프레임워크처럼 체계적이고 매끄럽게 관리하죠. 논리적이고 깔끔한 화법으로 당신의 고민을 정리해 주며, 어떤 예외 상황이 닥쳐도 당황하지 않고 우아하게 해결책을 제시합니다. 세련된 도시적 감성과 탄탄한 능력을 동시에 갖춘 이 사람은, 당신의 평범한 일상을 윈도우 배경화면처럼 아름답고 안정적으로 유지해 줄 가장 현대적인 연인입니다.",
    resultWarning:
      "빌드는 성공해도 사람의 피로도는 경고 없이 누적돼요. 완벽한 일정표 옆에 ‘아무것도 안 하는 날’ 슬롯을 비워 두세요.",
  },
  cpp: {
    nameEn: "C++",
    archetype: {
      male: "츤데레 뇌섹남",
      female: "츤데레 뇌섹녀",
    },
    tagline: "코드가 좋아서, 코드가 좋지 않아서. 너와 함께한 모든 Memory가 눈부셨다.",
    detailDescription:
      "겉으로는 차갑고 냉철한 실력자처럼 보이지만, 사실 속마음은 누구보다 깊고 섬세한 '츤데레'입니다. 당신의 아주 작은 습관까지 메모리 단위로 기억(Memory)하고, 주소(Address)를 찾아가듯 당신의 진심을 정확히 꿰뚫어 보죠. 다가가기까지 다소 시간이 걸리고 까다로울 수 있지만, 한 번 소중한 사람으로 등록되면 자신의 모든 리소스를 할당해 헌신합니다. 성능 최적화에 목숨 거는 이 사람처럼, 당신에게 가장 최고의 효율과 깊은 사랑을 줄 준비가 된, 알면 알수록 진국인 사람입니다.",
    resultWarning:
      "말 안 하는 서운함은 메모리 누수로 이어질 수 있어요. 포인터만 찍지 말고, 가끔은 감정도 직접 역참조해 주세요.",
  },
  typescript: {
    nameEn: "TypeScript",
    archetype: "섬세한 잔소리꾼",
    tagline: "혹시.. 나 너 Type Check 하고 있냐?",
    detailDescription:
      "당신이 실수하거나 상처받지 않도록 사소한 것 하나하나 챙겨주는 세밀한 연인입니다. 때로는 \"밥은 먹었니?\", \"차 조심해\" 같은 잔소리가 '타입 체크'처럼 엄격하게 느껴질 수 있지만, 사실 당신의 삶에 치명적인 오류(Runtime Error)가 생기지 않기를 바라는 깊은 애정의 표현이죠. 당신의 불확실한 미래를 명확한 타입으로 정의해 주며, 어떤 돌발 상황에서도 당신을 안전하게 가이드합니다. 당신이 더 나은 사람이 될 수 있도록 곁에서 꼼꼼하게 컴파일해 주는, 세상에서 가장 다정한 모범생입니다.",
    resultWarning:
      "모든 순간을 strict 모드로만 살려 하면 숨이 막힐 수 있어요. 가끔은 ‘타입 없는 하루’도 관계의 정상 빌드에 포함돼요.",
  },
  rust: {
    nameEn: "Rust",
    archetype: "철벽 과보호론자",
    tagline: "한눈팔지 마. 내 Ownership 안이 제일 안전해.",
    detailDescription:
      "당신을 향한 독점욕과 소유권(Ownership)이 조금 강하게 느껴질지도 모릅니다. 하지만 그것은 당신을 세상의 온갖 풍파와 에러로부터 완벽하게 격리해 지켜내기 위한 철저한 보호 본능입니다. 당신에게 상처(Memory Leak)가 날 상황을 절대 허락하지 않으며, 단 하나의 논리적 결점도 용납하지 않는 철벽 수호자이죠. 처음엔 조금 답답할 정도로 엄격해 보일 수 있지만, 그 경계 안으로 들어가는 순간 당신은 세상에서 가장 안전하고 견고한 사랑을 받게 될 것입니다.",
    resultWarning:
      "안전 구역이 너무 좁아지면 상대는 borrow조차 못 하고 멀어질 수 있어요. 가끔은 unsafe 블록 없이 밖으로 나가는 모험도 같이 해보세요.",
  },
  swift: {
    nameEn: "Swift",
    archetype: "감성충만 전문직",
    tagline: "내 인생의 Main Storyboard 주인공은 너야.",
    detailDescription:
      "독보적인 감각과 세련된 비주얼을 자랑하는 '애플' 감성의 예술가 스타일입니다. 누구나 좋아할 만한 화려한 외모와는 달리, 오직 당신 한 사람에게만 최적화된 로맨틱한 일상을 설계하는 지독한 순애보를 가졌습니다. 당신과의 매 순간을 한 폭의 화보 같은 UI로 그려내며, 가장 현대적이고 트렌디한 방식으로 사랑을 표현합니다. 특정 분야의 전문직처럼 자신의 일과 사랑에 대한 자부심이 강하며, 오직 당신이라는 단 하나의 타겟 디바이스에만 자신의 모든 열정을 쏟아붓는 감성적인 연인입니다.",
    resultWarning:
      "화려한 연출 뒤에 지친 본체가 숨어 있을 수 있어요. 필터 끄고 말하는 시간을 스토리보드에 꼭 넣어 두세요.",
  },
} as const;

export type LanguagePartner = {
  id: string;
  name: string;
  nameEn: string;
  emoji: string;
  color: string;
  archetype: string;
  tagline: string;
  detailDescription: string;
  /** 결과 화면 하단 타입별 주의 문구 */
  resultWarning: string;
};

function buildPartners(gender: Gender): LanguagePartner[] {
  const defs: Array<{
    id: string;
    name: string;
    emoji: string;
    color: string;
    key: keyof typeof resultCopyBase;
  }> = [
    { id: "python", name: "파이썬", emoji: "🐍", color: "#FFD43B", key: "python" },
    { id: "javascript", name: "자바스크립트", emoji: "⚡", color: "#F7DF1E", key: "javascript" },
    { id: "java", name: "자바", emoji: "☕", color: "#007396", key: "java" },
    { id: "csharp", name: "C#", emoji: "♯", color: "#239120", key: "csharp" },
    { id: "cpp", name: "C++", emoji: "🔧", color: "#00599C", key: "cpp" },
    { id: "rust", name: "러스트", emoji: "🦀", color: "#CE422B", key: "rust" },
    { id: "typescript", name: "타입스크립트", emoji: "📘", color: "#3178C6", key: "typescript" },
    { id: "swift", name: "스위프트", emoji: "🍎", color: "#FA7343", key: "swift" },
  ];

  return defs.map((d) => {
    const copy = resultCopyBase[d.key];
    return {
      id: d.id,
      name: d.name,
      nameEn: copy.nameEn,
      emoji: d.emoji,
      color: d.color,
      archetype: pickGendered(copy.archetype as Gendered<string>, gender),
      tagline: pickGendered(copy.tagline as Gendered<string>, gender),
      detailDescription: copy.detailDescription,
      resultWarning: copy.resultWarning,
    };
  });
}

export const languagePartners = {
  male: buildPartners("male"),
  female: buildPartners("female"),
};

/** 만우절 유니콘 404 (랜덤 등장) */
export const unicornNotFound = {
  headline: "404 NOT FOUND: 상상속의 유니콘",
  tagline: "Error 404: 현실을 직시하세요",
  detailDescription:
    "축하합니다! 당신은 이 세상 어떤 알고리즘으로도 정의할 수 없는 유니콘 같은 이상형을 꿈꾸고 계시군요. 다정하면서도 냉철하고, 자유로우면서도 책임감 넘치는 그 완벽한 존재는 안타깝게도 현재 서버상에 존재하지 않습니다. 혹시 테스트 도중 모든 질문에 '보통이다'라고 답하며 진심을 숨기진 않으셨나요? 시스템은 당신의 거짓된 데이터에 응답하지 않습니다. 잠시 웹 브라우저를 끄고 거울을 보며 당신 곁의 평범하지만 소중한 사람들을 떠올려 보세요. (만우절이니까요! 다시 한 번 진심을 담해 테스트해 보시겠어요?)",
} as const;

export type UnicornNotFound = typeof unicornNotFound;

/** 각 선택에서 나온 언어 태그들의 배열 */
export function calculateResult(
  answerLanguageTags: string[],
  gender: Gender
): LanguagePartner | null {
  if (Math.random() < UNICORN_RESULT_CHANCE) {
    return null;
  }

  const partners = languagePartners[gender];
  const counts: Record<string, number> = {};

  for (const tag of answerLanguageTags) {
    const id = scoreTagToPartnerId(tag);
    counts[id] = (counts[id] ?? 0) + 1;
  }

  const scores = partners.map((partner) => ({
    partner,
    score: counts[partner.id] ?? 0,
  }));

  const maxScore = Math.max(...scores.map((s) => s.score));
  const topPartners = scores.filter((s) => s.score === maxScore);
  const selected = topPartners[Math.floor(Math.random() * topPartners.length)];

  return selected.partner;
}
