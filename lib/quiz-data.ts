// 퀴즈 질문 데이터
export const quizQuestions = [
  {
    id: 1,
    question: "연인과의 첫 데이트, 당신의 스타일은?",
    options: [
      { text: "철저하게 계획된 완벽한 코스", trait: "structured" },
      { text: "그날 기분에 따라 즉흥적으로!", trait: "flexible" }
    ]
  },
  {
    id: 2,
    question: "연인이 갑자기 \"나 요즘 힘들어...\"라고 말하면?",
    options: [
      { text: "\"뭐가 힘든데? 같이 해결책 찾아보자!\"", trait: "logical" },
      { text: "\"힘들었구나... 내가 옆에 있을게 ㅠㅠ\"", trait: "emotional" }
    ]
  },
  {
    id: 3,
    question: "연인에게 서프라이즈 선물을 준비한다면?",
    options: [
      { text: "실용적이고 오래 쓸 수 있는 선물", trait: "practical" },
      { text: "감동적이고 예쁜 선물 (쓸모는 모르겠음)", trait: "aesthetic" }
    ]
  },
  {
    id: 4,
    question: "연인과 의견 충돌이 생겼을 때?",
    options: [
      { text: "논리적으로 토론해서 결론 내기", trait: "confrontational" },
      { text: "일단 시간을 두고 나중에 얘기하기", trait: "avoidant" }
    ]
  },
  {
    id: 5,
    question: "이상적인 연인과의 주말은?",
    options: [
      { text: "새로운 곳 탐험하며 활동적으로!", trait: "adventurous" },
      { text: "집에서 넷플릭스 보며 뒹굴뒹굴", trait: "homebody" }
    ]
  },
  {
    id: 6,
    question: "연인의 매력 포인트는?",
    options: [
      { text: "믿음직하고 안정적인 모습", trait: "stable" },
      { text: "예측불가! 매일 새로운 매력", trait: "unpredictable" }
    ]
  },
  {
    id: 7,
    question: "연인과 함께 프로젝트를 한다면?",
    options: [
      { text: "역할 분담 철저히! 각자 맡은 거 책임지기", trait: "independent" },
      { text: "뭐든 같이 하자! 페어로 움직이기", trait: "collaborative" }
    ]
  },
  {
    id: 8,
    question: "연인에게 가장 듣고 싶은 말은?",
    options: [
      { text: "\"넌 정말 똑똑해, 존경스러워\"", trait: "intellectual" },
      { text: "\"넌 정말 매력 있어, 빠져들겠어\"", trait: "charming" }
    ]
  }
];

// 프로그래밍 언어 연인 데이터
export const languagePartners = {
  male: [
    {
      id: "python",
      name: "파이썬",
      emoji: "🐍",
      color: "#FFD43B",
      traits: ["flexible", "emotional", "practical", "avoidant", "homebody", "stable", "collaborative", "charming"],
      personality: "다정다감 집순이 남친",
      description: "편하고 쉬운 게 최고지~ 너만 있으면 집이 천국이야 💕",
      flirtLines: [
        "야, import girlfriend 했더니 네가 나왔어... 버그 아니지?",
        "넌 나의 indentation이야. 없으면 에러나거든 💔",
        "print('사랑해') 했는데 왜 내 심장에서 출력되지?",
        "너랑 있으면 time.sleep() 필요 없어. 밤새 깨어있고 싶거든",
        "우리 relationship = True로 설정하자 영원히..."
      ],
      catchphrase: "Life is short, you need 나야 나"
    },
    {
      id: "javascript",
      name: "자바스크립트",
      emoji: "⚡",
      color: "#F7DF1E",
      traits: ["flexible", "emotional", "aesthetic", "confrontational", "adventurous", "unpredictable", "collaborative", "charming"],
      personality: "변덕쟁이 바람둥이 남친",
      description: "어디서든 돌아가는 남자~ 브라우저든 서버든 네 마음속이든!",
      flirtLines: [
        "undefined야? 내 마음속 네 자리는 항상 정의되어 있는데?",
        "너 때문에 내 심장이 async하게 뛰어... await 좀 해줘 💓",
        "NaN? 넌 Not a Number가 아니라 Number One이야",
        "callback 지옥에 빠져도 좋아, 네가 부르는 거라면...",
        "너는 내 마음의 eventListener야. 항상 반응하게 돼"
      ],
      catchphrase: "I Promise to love you... then().catch()"
    },
    {
      id: "java",
      name: "자바",
      emoji: "☕",
      color: "#007396",
      traits: ["structured", "logical", "practical", "confrontational", "homebody", "stable", "independent", "intellectual"],
      personality: "원칙주의 꼰대 남친",
      description: "한번 시작하면 어디서든 똑같이 작동하는 남자. Write Once, Love Forever!",
      flirtLines: [
        "public class MyHeart extends OnlyForYou implements Forever { }",
        "너는 내 Singleton이야. 세상에 단 하나뿐인...",
        "Exception 처리? 너 없는 상황은 처리 불가야",
        "new Relationship(you, me)로 인스턴스 생성하자",
        "너를 final로 선언할게. 절대 변하지 않게..."
      ],
      catchphrase: "Write Once, 사랑해 Anywhere"
    },
    {
      id: "cpp",
      name: "C++",
      emoji: "🔧",
      color: "#00599C",
      traits: ["structured", "logical", "practical", "confrontational", "adventurous", "stable", "independent", "intellectual"],
      personality: "까칠한 능력자 남친",
      description: "복잡하지만 그만큼 깊이가 있어. 메모리처럼 넌 내 마음에 직접 접근해...",
      flirtLines: [
        "너를 포인터로 가리키고 싶어... 직접적으로 💕",
        "delete heart; 했는데 너 생각에 memory leak 났어",
        "너는 내 private 멤버야. 다른 클래스는 접근 금지!",
        "segmentation fault... 아, 네 미모에 뇌가 멈췄네",
        "virtual 연애 말고 real 연애하자..."
      ],
      catchphrase: "You're my only reference"
    },
    {
      id: "rust",
      name: "러스트",
      emoji: "🦀",
      color: "#CE422B",
      traits: ["structured", "logical", "practical", "confrontational", "adventurous", "stable", "independent", "intellectual"],
      personality: "안전제일 완벽주의 남친",
      description: "메모리 안전하게, 사랑도 안전하게! 버그 없는 관계 보장해줄게~",
      flirtLines: [
        "너의 ownership을 갖고 싶어... borrow 말고 영원히",
        "unsafe 블록 없이도 네 마음에 접근하고 싶어",
        "lifetime이 'static이었으면... 우리 사랑처럼",
        "너 없인 compile error야. 실행조차 안 돼",
        "Result<Love, Error>? 너랑은 항상 Ok(Love)야"
      ],
      catchphrase: "Zero-cost abstraction, 무한대 사랑"
    },
    {
      id: "go",
      name: "고랭",
      emoji: "🐹",
      color: "#00ADD8",
      traits: ["structured", "logical", "practical", "avoidant", "homebody", "stable", "collaborative", "intellectual"],
      personality: "심플 이즈 베스트 남친",
      description: "복잡한 거 싫어! 단순하게 사랑하고 빠르게 행동하는 남자야~",
      flirtLines: [
        "go func() { 사랑해 }() 동시에 여러 번 말해줄 수 있어",
        "channel로 내 마음 전송할게 <- love",
        "defer goodbye() 안 할 거야. 절대 안 헤어져",
        "interface{} 같은 너... 뭐든 될 수 있는 매력!",
        "error handling? 너랑은 에러 날 일 없어"
      ],
      catchphrase: "Simple love, Concurrent heart"
    }
  ],
  female: [
    {
      id: "python",
      name: "파이썬",
      emoji: "🐍",
      color: "#FFD43B",
      traits: ["flexible", "emotional", "practical", "avoidant", "homebody", "stable", "collaborative", "charming"],
      personality: "다정다감 집순이 여친",
      description: "편하고 쉬운 게 최고지~ 너만 있으면 집이 천국이야 💕",
      flirtLines: [
        "오빠는 내 import문이야... 없으면 아무것도 안 돼 💔",
        "for i in range(영원): print('사랑해') 이거 실행할게",
        "len(내마음) 하면 overflow 나와... 너 때문에",
        "오빠는 내 main()이야. 항상 먼저 실행되는...",
        "우리 True and True 하자... 결과는 당연히 True잖아 💕"
      ],
      catchphrase: "Life is short, 오빠만 있으면 돼"
    },
    {
      id: "javascript",
      name: "자바스크립트",
      emoji: "⚡",
      color: "#F7DF1E",
      traits: ["flexible", "emotional", "aesthetic", "confrontational", "adventurous", "unpredictable", "collaborative", "charming"],
      personality: "변덕스러운 매력녀 여친",
      description: "어디서든 빛나는 여자~ 근데 가끔 예상 못 한 행동할 수도? 테헤★",
      flirtLines: [
        "typeof 내마음 === 'undefined'였는데... 오빠 만나고 'love'야",
        "오빠는 내 DOM이야... 맘대로 조작당해줄게? 💓",
        "Promise.resolve(우리사랑) 했어. reject 없어~",
        "오빠 생각에 setTimeout(0)도 못 기다리겠어...",
        "hoisting처럼 오빠를 맨 위로 올려줄게 내 마음속에서"
      ],
      catchphrase: "I'll never return false to you"
    },
    {
      id: "java",
      name: "자바",
      emoji: "☕",
      color: "#007396",
      traits: ["structured", "logical", "practical", "confrontational", "homebody", "stable", "independent", "intellectual"],
      personality: "원칙주의 커리어우먼 여친",
      description: "체계적이고 안정적인 여자! 한번 정한 건 끝까지 가는 타입이야~",
      flirtLines: [
        "public void love() { System.out.println(\"오빠 사랑해\"); }",
        "오빠는 내 Interface야... 구현은 내가 할게 💕",
        "NullPointerException... 오빠 없으면 이거 뜨거든?",
        "오빠를 private으로 선언할게. 나만 접근 가능하게...",
        "extends Girlfriend implements OnlyYours { } 이게 나야"
      ],
      catchphrase: "Object-Oriented Love Only"
    },
    {
      id: "swift",
      name: "스위프트",
      emoji: "🍎",
      color: "#FA7343",
      traits: ["structured", "logical", "aesthetic", "avoidant", "adventurous", "stable", "independent", "intellectual"],
      personality: "세련된 도도녀 여친",
      description: "Apple 감성 그 자체~ 비싸 보이지만 그만한 가치가 있어 💅",
      flirtLines: [
        "Optional<너>? 아니 필수야 필수!",
        "guard let 오빠 = 내사랑 else { 죽어버려 }",
        "오빠는 non-optional이야... unwrap 필요 없어 💕",
        "@IBOutlet weak var 내마음: 오빠전용!",
        "protocol Boyfriend { } 이거 오빠만 채택 가능~"
      ],
      catchphrase: "Designed by Apple in my Heart"
    },
    {
      id: "ruby",
      name: "루비",
      emoji: "💎",
      color: "#CC342D",
      traits: ["flexible", "emotional", "aesthetic", "avoidant", "homebody", "unpredictable", "collaborative", "charming"],
      personality: "감성 문학소녀 여친",
      description: "우아하고 아름다운 코드처럼... 오빠와의 사랑도 예술이야 💕",
      flirtLines: [
        "puts '사랑해' * 무한대 하고 싶어",
        "오빠는 내 gem이야... 설치하면 인생이 바뀌는...",
        "nil? 오빠 없는 내 마음이 nil이야",
        ".each { |순간| 오빠_생각.push(순간) } 이게 내 일상",
        "begin 연애 rescue 실패 => 오빠_만나기 end"
      ],
      catchphrase: "A Programmer's Best Friend is 오빠"
    },
    {
      id: "typescript",
      name: "타입스크립트",
      emoji: "📘",
      color: "#3178C6",
      traits: ["structured", "logical", "practical", "confrontational", "adventurous", "stable", "collaborative", "intellectual"],
      personality: "꼼꼼 완벽주의 여친",
      description: "타입 체크하듯 꼼꼼하게 챙겨줄게! 에러 없는 연애 보장~",
      flirtLines: [
        "type 내사랑 = 오빠 // 다른 타입은 에러",
        "interface Boyfriend { name: '오빠', cute: true, mine: always }",
        "오빠: string | number? 아니 only 오빠 타입이야",
        "as const로 우리 사랑 고정할게... readonly로!",
        "generic<오빠>처럼... 오빠만 받는 함수야 나는"
      ],
      catchphrase: "Type-safe Love Forever"
    }
  ]
};

// 404 결과 데이터
export const notFoundResults = {
  male: {
    title: "404 남자친구 Not Found",
    subtitle: "이런... 서버에서 남자친구를 찾을 수 없습니다 😢",
    description: "당신의 이상형은 아직 이 세상에 컴파일되지 않았어요...\n하지만 걱정 마세요! 언젠간 당신의 코드에 완벽히 맞는 사람이 나타날 거예요!",
    consolation: [
      "서버 점검 중... 사랑은 유지보수가 필요해요",
      "Connection timeout... 인연의 끈이 잠시 끊겼나 봐요",
      "DNS 조회 실패... 운명의 주소를 다시 찾아볼게요"
    ]
  },
  female: {
    title: "404 여자친구 Not Found",
    subtitle: "이런... 서버에서 여자친구를 찾을 수 없습니다 😢",
    description: "당신의 이상형은 아직 이 세상에 컴파일되지 않았어요...\n하지만 걱정 마세요! 언젠간 당신의 코드에 완벽히 맞는 사람이 나타날 거예요!",
    consolation: [
      "서버 점검 중... 사랑은 유지보수가 필요해요",
      "Connection timeout... 인연의 끈이 잠시 끊겼나 봐요",
      "DNS 조회 실패... 운명의 주소를 다시 찾아볼게요"
    ]
  }
};

// 결과 계산 함수
export function calculateResult(answers: string[], gender: 'male' | 'female'): typeof languagePartners.male[0] | null {
  // 10% 확률로 404 결과
  if (Math.random() < 0.1) {
    return null;
  }

  const partners = languagePartners[gender];
  
  // 각 파트너와의 trait 매칭 점수 계산
  const scores = partners.map(partner => {
    const matchCount = answers.filter(answer => partner.traits.includes(answer)).length;
    return { partner, score: matchCount };
  });

  // 최고 점수 파트너 반환 (동점이면 랜덤)
  const maxScore = Math.max(...scores.map(s => s.score));
  const topPartners = scores.filter(s => s.score === maxScore);
  const selected = topPartners[Math.floor(Math.random() * topPartners.length)];
  
  return selected.partner;
}
