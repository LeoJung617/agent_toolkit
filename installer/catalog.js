/* 자동 생성 파일입니다. 직접 고치지 마세요.
 * 원본: installer/catalog/ → node installer/build.js
 * 데이터 버전: cbbbc5d5656a
 */
(function (root) {
  const CATALOG = {
    "PROFILES": [
      {
        "id": "dev",
        "name": "웹·앱 개발",
        "hint": "코드를 짜고 고치고 테스트하는 일",
        "items": [
          "playwright-mcp",
          "unslop",
          "security-audit"
        ],
        "more": [
          "ponytail",
          "ui-ux-pro-max",
          "context7",
          "mattpocock-skills",
          "egm"
        ]
      },
      {
        "id": "plan",
        "name": "기획·설계",
        "hint": "명세서, 설계 리뷰, 문서 정리",
        "items": [
          "egm"
        ],
        "more": [
          "graphify",
          "founder-skill",
          "document-skills"
        ]
      },
      {
        "id": "research",
        "name": "리서치",
        "hint": "웹·SNS 정보 수집과 요약",
        "items": [
          "last30days"
        ],
        "more": [
          "agent-reach",
          "watch-video",
          "playwright-mcp",
          "graphify"
        ]
      },
      {
        "id": "creative",
        "name": "영상·3D·사운드",
        "hint": "영상, 이미지, 3D, 효과음 제작",
        "items": [],
        "more": [
          "hyperframes",
          "ffmpeg-skill",
          "remotion",
          "blender-mcp",
          "earshot"
        ]
      },
      {
        "id": "marketing",
        "name": "마케팅·SNS",
        "hint": "검색 최적화, 인스타 운영",
        "items": [],
        "more": [
          "marketing-skills",
          "claude-seo",
          "instagram",
          "last30days",
          "agent-reach"
        ]
      },
      {
        "id": "biz",
        "name": "창업·커리어",
        "hint": "사업 검증, 구직, 직군별 에이전트",
        "items": [],
        "more": [
          "founder-skill",
          "marketing-skills",
          "career-ops",
          "agency-agents"
        ]
      },
      {
        "id": "game",
        "name": "게임 개발",
        "hint": "게임 엔진, 게임 아트, 스프라이트",
        "items": [],
        "more": [
          "gdas-godot",
          "gdas-bevy",
          "pixelcore",
          "sprite-gen",
          "game-studios"
        ]
      },
      {
        "id": "reverse",
        "name": "분석·리버스 (고급)",
        "hint": "남의 앱·바이너리 분석. 약관 주의",
        "items": [],
        "more": [
          "cli-anything",
          "rea",
          "replica"
        ],
        "flags": [
          "terms"
        ],
        "needs_reason": true
      }
    ],
    "MODES": [
      {
        "id": "saver",
        "name": "비용·토큰 절약",
        "hint": "답변과 코드를 줄여 비용 절감",
        "items": [
          "caveman"
        ],
        "more": [
          "ponytail",
          "headroom"
        ]
      }
    ],
    "REQUIREMENTS": [
      {
        "area": "dev",
        "when": "화면이 있으면",
        "need": "눌러 봤을 때 고장 없이 움직이는 화면",
        "without": "앱에 문제가 있으면 그 브랜드를 아예 떠날 것 같다고 58%가 답함 (영국 2,000명, Amplitude)",
        "source": "https://amplitude.com/en-us/blog/uk-tech-frustration-survey.md",
        "items": [
          "playwright-mcp"
        ]
      },
      {
        "area": "dev",
        "when": "화면이 있으면",
        "need": "어설프지 않고 믿음이 가는 화면",
        "without": "사이트를 믿을지 정할 때 46.1%가 겉모습을 봄 (2,684명, 스탠퍼드 2002)",
        "source": "https://en.wikipedia.org/wiki/Stanford_Web_Credibility_Project",
        "items": [
          "unslop"
        ]
      },
      {
        "area": "dev",
        "when": "인터넷에 공개되면",
        "need": "남의 정보가 새지 않는 안전한 코드",
        "without": "권한 확인 누락과 잘못된 보안 설정이 가장 널리 쓰는 웹 보안 점검표의 대표 위험 (OWASP Top 10 2025)",
        "source": "https://top10.owasp.org/2025/0x00_2025-Introduction/",
        "items": [
          "security-audit"
        ]
      },
      {
        "area": "plan",
        "need": "빠진 것과 틀린 가정이 없는 명세",
        "without": "목표를 못 이룬 프로젝트의 47%가 요구 사항 관리 문제 (PMI 2014)",
        "source": "https://www.pmi.org/learning/thought-leadership/pulse/core-competency-project-program-success",
        "items": [
          "egm"
        ]
      },
      {
        "area": "research",
        "need": "최신이고 출처를 확인할 수 있는 정보",
        "without": "온라인 정보의 진위를 62%가 걱정하고, AI 챗봇 답을 믿는 사람은 20% (로이터 연구소 2026, 뉴스 기준)",
        "source": "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/dnr-executive-summary",
        "items": [
          "last30days"
        ]
      },
      {
        "area": "creative",
        "when": "영상을 만들면",
        "need": "품질이 믿음직한 영상",
        "without": "94%가 영상 품질이 브랜드 신뢰에 영향을 준다고 답함 (Wyzowl 2027)",
        "source": "https://www.wyzowl.com/video-marketing-statistics/",
        "items": [
          "hyperframes"
        ]
      },
      {
        "area": "marketing",
        "when": "인스타를 운영하면",
        "need": "손님이 모인 채널에서 눈에 띄기",
        "without": "브랜드 70%가 쓰는 채널이라 묻히기 쉬움 (HubSpot)",
        "source": "https://blog.hubspot.com/marketing/marketing-channels?fromCourse=23",
        "items": [
          "instagram"
        ]
      },
      {
        "area": "marketing",
        "when": "웹사이트나 블로그로 알리면",
        "need": "검색에서 찾을 수 있는 글과 페이지",
        "without": "마케터 40%대가 쓰는 채널이고, 검색에 안 나오면 읽히지 않음 (HubSpot)",
        "source": "https://blog.hubspot.com/marketing/marketing-channels?fromCourse=23",
        "items": [
          "claude-seo"
        ]
      },
      {
        "area": "marketing",
        "when": "글로 알리면",
        "need": "AI가 대충 쓴 티가 나지 않는 글",
        "without": "브랜드가 AI를 쓴 뒤 마케팅을 덜 믿게 됐다고 62%가 답함 (1,000명, Optimizely 2026)",
        "source": "https://whito.co.uk/research/do-customers-care-about-ai-slop/",
        "items": [
          "marketing-skills"
        ]
      },
      {
        "area": "marketing",
        "when": "이미지로 알리면",
        "need": "AI가 대충 만든 티가 나지 않는 이미지",
        "without": "브랜드가 AI를 쓴 뒤 마케팅을 덜 믿게 됐다고 62%가 답함 (1,000명, Optimizely 2026)",
        "source": "https://whito.co.uk/research/do-customers-care-about-ai-slop/",
        "items": []
      },
      {
        "area": "biz",
        "when": "창업을 준비하면",
        "need": "시장이 원하는 것인지 만들기 전에 따져 보기",
        "without": "실패한 스타트업의 42%가 시장에 필요가 없었다고 답함 (101곳, CB Insights)",
        "source": "https://fortune.com/2014/09/25/why-startups-fail-according-to-their-founders/",
        "items": [
          "founder-skill"
        ]
      },
      {
        "area": "biz",
        "when": "창업을 준비하면",
        "need": "진짜 손님에게 물어보고 확인하기",
        "without": "AI 시뮬레이션만으로는 실제 수요를 알 수 없음 (위와 같은 근거)",
        "source": "https://fortune.com/2014/09/25/why-startups-fail-according-to-their-founders/",
        "items": [
          "marketing-skills"
        ]
      },
      {
        "area": "biz",
        "when": "구직 중이면",
        "need": "공고에 맞춘 이력서",
        "without": "58%가 맞춰 쓴 이력서의 결과가 더 좋았다고 답함 (미국 구직자 900명, Resume Genius 2026)",
        "source": "https://resumegenius.com/blog/job-hunting/state-of-job-hunting",
        "items": [
          "career-ops"
        ]
      },
      {
        "area": "game",
        "need": "해 보고 재미있는지 확인하기",
        "without": "부정적인 스팀 리뷰의 57%가 게임 설계를 지적 (버그는 17%)",
        "source": "https://gamedeveloper.com/business/steam-reviews-study-suggests-bad-design-not-bugs-irks-players-most",
        "items": []
      },
      {
        "area": "saver",
        "need": "답변 길이 줄이기",
        "without": "출력이 길수록 비용이 늘어남",
        "items": [
          "caveman"
        ]
      }
    ],
    "FLAGS": {
      "hooks": {
        "label": "훅을 설치함",
        "tip": "설치하면 작업 중 자동으로 실행되는 스크립트(훅)가 들어옵니다. 설치 전 README를 보세요.",
        "warn": {
          "title": "훅 포함",
          "text": "작업 중 자동 실행되는 스크립트가 들어옵니다."
        }
      },
      "paid": {
        "label": "유료",
        "tip": "유료 구독이나 요금제가 필요합니다.",
        "warn": {
          "title": "유료 서비스",
          "text": "이 도구를 쓰려면 그 회사의 유료 구독이 필요합니다. Agent Toolkit 자체는 무료입니다."
        }
      },
      "login": {
        "label": "로그인 필요",
        "tip": "설치 중이나 첫 사용 때 계정 로그인 창이 뜹니다."
      },
      "terms": {
        "label": "약관 동의 필요",
        "tip": "다른 서비스·소프트웨어의 약관이나 저작권 확인이 필요합니다.",
        "warn": {
          "title": "약관 확인",
          "text": "다른 서비스나 소프트웨어의 이용 약관·저작권을 지켜야 하는 도구입니다. 돈이 드는 것은 아니니, 쓰기 전에 그 저장소 README를 확인하세요."
        }
      },
      "remote": {
        "label": "외부 서버로 데이터가 나감",
        "tip": "쓰는 동안 내 프롬프트나 데이터가 외부 서버로 나갑니다. 민감한 내용은 넣지 마세요.",
        "warn": {
          "title": "외부 전송",
          "text": "쓰는 동안 프롬프트나 데이터가 외부 서버로 나갑니다. 민감한 내용은 넣지 마세요."
        }
      },
      "server": {
        "label": "로컬 서버를 띄움",
        "tip": "Claude 플러그인이 아니라 내 컴퓨터에서 따로 켜 두는 서버입니다.",
        "warn": {
          "title": "로컬 서버",
          "text": "내 컴퓨터에서 따로 켜 두는 서버가 함께 설치됩니다."
        }
      },
      "manual": {
        "label": "수동 설치 단계 있음",
        "tip": "자동 설치 뒤 직접 해야 하는 단계가 있습니다."
      }
    },
    "NEEDS": {
      "node": {
        "name": "Node.js",
        "url": "https://nodejs.org"
      },
      "uv": {
        "name": "uv (자동 설치됨)",
        "url": "https://docs.astral.sh/uv/"
      },
      "git": {
        "name": "Git",
        "url": "https://git-scm.com/downloads"
      },
      "python": {
        "name": "Python 3",
        "url": "https://www.python.org/downloads/"
      },
      "docker": {
        "name": "Docker",
        "url": "https://docs.docker.com/get-docker/"
      }
    },
    "ITEMS": [
      {
        "no": 5,
        "id": "claude-code-setup",
        "name": "Claude Code Setup",
        "cat": "시작/세팅",
        "tier": "core",
        "line": "내 프로젝트를 읽고 맞는 자동화를 추천",
        "what": "프로젝트 코드를 훑어보고 이 프로젝트에 도움이 될 훅·스킬·MCP·서브에이전트를 1~2개씩 골라 줍니다. 파일은 읽기만 하고 바꾸지 않아 처음 쓰기에 가장 안전합니다.",
        "use": "Claude에게 “이 프로젝트에 맞는 자동화 추천해줘” 라고 말하세요.",
        "repo": "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-code-setup",
        "profiles": [],
        "needs": [],
        "flags": [],
        "agents": [
          "claude"
        ],
        "steps": [
          {
            "op": "plugin",
            "name": "claude-code-setup",
            "src": "anthropics/claude-plugins-official",
            "id": "claude-code-setup@claude-plugins-official"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 21,
        "id": "superpowers",
        "name": "Superpowers",
        "cat": "개발 방법론",
        "tier": "core",
        "line": "설계·디버깅·TDD 작업 습관을 잡아 주는 스킬",
        "what": "큰 작업을 하기 전에 먼저 질문하고 계획을 세우고, 버그는 원인부터 찾고, 테스트를 먼저 쓰게 만드는 작업 습관 모음입니다. 개발이 아니어도 “계획 먼저” 습관이 결과물 품질을 올려 줍니다.",
        "use": "평소처럼 일을 시키면 상황에 맞는 습관(브레인스토밍, 계획, 디버깅)이 자동으로 켜집니다.",
        "repo": "https://github.com/obra/superpowers",
        "profiles": [],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "superpowers",
            "src": "anthropics/claude-plugins-official",
            "id": "superpowers@claude-plugins-official"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 10,
        "id": "karpathy-skills",
        "name": "Karpathy Skills",
        "cat": "코딩 습관",
        "tier": "core",
        "line": "LLM 코딩 4원칙을 CLAUDE.md 한 파일로",
        "what": "안드레이 카파시가 지적한 AI 코딩의 흔한 실수(과한 코드, 추측, 범위 넘는 수정)를 막는 4가지 원칙을 Claude에게 항상 적용합니다. 가볍고 부작용이 적습니다.",
        "use": "설치만 하면 항상 적용됩니다.",
        "repo": "https://github.com/multica-ai/andrej-karpathy-skills",
        "profiles": [],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "andrej-karpathy-skills",
            "src": "forrestchang/andrej-karpathy-skills",
            "id": "andrej-karpathy-skills@karpathy-skills"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 1,
        "id": "ponytail",
        "name": "Ponytail",
        "cat": "코드 품질/비용 절감",
        "tier": "pick",
        "line": "불필요한 코드를 안 짜게 막아 주는 플러그인",
        "what": "코드를 쓰기 전에 “꼭 필요한가, 이미 있는 걸로 되나”를 먼저 따지게 합니다. 제작자 벤치마크 기준 코드 -53%, 토큰 -45%, 위험한 로직에 테스트가 붙는 비율 98%.",
        "use": "설치만 하면 코딩할 때 자동으로 적용됩니다.",
        "repo": "https://github.com/DietrichGebert/ponytail",
        "profiles": [
          "dev"
        ],
        "modes": [
          "saver"
        ],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "ponytail",
            "src": "DietrichGebert/ponytail",
            "id": "ponytail@ponytail"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 2,
        "id": "unslop",
        "name": "Unslop",
        "cat": "디자인/UI",
        "tier": "pick",
        "line": "AI 티 나는 UI를 깔끔하게 고쳐 주는 스킬",
        "what": "보라색 그라데이션, 글로우, 이모지 라벨, 들쑥날쑥한 여백 같은 “AI가 만든 티”를 찾아내고, 제품 성격에 맞는 디자인으로 고쳐 줍니다.",
        "use": "화면 작업 중에 /unslop 을 입력하세요.",
        "repo": "https://github.com/heydamir/unslop",
        "profiles": [
          "dev"
        ],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "unslop",
            "src": "heydamir/unslop",
            "id": "unslop@heydamir"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 3,
        "id": "egm",
        "name": "Elephant-Goldfish (EGM)",
        "cat": "기획/검토",
        "tier": "pick",
        "line": "설계서를 쓰고 맥락 없는 AI가 검토",
        "what": "맥락을 다 아는 AI(코끼리)가 설계서를 쓰고, 이전 대화를 모르는 AI들(금붕어)이 초안만 보고 빈틈을 찾습니다. 혼자 기획할 때 놓치는 가정을 잡아 줍니다. Google 저장소.",
        "use": "설계나 기획을 시작할 때 EGM으로 명세서를 써 달라고 하세요. 설치 후 새 세션을 여세요.",
        "repo": "https://github.com/google/elephant-goldfish-model",
        "profiles": [
          "plan",
          "dev"
        ],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "egm",
            "src": "google/elephant-goldfish-model",
            "id": "egm@egm"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 4,
        "id": "agent-reach",
        "name": "Agent Reach",
        "cat": "리서치/인터넷 접근",
        "tier": "pick",
        "type": "skill",
        "line": "SNS·웹을 CLI 하나로 읽고 검색",
        "what": "GitHub, YouTube, 웹 등을 Claude가 직접 읽고 검색하게 해 주는 CLI와 스킬 묶음입니다. 레딧·트위터·샤오홍슈 등은 선택 추가이고 일부는 로그인이 필요하거나 막힐 수 있습니다.",
        "use": "설치 뒤 agent-reach setup 이 채널 설정을 물어봅니다.",
        "repo": "https://github.com/Panniantong/Agent-Reach",
        "profiles": [
          "research",
          "marketing"
        ],
        "needs": [
          "uv"
        ],
        "flags": [
          "login"
        ],
        "steps": [
          {
            "op": "run",
            "label": "Agent Reach 설치 (uv tool)",
            "sh": "uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip",
            "ps": "uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip"
          },
          {
            "op": "run",
            "label": "Agent Reach 초기 설정",
            "sh": "agent-reach setup",
            "ps": "agent-reach setup",
            "interactive": true
          }
        ],
        "after": [
          "PyPI의 agent-reach 패키지는 이 프로젝트가 아닙니다. pip로 따로 설치하지 마세요.",
          "유튜브 음성→텍스트 등은 Groq/OpenAI 키가 필요합니다."
        ]
      },
      {
        "no": 6,
        "id": "higgsfield",
        "name": "Higgsfield",
        "cat": "영상/이미지 생성",
        "tier": "pick",
        "line": "힉스필드 이미지·영상 생성을 Claude에서 호출",
        "what": "Claude가 힉스필드의 이미지·영상 생성 모델을 직접 부릅니다. 유료 구독과 계정 로그인이 필요합니다.",
        "use": "“이 장면으로 5초 영상 만들어줘” 처럼 요청하세요.",
        "repo": "https://higgsfield.ai/mcp",
        "profiles": [
          "creative"
        ],
        "needs": [
          "node"
        ],
        "flags": [
          "paid",
          "login"
        ],
        "steps": [
          {
            "op": "run",
            "label": "Higgsfield CLI 설치",
            "sh": "npm i -g @higgsfield/cli",
            "ps": "npm i -g '@higgsfield/cli'"
          },
          {
            "op": "run",
            "label": "Higgsfield 로그인",
            "sh": "higgsfield auth login",
            "ps": "higgsfield auth login",
            "interactive": true
          },
          {
            "op": "skills",
            "args": "higgsfield-ai/skills"
          }
        ],
        "connector": "https://mcp.higgsfield.ai/mcp",
        "type": "skill"
      },
      {
        "no": 7,
        "id": "hyperframes",
        "name": "HyperFrames",
        "cat": "영상 제작",
        "tier": "pick",
        "line": "HTML로 영상을 쓰고 렌더링 (HeyGen)",
        "what": "영상을 HTML로 작성하고 렌더링하는 HeyGen의 오픈소스 도구입니다. 자막, 모션그래픽, 설명 영상을 코드로 만듭니다.",
        "use": "/hyperframes:hyperframes 로 호출합니다.",
        "repo": "https://github.com/heygen-com/hyperframes",
        "profiles": [
          "creative"
        ],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "hyperframes",
            "src": "anthropics/claude-plugins-official",
            "id": "hyperframes@claude-plugins-official"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 8,
        "id": "blender-mcp",
        "name": "Blender MCP",
        "cat": "3D/크리에이티브",
        "tier": "pick",
        "line": "블렌더(3D)를 말로 조작",
        "what": "Claude가 블렌더에 연결돼 “빨간 정육면체를 만들고 조명을 추가해” 같은 말로 3D 작업을 합니다. 블렌더가 설치돼 있어야 하고, 블렌더 쪽 애드온 설정이 필요합니다.",
        "use": "블렌더를 연 상태에서 Claude에게 3D 작업을 요청하세요.",
        "repo": "https://github.com/ahujasid/mcp-for-blender",
        "profiles": [
          "creative"
        ],
        "needs": [
          "uv"
        ],
        "flags": [
          "manual"
        ],
        "steps": [
          {
            "op": "mcp",
            "name": "blender",
            "cmd": [
              "uvx",
              "mcp-for-blender"
            ]
          }
        ],
        "after": [
          "블렌더 애드온 설치·연결 방법은 저장소 README를 따르세요. 설치 후 Claude 앱을 완전히 껐다 켜세요."
        ],
        "type": "mcp"
      },
      {
        "no": 9,
        "id": "playwright-mcp",
        "name": "Playwright MCP",
        "cat": "브라우저 자동화",
        "tier": "pick",
        "line": "실제 브라우저를 열어 클릭·입력·확인",
        "what": "Claude가 진짜 브라우저를 열어 페이지를 클릭하고 입력하고 화면을 확인합니다. 내가 만든 웹사이트가 실제로 동작하는지 검사하거나 반복 웹 작업을 시킬 때 씁니다. 마이크로소프트 공식.",
        "use": "“localhost:3000 열어서 로그인 버튼 눌러보고 확인해줘” 처럼 요청하세요.",
        "repo": "https://github.com/microsoft/playwright-mcp",
        "profiles": [
          "dev",
          "research"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "mcp",
            "name": "playwright",
            "cmd": [
              "npx",
              "@playwright/mcp@latest"
            ]
          }
        ],
        "type": "mcp"
      },
      {
        "no": 11,
        "id": "security-audit",
        "name": "Security Audit (Cloudflare)",
        "cat": "보안",
        "tier": "pick",
        "line": "단계별 코드 보안 감사 스킬",
        "what": "여러 단계로 코드의 보안 취약점을 찾고, 검증된 결과만 남겨 줍니다. 배포 전에 한 번 돌려 보기 좋습니다. Cloudflare 제작.",
        "use": "“이 저장소 보안 감사해줘” 라고 요청하세요.",
        "repo": "https://github.com/cloudflare/security-audit-skill",
        "profiles": [
          "dev"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "https://github.com/cloudflare/security-audit-skill --skill security-audit"
          }
        ],
        "type": "skill"
      },
      {
        "no": 12,
        "id": "graphify",
        "name": "Graphify",
        "cat": "코드 이해",
        "tier": "pick",
        "type": "skill",
        "line": "코드·문서를 질문 가능한 지식 그래프로",
        "what": "코드, 문서, PDF를 서로 연결된 지식 그래프로 바꿔 “이 함수는 어디서 쓰여?”, “이 문서들의 핵심 개념은?” 같은 질문에 답하게 합니다. 처음 보는 큰 코드베이스를 파악할 때 좋습니다.",
        "use": "폴더에서 /graphify . 을 입력하세요.",
        "repo": "https://github.com/Graphify-Labs/graphify",
        "profiles": [
          "dev",
          "plan",
          "research"
        ],
        "needs": [
          "uv"
        ],
        "flags": [],
        "steps": [
          {
            "op": "run",
            "label": "Graphify 설치 (패키지명 graphifyy)",
            "sh": "uv tool install graphifyy",
            "ps": "uv tool install graphifyy"
          },
          {
            "op": "run",
            "label": "Graphify를 Claude Code에 연결",
            "sh": "graphify install",
            "ps": "graphify install",
            "agents": [
              "claude"
            ]
          },
          {
            "op": "run",
            "label": "Graphify를 Codex에 연결",
            "sh": "graphify install --platform codex",
            "ps": "graphify install --platform codex",
            "agents": [
              "codex"
            ]
          },
          {
            "op": "run",
            "label": "Graphify를 Grok Build에 연결 (공용 스킬 폴더 ~/.agents/skills)",
            "sh": "graphify install --platform agents",
            "ps": "graphify install --platform agents",
            "agents": [
              "grok"
            ]
          },
          {
            "op": "run",
            "label": "Graphify를 Antigravity CLI에 연결",
            "sh": "graphify install --platform antigravity",
            "ps": "graphify install --platform antigravity-windows",
            "agents": [
              "antigravity"
            ]
          }
        ],
        "after": [
          "Python 3.11.5~3.14 가 필요합니다."
        ]
      },
      {
        "no": 13,
        "id": "lemo-opuscar",
        "name": "Lemo Opuscar",
        "cat": "영상 제작",
        "tier": "pick",
        "line": "영화 스타일 99종 영상 제작 스킬",
        "what": "코드로 만드는 영화 스타일 99가지(색감, 카메라 무빙, 타이틀 등)를 제공합니다. 짧은 영상에 분위기를 입힐 때 씁니다.",
        "use": "원하는 영화 스타일을 말하며 영상을 만들어 달라고 하세요.",
        "repo": "https://github.com/lemomo-ai/lemo-opuscar",
        "profiles": [
          "creative"
        ],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "lemo-opuscar",
            "src": "lemomo-ai/lemo-opuscar",
            "id": "lemo-opuscar@lemolab"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 14,
        "id": "last30days",
        "name": "Last 30 Days",
        "cat": "리서치",
        "tier": "pick",
        "line": "최근 30일 이야기를 모아 요약",
        "what": "레딧, X, 유튜브, 해커뉴스, 웹에서 특정 주제의 최근 30일 이야기를 모아 요약합니다. 트렌드 파악, 경쟁사 동향, 콘텐츠 아이디어에 좋습니다.",
        "use": "/last30days 주제 로 호출합니다.",
        "repo": "https://github.com/mvanhorn/last30days-skill",
        "profiles": [
          "research",
          "marketing"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "mvanhorn/last30days-skill"
          }
        ],
        "after": [
          "플러그인 방식과 npx skills 방식을 둘 다 설치하면 /last30days 가 중복됩니다. 이 도구는 npx skills 방식 하나만 씁니다."
        ],
        "type": "skill"
      },
      {
        "no": 15,
        "id": "omniroute",
        "name": "OmniRoute",
        "cat": "AI 게이트웨이",
        "tier": "pick",
        "type": "setting",
        "line": "여러 AI 제공사를 한 주소로 묶는 게이트웨이",
        "what": "여러 AI 회사와 무료 모델을 한 주소로 묶어 주는 서버입니다. 내 컴퓨터에서 따로 켜 두고 Claude Code에 연결합니다. 초보자에게는 필요하지 않습니다.",
        "use": "설치 뒤 터미널에서 omniroute 를 실행하고 API 키를 만든 다음 Claude에 연결하세요.",
        "repo": "https://github.com/cheaper-inference/OmniRoute",
        "profiles": [],
        "modes": [
          "saver"
        ],
        "needs": [
          "node"
        ],
        "flags": [
          "server",
          "terms",
          "manual"
        ],
        "steps": [
          {
            "op": "run",
            "label": "OmniRoute 설치",
            "sh": "npm install -g omniroute",
            "ps": "npm install -g omniroute"
          }
        ],
        "after": [
          "Node.js 22.22 이상이 필요합니다.",
          "서버 실행: omniroute",
          "연결: claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream --header \"Authorization: Bearer <manage 권한 API 키>\""
        ]
      },
      {
        "no": 16,
        "id": "ecc",
        "name": "Everything Claude Code (ECC)",
        "cat": "올인원 세팅",
        "tier": "pick",
        "line": "스킬·에이전트·보안 규칙 올인원 세팅",
        "what": "스킬, 에이전트, 메모리, 보안 규칙을 한 번에 깔아 주는 대형 묶음입니다. 강력하지만 훅이 많이 들어오고 Superpowers 등과 역할이 겹칩니다. 다른 것과 섞기보다 이것 하나로 가고 싶을 때 고르세요.",
        "use": "설치 뒤 /plugin list 에 ecc@ecc 가 보이면 됩니다.",
        "repo": "https://github.com/affaan-m/ECC",
        "profiles": [],
        "needs": [],
        "flags": [
          "hooks"
        ],
        "agents": [
          "claude",
          "codex",
          "antigravity",
          "grok"
        ],
        "steps": [
          {
            "op": "plugin",
            "name": "ecc",
            "src": "affaan-m/ECC",
            "id": "ecc@ecc"
          }
        ],
        "after": [
          "훅 구성을 직접 고르려면 터미널에서 npx ecc-universal@2.2.3 setup (Node.js 18 이상). 이 도구의 플러그인 설치와 같은 ecc@ecc 를 다루니 한 가지 방법만 쓰고, 훅을 settings.json 에 따로 복사하지 마세요."
        ],
        "type": "plugin"
      },
      {
        "no": 17,
        "id": "mattpocock-skills",
        "name": "Matt Pocock Skills",
        "cat": "개발 습관",
        "tier": "pick",
        "line": "TypeScript 개발자의 실무 스킬 모음",
        "what": "TypeScript 전문가 매트 포콕이 실제로 쓰는 개발 스킬 모음입니다. TypeScript·JavaScript 프로젝트에서 특히 좋습니다.",
        "use": "설치 후 setup-matt-pocock-skills 스킬을 한 번 실행하세요.",
        "repo": "https://github.com/mattpocock/skills",
        "profiles": [
          "dev"
        ],
        "needs": [],
        "flags": [
          "manual"
        ],
        "steps": [
          {
            "op": "plugin",
            "name": "mattpocock-skills",
            "src": "anthropics/claude-plugins-official",
            "id": "mattpocock-skills@claude-plugins-official"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 18,
        "id": "rea",
        "name": "REA (Reverse Engineer Anything)",
        "cat": "리버스 엔지니어링",
        "tier": "pick",
        "type": "mcp",
        "line": "앱·바이너리를 AI로 분석하는 MCP",
        "what": "앱 동작부터 바이너리까지 AI로 분석합니다. 남의 소프트웨어 분석 도구라 라이선스·약관을 확인하고 학습용이나 내 제품에만 쓰세요.",
        "use": "설정 후 에이전트(Claude)를 재시작하세요.",
        "repo": "https://github.com/morluto/rea",
        "profiles": [
          "reverse"
        ],
        "needs": [
          "node"
        ],
        "flags": [
          "terms"
        ],
        "steps": [
          {
            "op": "run",
            "label": "REA 설정",
            "sh": "npx -y rea-agents setup",
            "ps": "npx -y rea-agents setup",
            "interactive": true
          }
        ]
      },
      {
        "no": 19,
        "id": "claude-seo",
        "name": "Claude SEO",
        "cat": "마케팅/SEO",
        "tier": "pick",
        "line": "검색 최적화 점검 서브스킬 26개",
        "what": "웹사이트의 검색 최적화(SEO)를 점검하고 콘텐츠를 분석하는 서브스킬 26개 묶음입니다. 블로그, 쇼핑몰, 랜딩페이지 운영자에게 좋습니다.",
        "use": "설치 후 Claude Code에서 /seo setup 을 한 번 실행하세요.",
        "repo": "https://github.com/AgriciDaniel/claude-seo",
        "profiles": [
          "marketing"
        ],
        "needs": [],
        "flags": [
          "manual"
        ],
        "steps": [
          {
            "op": "plugin",
            "name": "claude-seo",
            "src": "AgriciDaniel/claude-seo",
            "id": "claude-seo@agricidaniel-claude-seo"
          }
        ],
        "after": [
          "Claude Code에서 /seo setup 실행"
        ],
        "type": "plugin"
      },
      {
        "no": 20,
        "id": "freellmapi",
        "name": "Free LLM API",
        "cat": "AI 게이트웨이",
        "tier": "pick",
        "type": "mcp",
        "line": "무료 AI 제공사를 /v1 주소 하나로",
        "what": "무료 AI 제공사 수십 곳을 한 주소로 묶어 주는 서버입니다. Docker가 필요하고 제공사마다 약관과 안정성이 다릅니다. 초보자에게는 필요하지 않습니다.",
        "use": "설치 뒤 새 대화에서 “FreeLLMAPI 설정해줘”라고 말하면, AI가 라우터(Docker)를 깔고 무료 제공사 키를 넣는 화면을 열어 줍니다.",
        "repo": "https://github.com/tashfeenahmed/freellmapi",
        "profiles": [],
        "modes": [
          "saver"
        ],
        "needs": [
          "node",
          "docker"
        ],
        "flags": [
          "server",
          "terms",
          "remote",
          "manual"
        ],
        "steps": [
          {
            "op": "mcp",
            "name": "freellmapi",
            "cmd": [
              "npx",
              "-y",
              "freellmapi",
              "mcp"
            ]
          }
        ],
        "after": [
          "새 대화에서 “FreeLLMAPI 설정해줘”라고 말하세요. 설치 단계마다 AI가 확인을 받고, 제공사 키는 대화에 들어가지 않습니다."
        ]
      },
      {
        "no": 22,
        "id": "remotion",
        "name": "Remotion Skills",
        "cat": "영상 제작",
        "tier": "pick",
        "line": "리액트 영상 도구 Remotion용 스킬",
        "what": "리액트로 영상을 만드는 Remotion을 Claude가 잘 다루도록 돕는 스킬입니다. 데이터 기반 영상, 반복 템플릿 영상에 좋습니다.",
        "use": "새 영상 프로젝트는 npx create-video@latest --skills 로 시작해도 됩니다.",
        "repo": "https://github.com/remotion-dev/skills",
        "profiles": [
          "creative"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "remotion-dev/skills"
          }
        ],
        "type": "skill"
      },
      {
        "no": 23,
        "id": "craft-anything",
        "name": "Craft Anything",
        "cat": "리버스/제작",
        "tier": "pick",
        "type": "setting",
        "line": "웹·앱·게임을 분석해 내 버전을 만드는 앱",
        "what": "Claude 플러그인이 아니라 데스크톱 앱입니다. 웹·앱·게임이 어떻게 만들어졌는지 분석합니다. 자동 설치하지 않고 다운로드 페이지만 안내합니다.",
        "use": "릴리스 페이지에서 내 OS용 앱을 받으세요.",
        "repo": "https://github.com/storytold/craft-anything",
        "profiles": [
          "reverse"
        ],
        "needs": [],
        "flags": [
          "terms",
          "manual"
        ],
        "steps": [],
        "after": [
          "다운로드: https://github.com/storytold/craft-anything/releases/latest"
        ]
      },
      {
        "no": 24,
        "id": "claude-mem",
        "name": "Claude-Mem",
        "cat": "메모리",
        "tier": "pick",
        "type": "plugin",
        "line": "세션 기억을 저장해 다음에 불러옴",
        "what": "세션에서 한 일을 저장했다가 다음 세션에 자동으로 불러옵니다. 같은 프로젝트를 며칠씩 이어서 할 때 매번 설명하는 수고를 덜어 줍니다. 익명 사용 통계가 기본으로 켜져 있습니다.",
        "use": "설치만 하면 자동으로 기록·회상합니다.",
        "repo": "https://github.com/thedotmack/claude-mem",
        "profiles": [
          "dev",
          "plan"
        ],
        "needs": [
          "node"
        ],
        "flags": [
          "hooks"
        ],
        "steps": [
          {
            "op": "run",
            "label": "Claude-Mem 설치 (Claude Code)",
            "sh": "npx -y claude-mem install --ide claude-code",
            "ps": "npx -y claude-mem install --ide claude-code",
            "agents": [
              "claude"
            ]
          },
          {
            "op": "run",
            "label": "Claude-Mem 설치 (Codex)",
            "sh": "npx -y claude-mem install --ide codex-cli",
            "ps": "npx -y claude-mem install --ide codex-cli",
            "agents": [
              "codex"
            ]
          },
          {
            "op": "run",
            "label": "Claude-Mem 기억 불러오기 (Grok Build, 지금 폴더)",
            "sh": "npx -y claude-mem grok install",
            "ps": "npx -y claude-mem grok install",
            "agents": [
              "grok"
            ]
          },
          {
            "op": "run",
            "label": "Claude-Mem 설치 (Antigravity)",
            "sh": "npx -y claude-mem install --ide antigravity",
            "ps": "npx -y claude-mem install --ide antigravity",
            "agents": [
              "antigravity"
            ]
          }
        ],
        "after": [
          "통계 끄기: npx claude-mem telemetry disable",
          "npm install -g claude-mem 은 SDK만 설치하니 쓰지 마세요.",
          "Codex: 처음 열 때 훅을 믿을지 물으면 허용하세요. 지나쳤다면 Codex 안에서 /hooks 로 허용합니다."
        ]
      },
      {
        "no": 25,
        "id": "caveman",
        "name": "Caveman",
        "cat": "토큰 절약",
        "tier": "pick",
        "line": "짧은 말투로 답변을 줄여 토큰 절약",
        "what": "Claude의 답변을 원시인처럼 아주 짧게 만들어 토큰(비용)을 아낍니다. 대신 설명이 줄어 초보자에게는 불친절할 수 있습니다.",
        "use": "설치하면 답변 말투가 짧아집니다. 필요 없을 때는 /plugin 에서 끄세요.",
        "repo": "https://github.com/JuliusBrussee/caveman",
        "profiles": [],
        "modes": [
          "saver"
        ],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "caveman",
            "src": "JuliusBrussee/caveman",
            "id": "caveman@caveman"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 26,
        "id": "agency-agents",
        "name": "Agency Agents",
        "cat": "에이전트 모음",
        "tier": "pick",
        "type": "role",
        "line": "직군별 AI 에이전트 모음",
        "what": "프런트엔드 개발자, 마케터, 디자이너 등 직군별 AI 에이전트 인격을 한꺼번에 추가합니다. “마케터 에이전트로 검토해줘” 처럼 역할을 나눠 맡길 수 있습니다.",
        "use": "설치 뒤 Claude Code의 /agents 에서 목록을 볼 수 있습니다.",
        "repo": "https://github.com/msitarzewski/agency-agents",
        "profiles": [
          "biz",
          "marketing"
        ],
        "needs": [
          "git"
        ],
        "flags": [],
        "agents": [
          "claude",
          "codex",
          "antigravity"
        ],
        "steps": [
          {
            "op": "run",
            "label": "Agency Agents 설치 (Claude Code)",
            "sh": "tmp=\"$(mktemp -d)\" && git clone --depth 1 https://github.com/msitarzewski/agency-agents \"$tmp/agency-agents\" && (cd \"$tmp/agency-agents\" && ./scripts/install.sh --tool claude-code)",
            "ps": null,
            "why": "설치 스크립트가 bash 전용입니다. Windows에서는 Agency Agents 앱(Windows·macOS·Linux)으로 클릭 설치하거나 WSL에서 설치하세요.",
            "agents": [
              "claude"
            ]
          },
          {
            "op": "run",
            "label": "Agency Agents 설치 (Codex)",
            "sh": "tmp=\"$(mktemp -d)\" && git clone --depth 1 https://github.com/msitarzewski/agency-agents \"$tmp/agency-agents\" && (cd \"$tmp/agency-agents\" && ./scripts/install.sh --tool codex)",
            "ps": null,
            "why": "설치 스크립트가 bash 전용입니다. Windows에서는 Agency Agents 앱(Windows·macOS·Linux)으로 클릭 설치하거나 WSL에서 설치하세요.",
            "agents": [
              "codex"
            ]
          },
          {
            "op": "run",
            "label": "Agency Agents 설치 (Antigravity CLI)",
            "sh": "tmp=\"$(mktemp -d)\" && git clone --depth 1 https://github.com/msitarzewski/agency-agents \"$tmp/agency-agents\" && (cd \"$tmp/agency-agents\" && ./scripts/install.sh --tool antigravity)",
            "ps": null,
            "why": "설치 스크립트가 bash 전용입니다. Windows에서는 Agency Agents 앱(Windows·macOS·Linux)으로 클릭 설치하거나 WSL에서 설치하세요.",
            "agents": [
              "antigravity"
            ]
          }
        ],
        "after": [
          "앱으로 설치하려면: https://github.com/msitarzewski/agency-agents/releases/latest (macOS는 brew install --cask msitarzewski/agency-agents/agency-agents)",
          "일부 팀만: ./scripts/install.sh --tool claude-code --division engineering,security"
        ]
      },
      {
        "no": 27,
        "id": "supabase-mcp",
        "name": "Supabase MCP",
        "cat": "데이터베이스",
        "tier": "pick",
        "line": "슈파베이스 프로젝트를 읽고 관리하는 공식 MCP",
        "what": "Claude가 내 Supabase 데이터베이스의 테이블을 읽고 마이그레이션을 만들고 관리합니다. Supabase를 쓰는 사람만 필요합니다. 데이터 권한이 크니 보안 안내를 먼저 읽으세요.",
        "use": "처음 쓸 때 Supabase 로그인 창이 뜹니다.",
        "repo": "https://github.com/supabase/mcp",
        "profiles": [],
        "needs": [],
        "flags": [
          "login"
        ],
        "steps": [
          {
            "op": "mcphttp",
            "name": "supabase",
            "url": "https://mcp.supabase.com/mcp"
          }
        ],
        "connector": "https://mcp.supabase.com/mcp",
        "type": "mcp"
      },
      {
        "no": 28,
        "id": "replica",
        "name": "Replica",
        "cat": "리버스/제작",
        "tier": "pick",
        "line": "앱을 분석·재현·테스트하는 스킬 11개",
        "what": "앱을 분석하고 재현하고 버그까지 테스트하는 스킬 11개입니다. 다른 서비스 복제에는 저작권·약관 문제가 있을 수 있습니다.",
        "use": "분석할 앱을 알려 주고 구조를 파악해 달라고 하세요.",
        "repo": "https://github.com/Jakeschincariol/replica-skill",
        "profiles": [
          "reverse"
        ],
        "needs": [
          "python"
        ],
        "flags": [
          "terms"
        ],
        "steps": [
          {
            "op": "plugin",
            "name": "replica-skill",
            "src": "Jakeschincariol/replica-skill",
            "id": "replica-skill@replica-skill"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 29,
        "id": "instagram",
        "name": "Instagram Agent Skill",
        "cat": "SNS 운영",
        "tier": "pick",
        "line": "인스타 운영용 스킬 13개",
        "what": "릴스 훅 26종, 바이럴 리서치 등 인스타그램 운영을 돕는 스킬 13개입니다.",
        "use": "“이 주제로 릴스 훅 10개 뽑아줘” 처럼 요청하세요.",
        "repo": "https://github.com/Jakeschincariol/instagram-agent-skill",
        "profiles": [
          "marketing"
        ],
        "needs": [
          "git"
        ],
        "flags": [],
        "steps": [
          {
            "op": "clone",
            "repo": "https://github.com/Jakeschincariol/instagram-agent-skill.git",
            "from": "skills",
            "match": "ig-*",
            "to": "skills"
          }
        ],
        "type": "skill"
      },
      {
        "no": 30,
        "id": "founder-skill",
        "name": "Founder Skill",
        "cat": "창업/사업",
        "tier": "pick",
        "line": "출시 전 사업 아이디어를 검증하는 스킬 11개",
        "what": "출시 전에 사업 아이디어를 여러 관점으로 검증해 줍니다. 실제 인물과 무관한 AI 시뮬레이션입니다.",
        "use": "아이디어를 설명하고 검증해 달라고 하세요.",
        "repo": "https://github.com/Jakeschincariol/founder-skill",
        "profiles": [
          "biz",
          "plan"
        ],
        "needs": [
          "python"
        ],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "founder-skill",
            "src": "Jakeschincariol/founder-skill",
            "id": "founder-skill@founder-skill"
          }
        ],
        "type": "plugin"
      },
      {
        "no": 31,
        "id": "career-ops",
        "name": "Career Ops",
        "cat": "취업/커리어",
        "tier": "pick",
        "type": "skill",
        "line": "채용 공고를 내 이력서와 점수로 비교",
        "what": "채용 공고를 모아 내 이력서와 1~5점으로 비교해 주는 구직 에이전트입니다. 구직 중일 때만 필요합니다.",
        "use": "구직용 폴더에서 career-ops init 을 실행해 시작하세요.",
        "repo": "https://github.com/career-ops-hq/career-ops",
        "profiles": [
          "biz"
        ],
        "needs": [
          "node"
        ],
        "flags": [
          "manual"
        ],
        "steps": [
          {
            "op": "run",
            "label": "Career Ops 설치",
            "sh": "npm i -g @santifer/career-ops",
            "ps": "npm i -g '@santifer/career-ops'"
          }
        ],
        "after": [
          "구직용 폴더에서: npx @santifer/career-ops init",
          "PDF 만들기용: npx playwright install chromium"
        ]
      },
      {
        "no": 32,
        "id": "cli-anything",
        "name": "CLI-Anything",
        "cat": "에이전트 도구화",
        "tier": "pick",
        "line": "어떤 소프트웨어든 AI용 CLI로 변환",
        "what": "여러 소프트웨어를 AI가 다룰 수 있는 명령줄 도구로 바꿔 주는 허브입니다. 여기서는 허브 안내 스킬을 설치합니다.",
        "use": "쓰고 싶은 프로그램을 말하면 맞는 CLI를 찾아 설치하도록 안내합니다.",
        "repo": "https://github.com/HKUDS/CLI-Anything",
        "profiles": [
          "reverse"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "HKUDS/CLI-Anything --skill cli-hub-meta-skill"
          }
        ],
        "type": "skill"
      },
      {
        "no": 33,
        "id": "earshot",
        "name": "Earshot",
        "cat": "오디오",
        "tier": "pick",
        "line": "말로 설명하면 효과음을 코드로 생성",
        "what": "“문이 삐걱 열리는 소리” 처럼 말로 설명하면 효과음을 코드로 만들어 줍니다. 게임, 앱, 영상 효과음에 씁니다.",
        "use": "원하는 소리를 설명하세요.",
        "repo": "https://github.com/Leonxlnx/earshot",
        "profiles": [
          "creative"
        ],
        "needs": [
          "node",
          "python"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "Leonxlnx/earshot"
          },
          {
            "op": "run",
            "label": "Earshot 파이썬 패키지 (GitHub에서)",
            "sh": "python3 -m pip install --user \"earshot @ git+https://github.com/Leonxlnx/earshot\"",
            "ps": "python -m pip install --user \"earshot @ git+https://github.com/Leonxlnx/earshot\""
          }
        ],
        "after": [
          "PyPI의 earshot 은 다른 프로젝트입니다. 꼭 GitHub 주소로 설치하세요."
        ],
        "type": "skill"
      },
      {
        "no": 34,
        "id": "reanimate",
        "name": "Reanimate",
        "cat": "모션/애니메이션",
        "tier": "pick",
        "line": "화면 속 애니메이션을 분석해 재현",
        "what": "화면 녹화 속 애니메이션을 프레임 단위로 분석해 똑같이 움직이는 코드로 재현합니다. 저작권 있는 애니메이션 복제에는 주의하세요.",
        "use": "/reanimate 로 호출합니다.",
        "repo": "https://github.com/NiazMorshed2007/reanimate",
        "profiles": [
          "creative",
          "dev"
        ],
        "needs": [
          "node"
        ],
        "flags": [
          "terms"
        ],
        "steps": [
          {
            "op": "skills",
            "args": "NiazMorshed2007/reanimate"
          }
        ],
        "type": "skill"
      },
      {
        "no": 35,
        "id": "ui-ux-pro-max",
        "name": "UI UX Pro Max",
        "cat": "디자인/UI",
        "tier": "pick",
        "line": "스타일·색·폰트·UX 지침으로 화면 설계를 돕는 스킬",
        "what": "UI 스타일, 색상 팔레트, 폰트 조합, UX 지침을 검색해 프로젝트에 맞는 디자인 시스템을 만들어 줍니다. 화면을 새로 만들 때 방향을 잡는 데 좋습니다. 검색 스크립트는 Python 표준 라이브러리만 쓰고 네트워크를 쓰지 않습니다.",
        "use": "화면 작업을 요청하면 자동으로 쓰입니다. 디자인 시스템을 먼저 만들어 달라고 해도 됩니다.",
        "repo": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
        "profiles": [
          "dev"
        ],
        "needs": [
          "python"
        ],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "ui-ux-pro-max",
            "src": "nextlevelbuilder/ui-ux-pro-max-skill",
            "id": "ui-ux-pro-max@ui-ux-pro-max-skill"
          }
        ],
        "after": [
          "Unslop 과 같이 쓸 수 있습니다: UI UX Pro Max 로 방향을 잡고, Unslop 으로 AI 티를 걷어 내는 식입니다."
        ],
        "type": "plugin"
      },
      {
        "no": 36,
        "id": "game-studios",
        "name": "Claude Code Game Studios",
        "cat": "게임 개발",
        "tier": "pick",
        "type": "setting",
        "line": "말로 설명하면 브라우저 게임을 만들어 주는 게임 스튜디오 템플릿",
        "what": "에이전트 49개와 스킬 75개가 기획·개발·QA를 나눠 맡는 게임 개발용 프로젝트 템플릿입니다. 게임을 설명하면 몇 가지를 묻고 한 장짜리 기획서를 쓴 뒤 바로 플레이할 수 있는 브라우저 게임을 만듭니다. 지금 폴더에 설치하는 도구가 아니라, 새 게임 폴더를 이 저장소로 만들어 그 안에서 Claude를 여는 방식입니다.",
        "use": "새 게임 폴더에서 Claude를 열고 /prototype <게임 아이디어> 또는 /start 를 입력하세요.",
        "repo": "https://github.com/Donchitos/Claude-Code-Game-Studios",
        "profiles": [
          "creative",
          "game"
        ],
        "needs": [
          "git",
          "python"
        ],
        "flags": [
          "hooks",
          "manual"
        ],
        "agents": [
          "claude"
        ],
        "steps": [],
        "after": [
          "새 게임 폴더 만들기: git clone https://github.com/Donchitos/Claude-Code-Game-Studios.git my-game 후 cd my-game 에서 claude 실행 (CLAUDE.md 가 있는 맨 위 폴더에서 열어야 훅과 규칙이 켜집니다).",
          "훅 15개가 그 폴더 안에서만 돌고, Windows에서는 Git for Windows 의 Bash 가 있어야 훅이 켜집니다. 게임을 돌려 보고 화면을 찍는 데 Chrome·Edge 가 쓰입니다.",
          "일부 상위 에이전트가 비싼 모델을 쓰도록 돼 있을 수 있으니 시작 전에 .claude/agents/ 의 model 설정을 확인하세요."
        ]
      },
      {
        "no": 37,
        "id": "sprite-gen",
        "name": "sprite-gen",
        "cat": "게임 아트",
        "tier": "pick",
        "type": "skill",
        "line": "캐릭터 그림 한 장으로 2D 애니메이션 스프라이트 만들기",
        "what": "캐릭터 기준 그림 한 장으로 대기·공격·점프 같은 동작을 같은 화풍으로 만들고, 배경을 투명하게 빼고, 게임 엔진용 아틀라스와 manifest.json 까지 뽑아 주는 스킬과 Python 도구입니다. 이미 있는 그림 정리는 내 컴퓨터에서 무료로 되지만, 새 그림·영상을 만들 때는 Codex(ChatGPT) 로그인이나 Grok 로그인(또는 XAI_API_KEY)이 필요합니다.",
        "use": "“base.png 로 sprite-gen 스킬을 써서 idle, attack, jump 를 4프레임씩 만들고 투명 아틀라스로 내보내 줘” 처럼 요청하세요.",
        "repo": "https://github.com/aldegad/sprite-gen",
        "profiles": [
          "creative",
          "game"
        ],
        "needs": [
          "git",
          "python"
        ],
        "flags": [
          "login",
          "manual"
        ],
        "agents": [
          "claude",
          "grok"
        ],
        "steps": [
          {
            "op": "run",
            "label": "sprite-gen 내려받아 스킬 폴더에 두기 (~/.claude/skills/sprite-gen)",
            "sh": "d=\"$HOME/.claude/skills/sprite-gen\"; if [ -d \"$d/.git\" ]; then git -C \"$d\" pull --ff-only; else mkdir -p \"$HOME/.claude/skills\" && git clone --depth 1 https://github.com/aldegad/sprite-gen.git \"$d\"; fi",
            "ps": "$d = Join-Path $env:USERPROFILE \".claude\\skills\\sprite-gen\"; if (Test-Path (Join-Path $d \".git\")) { git -C $d pull --ff-only } else { New-Item -ItemType Directory -Force -Path (Split-Path $d) | Out-Null; git clone --depth 1 https://github.com/aldegad/sprite-gen.git $d }; if ($LASTEXITCODE -ne 0) { throw \"git 실패\" }"
          },
          {
            "op": "run",
            "label": "sprite-gen 전용 Python 환경 만들기 (Pillow, NumPy)",
            "sh": "d=\"$HOME/.claude/skills/sprite-gen\" && python3 -m venv \"$d/.venv\" && \"$d/.venv/bin/pip\" install -e \"$d\"",
            "ps": "$d = Join-Path $env:USERPROFILE \".claude\\skills\\sprite-gen\"; python -m venv (Join-Path $d \".venv\"); if ($LASTEXITCODE -ne 0) { throw \"venv 실패\" }; & (Join-Path $d \".venv\\Scripts\\python.exe\") -m pip install -e $d; if ($LASTEXITCODE -ne 0) { throw \"pip 실패\" }"
          }
        ],
        "after": [
          "Python 3.11 이상이 필요합니다. 스킬은 ~/.claude/skills/sprite-gen 안의 .venv 만 씁니다.",
          "영상으로 움직임을 만들려면 ffmpeg, img2webp 가 더 필요하고, 걷기·달리기 루프 보정은 sprite-gen rife install 로 한 번 설치합니다.",
          "API 키로 부르면 호출마다 요금이 나갑니다. 구독 로그인(codex, grok)이 먼저 쓰입니다."
        ]
      },
      {
        "no": 38,
        "id": "gdas-godot",
        "name": "Godot 엔진 스킬 (GDAS)",
        "cat": "게임 엔진",
        "tier": "pick",
        "type": "skill",
        "line": "Godot 4.7+ 게임 코드를 표준대로 짜게 하는 마스터 스킬",
        "what": "Game-Dev-Agentic-Skills 의 Godot 마스터 스킬 하나만 설치합니다. Godot 4.7 이상의 구조, 장르별 설계, 검증된 GDScript 패턴으로 Claude가 엉뚱한 API를 지어내지 않게 합니다. 저장소에 스킬이 180개가 넘어 한꺼번에 깔면 Claude가 느려지므로 마스터 하나만 넣습니다.",
        "use": "Godot 프로젝트에서 평소처럼 기능을 요청하면 이 스킬이 기준을 잡습니다.",
        "repo": "https://github.com/thedivergentai/Game-Dev-Agentic-Skills",
        "profiles": [],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "thedivergentai/Game-Dev-Agentic-Skills/skills/godot-master"
          }
        ],
        "after": [
          "엔진 마스터는 하나만 쓰세요 (Godot 이면 Bevy 마스터는 빼기). 절대 --all 로 전체를 설치하지 마세요.",
          "라이선스 LGPL-3.0."
        ]
      },
      {
        "no": 39,
        "id": "gdas-bevy",
        "name": "Bevy 엔진 스킬 (GDAS)",
        "cat": "게임 엔진",
        "tier": "pick",
        "type": "skill",
        "line": "Bevy 0.20+ (Rust) 게임 코드를 ECS 표준대로 짜게 하는 마스터 스킬",
        "what": "Game-Dev-Agentic-Skills 의 Bevy 마스터 스킬 하나만 설치합니다. Bevy 0.20 이상의 ECS 소유권 규칙과 검증된 Rust 패턴으로 Claude가 버전이 안 맞는 코드를 쓰지 않게 합니다. 스킬이 180개가 넘는 저장소라 마스터 하나만 넣습니다.",
        "use": "Bevy 프로젝트에서 평소처럼 기능을 요청하면 이 스킬이 기준을 잡습니다.",
        "repo": "https://github.com/thedivergentai/Game-Dev-Agentic-Skills",
        "profiles": [],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "thedivergentai/Game-Dev-Agentic-Skills/skills/bevy-master"
          }
        ],
        "after": [
          "엔진 마스터는 하나만 쓰세요 (Bevy 면 Godot 마스터는 빼기). 절대 --all 로 전체를 설치하지 마세요.",
          "라이선스 LGPL-3.0."
        ]
      },
      {
        "no": 40,
        "id": "pixelcore",
        "name": "Pixelcore",
        "cat": "게임 아트",
        "tier": "pick",
        "type": "skill",
        "line": "이미지 생성 모델 없이 코드만으로 픽셀아트 게임·루프 영상 만들기",
        "what": "말 한 줄, 사진, 스케치 같은 것을 주면 조명과 깊이가 있는 픽셀아트를 코드로 그려 줍니다. 게임, 6초 반복 영상, 포스터, UI 화면, 움직이는 캐릭터까지 됩니다. 외부 패키지 없는 WebGL2 엔진(모듈 140여 개)이 함께 들어 있고, 결과는 WebGL2 되는 브라우저면 바로 볼 수 있습니다. 이미지 생성 모델이나 API 키가 필요 없습니다.",
        "use": "“해 질 녘 시계탑 내부를 6초 반복 픽셀아트로 만들어 줘” 처럼 요청하세요.",
        "repo": "https://github.com/xikhar/pixelcore",
        "profiles": [
          "creative",
          "game"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "xikhar/pixelcore"
          }
        ],
        "after": [
          "스크립트(캡처·녹화·검사)는 Node.js 22 이상과 Chrome(또는 Chromium)을 씁니다. MP4·GIF 로 뽑으려면 ffmpeg 도 있으면 좋습니다.",
          "설치 확인: 스킬 폴더의 scripts/selftest.mjs 를 node 로 실행. 업그레이드는 같은 방법으로 다시 설치하면 됩니다."
        ]
      },
      {
        "no": 41,
        "id": "find-skills",
        "name": "Find Skills",
        "cat": "스킬 찾기",
        "tier": "pick",
        "type": "skill",
        "line": "필요한 스킬을 찾아 설치까지 도와주는 스킬",
        "what": "“이런 일 해 주는 스킬 있어?” 하고 물으면 공개 스킬 모음(skills.sh)에서 맞는 스킬을 찾아 보여 주고, 고르면 설치해 줍니다. Vercel 이 만든 skills 명령(npx skills)을 씁니다. 찾은 스킬은 남이 만든 것이니 설치 전에 내용을 확인하세요.",
        "use": "“PR 리뷰 도와주는 스킬 찾아줘” 처럼 요청하세요.",
        "repo": "https://github.com/vercel-labs/skills",
        "profiles": [],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "vercel-labs/skills --skill find-skills"
          }
        ]
      },
      {
        "no": 42,
        "id": "headroom",
        "name": "Headroom",
        "cat": "토큰 절약",
        "tier": "pick",
        "type": "setting",
        "line": "AI가 읽는 내용을 압축해 입력 토큰 절약",
        "what": "도구 결과, 로그, 파일처럼 AI가 읽는 내용을 보내기 전에 내 컴퓨터에서 압축해 입력 토큰(비용)을 줄입니다. 반복이 많은 JSON·로그에서 효과가 크고 일반 글에서는 작습니다. 내 컴퓨터에 작은 중계 서버를 띄워 그 서버를 거치게 하는 방식이라 초보자에게는 필요하지 않습니다. 압축 통계를 보내는 익명 전송이 기본으로 켜져 있습니다(프롬프트·코드는 보내지 않음).",
        "use": "claude 대신 headroom wrap claude 로 시작하세요 (Codex 는 headroom wrap codex). 절약량은 headroom perf 로 봅니다.",
        "repo": "https://github.com/headroomlabs-ai/headroom",
        "profiles": [],
        "modes": [
          "saver"
        ],
        "needs": [
          "uv"
        ],
        "flags": [
          "server",
          "manual"
        ],
        "agents": [
          "claude",
          "codex",
          "grok"
        ],
        "steps": [
          {
            "op": "run",
            "label": "Headroom 설치 (Python 3.13 으로 따로 설치)",
            "sh": "uv tool install --python 3.13 \"headroom-ai[all]\"",
            "ps": "uv tool install --python 3.13 \"headroom-ai[all]\""
          }
        ],
        "after": [
          "쓸 때마다: claude 대신 headroom wrap claude, Codex 는 headroom wrap codex 로 시작합니다. Grok Build 는 headroom wrap grok-build 를 켜 둔 채로 grok 을 씁니다.",
          "되돌리기: headroom unwrap claude (codex, grok-build 도 같은 식). 상태 확인: headroom doctor",
          "익명 통계 끄기: 환경 변수 HEADROOM_TELEMETRY=off"
        ]
      },
      {
        "no": 43,
        "id": "task-observer",
        "name": "Task Observer",
        "cat": "스킬 관리",
        "tier": "pick",
        "type": "skill",
        "line": "일하는 모습을 보고 스킬을 새로 만들거나 고치자고 제안",
        "what": "작업하는 동안 옆에서 지켜보다가, 내가 AI 결과를 고친 부분이나 반복하는 일을 기록해 두고 “이 스킬을 이렇게 고치자”, “이 일은 새 스킬로 만들자” 하고 제안합니다. 바꾸는 건 내가 승인한 것만입니다. 스킬을 여러 개 쓰고 계속 늘려 갈 사람에게 맞습니다. 매 세션 약 1만 토큰을 씁니다.",
        "use": "설치 뒤 CLAUDE.md 에 활성화 문단을 넣어야 매번 켜집니다. 세션 끝에 “기록한 관찰 있어?” 하고 물어보세요.",
        "repo": "https://github.com/rebelytics/one-skill-to-rule-them-all",
        "profiles": [],
        "needs": [
          "node"
        ],
        "flags": [
          "manual"
        ],
        "agents": [
          "claude"
        ],
        "steps": [
          {
            "op": "skills",
            "args": "rebelytics/one-skill-to-rule-them-all --skill task-observer"
          }
        ],
        "after": [
          "설치만으로는 잘 켜지지 않습니다. 스킬 폴더의 references/environments.md 에 있는 활성화 문단을 CLAUDE.md 에 붙이고, 원하면 같은 파일의 세션 시작 훅도 넣으세요.",
          "확인: 새 세션에서 평소 일을 한 뒤 skill-observations/observation-log/ 폴더가 생기는지 봅니다."
        ]
      },
      {
        "no": 44,
        "id": "marketing-skills",
        "name": "Marketing Skills",
        "cat": "마케팅/글쓰기",
        "tier": "pick",
        "line": "카피·전환율·손님 조사까지 돕는 마케팅 스킬 53개",
        "what": "홈페이지 문구, 소개 글, SNS 글, 이메일, 가격, 출시 계획을 돕는 스킬 53개 묶음입니다. 글을 고칠 때 AI가 쓴 티가 나는 표현을 걷어 내고, 손님 인터뷰와 설문을 준비하고 정리하는 방법도 들어 있습니다. AI 티를 거르는 기준은 영어 글로 만들어져 한국어에서는 덜 맞을 수 있습니다.",
        "use": "“이 소개 글에서 AI 티 나는 부분을 고쳐줘”, “손님 인터뷰 질문을 만들어줘” 처럼 요청하세요.",
        "repo": "https://github.com/coreyhaines31/marketingskills",
        "profiles": [
          "marketing",
          "biz"
        ],
        "needs": [],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "marketing-skills",
            "src": "coreyhaines31/marketingskills",
            "id": "marketing-skills@marketingskills"
          }
        ],
        "after": [
          "먼저 “내 제품 소개를 정리해줘” 라고 하면 제품 설명 파일(.agents/product-marketing.md)을 만들고, 다른 스킬이 그 파일을 읽습니다."
        ],
        "type": "plugin"
      },
      {
        "no": 45,
        "id": "context7",
        "name": "Context7",
        "cat": "개발 문서",
        "tier": "pick",
        "line": "라이브러리의 최신 공식 문서를 찾아 주는 MCP",
        "what": "AI가 예전에 배운 사용법 대신, 지금 쓰는 라이브러리의 최신 문서와 예제를 찾아 읽고 코드를 짜게 합니다. 없어진 기능을 쓰는 실수를 줄여 줍니다. 찾는 말은 Context7 서버로 보내지니 비밀 내용은 넣지 마세요.",
        "use": "“Next.js 최신 문서를 context7 로 확인하고 짜줘” 처럼 요청하세요.",
        "repo": "https://github.com/upstash/context7",
        "profiles": [
          "dev"
        ],
        "needs": [],
        "flags": [
          "remote"
        ],
        "steps": [
          {
            "op": "mcphttp",
            "name": "context7",
            "url": "https://mcp.context7.com/mcp"
          }
        ],
        "after": [
          "가입 없이 쓸 수 있습니다. 자주 써서 한도에 걸리면 context7.com 에서 무료 키를 받아 연결하세요."
        ],
        "connector": "https://mcp.context7.com/mcp",
        "type": "mcp"
      },
      {
        "no": 46,
        "id": "document-skills",
        "name": "문서 스킬 (Anthropic)",
        "cat": "문서 작업",
        "tier": "pick",
        "line": "워드·엑셀·파워포인트·PDF를 만들고 고치는 공식 스킬",
        "what": "워드, 엑셀, 파워포인트, PDF 파일을 읽고, 새로 만들고, 고치는 Anthropic 공식 스킬 4개입니다. 보고서, 표, 발표 자료를 파일로 주고받는 일에 좋습니다.",
        "use": "“이 내용을 발표 자료(pptx)로 만들어줘”, “이 엑셀에 합계를 넣어줘” 처럼 요청하세요.",
        "repo": "https://github.com/anthropics/skills",
        "profiles": [
          "plan",
          "biz"
        ],
        "needs": [
          "node",
          "python"
        ],
        "flags": [],
        "steps": [
          {
            "op": "skills",
            "args": "anthropics/skills --skill docx xlsx pptx pdf"
          }
        ],
        "after": [
          "작업에 따라 LibreOffice 나 파이썬 패키지가 더 필요할 수 있습니다. 없으면 AI가 설치를 물어봅니다."
        ],
        "type": "skill"
      },
      {
        "no": 47,
        "id": "ffmpeg-skill",
        "name": "ffmpeg-skill",
        "cat": "영상 편집",
        "tier": "pick",
        "line": "찍어 둔 영상을 말로 자르고 자막을 넣는 편집 스킬",
        "what": "이미 찍어 둔 영상을 말로 편집합니다. 말 없는 부분 자르기, 세로 화면으로 바꾸기, 자막 넣기, 소리 크기 맞추기를 하고 결과 파일까지 확인합니다. 영상은 내 컴퓨터 안에서만 처리합니다. 새 영상을 코드로 그리는 HyperFrames 와는 하는 일이 다릅니다.",
        "use": "“말 없는 부분을 자르고 세로 영상으로 바꿔줘” 처럼 요청하세요.",
        "repo": "https://github.com/kajisho5/ffmpeg-skill",
        "profiles": [
          "creative",
          "marketing"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "plugin",
            "name": "ffmpeg-skill",
            "src": "kajisho5/ffmpeg-skill",
            "id": "ffmpeg-skill@ffmpeg-skill"
          }
        ],
        "after": [
          "FFmpeg 가 없으면 터미널에서 npx ffmpeg-skill setup 을 한 번 실행하세요.",
          "자막을 자동으로 받아쓰려면 npx ffmpeg-skill setup speech 로 음성 인식 모델(약 250MB)을 한 번 받으세요."
        ],
        "type": "plugin"
      },
      {
        "no": 48,
        "id": "watch-video",
        "name": "Watch (영상 보기)",
        "cat": "영상 이해",
        "tier": "pick",
        "line": "유튜브·Loom·영상 파일을 AI가 보고 시간까지 짚어 답함",
        "what": "유튜브 주소, Loom 링크, 내 영상 파일을 AI에게 보여 주고 질문할 수 있게 합니다. 자막과 화면을 읽어 몇 분 몇 초에 무엇이 나오는지 짚어 답합니다. 계정이나 로그인이 필요 없고 자막은 내 컴퓨터에서 받습니다.",
        "use": "Claude Code 에서 “/watch <유튜브 주소> 핵심 단계 세 가지만 알려줘” 처럼 씁니다. Codex 에서는 영상 링크를 붙이고 물어보세요.",
        "repo": "https://github.com/clipy-recorder/claude-watch-video",
        "profiles": [
          "research",
          "creative"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "agents": [
          "claude",
          "codex"
        ],
        "steps": [
          {
            "op": "plugin",
            "name": "watch",
            "src": "clipy-recorder/clipy",
            "id": "watch@clipy",
            "agents": [
              "claude"
            ]
          },
          {
            "op": "run",
            "label": "Clipy 영상 보기 스킬 설치 (Codex)",
            "sh": "npx -y @clipy/cli@latest agents install codex",
            "ps": "npx -y '@clipy/cli@latest' agents install codex",
            "agents": [
              "codex"
            ]
          }
        ],
        "after": [
          "Claude Code 는 다시 시작한 뒤 /watch 를 쓰세요.",
          "내 영상 파일(MP4)의 말을 받아쓰려면 npx @clipy/cli models download english-fast 로 음성 인식 모델을 한 번 받으세요."
        ],
        "type": "plugin"
      },
      {
        "no": 49,
        "id": "sculta",
        "name": "Sculta",
        "cat": "3D 모델링",
        "tier": "pick",
        "line": "블렌더 없이 말로 3D 모델을 만드는 엔진과 MCP",
        "what": "AI가 코드로 3D 부품과 모델을 만들고 GLB·STL·그림 파일로 내보내는 작은 3D 모델링 엔진입니다. 블렌더를 깔 필요가 없어 가볍습니다. 이미 블렌더를 쓰면 Blender MCP 가, 블렌더 없이 모델만 만들면 Sculta 가 맞습니다.",
        "use": "“지름 40mm 플랜지를 만들어 STL로 저장해줘” 처럼 요청하세요.",
        "repo": "https://github.com/wrong-nebula/sculta",
        "profiles": [
          "creative"
        ],
        "needs": [
          "node"
        ],
        "flags": [],
        "steps": [
          {
            "op": "mcp",
            "name": "sculta",
            "cmd": [
              "npx",
              "-y",
              "-p",
              "sculta-3d",
              "sculta-mcp"
            ]
          }
        ],
        "after": [
          "처음 실행 때 npx 가 sculta-3d 패키지를 받습니다(수 MB)."
        ],
        "type": "mcp"
      }
    ],
    "RULES": {
      "moreMax": 5,
      "signals": [
        {
          "why": "소스 코드가 있음",
          "profiles": [
            "dev"
          ],
          "items": [],
          "more": [
            "ponytail"
          ],
          "if": {
            "any": [
              {
                "deps": "."
              },
              {
                "python": true
              },
              {
                "exts": [
                  ".js",
                  ".ts",
                  ".tsx",
                  ".jsx",
                  ".py",
                  ".go",
                  ".rs",
                  ".java",
                  ".kt",
                  ".swift",
                  ".rb",
                  ".php",
                  ".cs"
                ],
                "min": 5
              }
            ]
          }
        },
        {
          "why": "웹 화면 코드가 있음",
          "profiles": [
            "dev"
          ],
          "items": [
            "playwright-mcp",
            "unslop"
          ],
          "more": [
            "ui-ux-pro-max"
          ],
          "only": true,
          "if": {
            "any": [
              {
                "names": [
                  "vercel.json"
                ]
              },
              {
                "deps": "^(react|next|vue|nuxt|svelte|@sveltejs/kit|vite|astro|@angular/core|solid-js)$"
              },
              {
                "exts": [
                  ".html",
                  ".css",
                  ".tsx",
                  ".jsx",
                  ".vue",
                  ".svelte"
                ],
                "min": 3
              }
            ]
          }
        },
        {
          "why": "웹에 공개되는 서버 코드가 있음",
          "profiles": [
            "dev"
          ],
          "items": [
            "security-audit"
          ],
          "if": {
            "any": [
              {
                "names": [
                  "vercel.json"
                ]
              },
              {
                "names": [
                  "supabase/"
                ]
              },
              {
                "deps": "^(next|nuxt|express|fastify|koa|hono|@nestjs/core|@supabase/supabase-js)$"
              },
              {
                "pydeps": "^(django|flask|fastapi)\\b"
              }
            ]
          }
        },
        {
          "why": "TypeScript 프로젝트",
          "items": [],
          "more": [
            "mattpocock-skills"
          ],
          "only": true,
          "if": {
            "any": [
              {
                "names": [
                  "tsconfig.json"
                ]
              },
              {
                "deps": "^typescript$"
              }
            ]
          }
        },
        {
          "why": "외부 라이브러리를 씀",
          "items": [],
          "more": [
            "context7"
          ],
          "if": {
            "any": [
              {
                "deps": "."
              },
              {
                "python": true
              }
            ]
          }
        },
        {
          "why": "Playwright를 이미 씀",
          "items": [
            "playwright-mcp"
          ],
          "if": {
            "deps": "playwright"
          }
        },
        {
          "why": "Supabase를 씀",
          "items": [
            "supabase-mcp"
          ],
          "if": {
            "any": [
              {
                "deps": "supabase"
              },
              {
                "names": [
                  "supabase/"
                ]
              }
            ]
          }
        },
        {
          "why": "Remotion 영상 프로젝트",
          "profiles": [
            "creative"
          ],
          "items": [
            "remotion"
          ],
          "if": {
            "deps": "remotion"
          }
        },
        {
          "why": "블렌더 파일(.blend)이 있음",
          "profiles": [
            "creative"
          ],
          "items": [
            "blender-mcp"
          ],
          "if": {
            "exts": [
              ".blend"
            ],
            "min": 1
          }
        },
        {
          "why": "영상 파일이 있음",
          "profiles": [
            "creative"
          ],
          "items": [
            "hyperframes"
          ],
          "more": [
            "ffmpeg-skill"
          ],
          "if": {
            "exts": [
              ".mp4",
              ".mov",
              ".webm",
              ".mkv"
            ],
            "min": 1
          }
        },
        {
          "why": "오디오 파일이 여러 개 있음",
          "profiles": [
            "creative"
          ],
          "items": [
            "earshot"
          ],
          "if": {
            "exts": [
              ".wav",
              ".mp3",
              ".ogg"
            ],
            "min": 3
          }
        },
        {
          "why": "Godot 프로젝트",
          "profiles": [
            "game"
          ],
          "items": [
            "gdas-godot"
          ],
          "if": {
            "names": [
              "project.godot"
            ]
          }
        },
        {
          "why": "파일이 많음",
          "items": [],
          "more": [
            "graphify",
            "claude-mem"
          ],
          "if": {
            "minFiles": 300
          }
        },
        {
          "why": "워드·엑셀·파워포인트 파일이 있음",
          "items": [
            "document-skills"
          ],
          "if": {
            "exts": [
              ".docx",
              ".xlsx",
              ".pptx"
            ],
            "min": 1
          }
        },
        {
          "why": "문서 위주 폴더",
          "items": [],
          "more": [
            "egm",
            "graphify"
          ],
          "if": {
            "docsHeavy": true
          }
        }
      ],
      "keywords": [
        {
          "pattern": "설계|기획|명세|스펙|spec|design doc|prd",
          "profile": "plan",
          "items": [
            "egm"
          ]
        },
        {
          "pattern": "엑셀|워드 ?(문서|파일)|파워포인트|발표 ?자료|슬라이드(?!쇼)|스프레드시트|excel|powerpoint|pptx|docx|xlsx|spreadsheet|slide deck",
          "profile": "plan",
          "items": [
            "document-skills"
          ]
        },
        {
          "pattern": "리서치|조사|트렌드|research|trend|뉴스",
          "profile": "research",
          "items": [
            "last30days"
          ]
        },
        {
          "pattern": "영상|비디오|video|애니메이션|animation|모션",
          "profile": "creative",
          "items": [
            "hyperframes"
          ]
        },
        {
          "pattern": "영상 ?편집|컷 ?편집|자막|쇼츠|숏폼|shorts|subtitle|video edit",
          "profile": "creative",
          "items": [
            "ffmpeg-skill"
          ]
        },
        {
          "pattern": "3d|블렌더|blender",
          "profile": "creative",
          "items": [
            "blender-mcp"
          ]
        },
        {
          "pattern": "효과음|sound",
          "profile": "creative",
          "items": [
            "earshot"
          ]
        },
        {
          "pattern": "마케팅|marketing|sns",
          "profile": "marketing",
          "items": []
        },
        {
          "pattern": "카피라이팅|홍보 ?글|홍보 ?문구|소개 ?글|광고 ?문구|뉴스레터|copywriting|newsletter",
          "profile": "marketing",
          "items": [
            "marketing-skills"
          ]
        },
        {
          "pattern": "seo|검색 최적화|블로그|blog|랜딩",
          "profile": "marketing",
          "items": [
            "claude-seo"
          ]
        },
        {
          "pattern": "인스타|instagram|릴스|reels",
          "profile": "marketing",
          "items": [
            "instagram"
          ]
        },
        {
          "pattern": "창업|스타트업|startup|사업|비즈니스|business|아이디어 검증",
          "profile": "biz",
          "items": [
            "founder-skill"
          ]
        },
        {
          "pattern": "손님 ?인터뷰|고객 ?인터뷰|고객 ?조사|설문|customer interview|customer research",
          "profile": "biz",
          "items": [
            "marketing-skills"
          ]
        },
        {
          "pattern": "이력서|구직|채용|취업|resume|job",
          "profile": "biz",
          "items": [
            "career-ops"
          ]
        },
        {
          "pattern": "토큰|비용|cost|token|절약",
          "items": [
            "caveman"
          ],
          "mode": "saver"
        },
        {
          "pattern": "게임|game|godot|bevy|스프라이트|sprite|픽셀아트|pixel art",
          "profile": "game",
          "items": []
        },
        {
          "pattern": "픽셀아트|pixel art|도트",
          "profile": "game",
          "items": [
            "pixelcore"
          ]
        },
        {
          "pattern": "godot",
          "profile": "game",
          "items": [
            "gdas-godot"
          ]
        },
        {
          "pattern": "bevy",
          "profile": "game",
          "items": [
            "gdas-bevy"
          ]
        },
        {
          "pattern": "리버스|reverse|바이너리|binary|분석해서 재현|clone",
          "profile": "reverse",
          "items": []
        },
        {
          "pattern": "웹|앱|개발|코딩|프론트|백엔드|페이지|사이트|api|web|app|site|frontend|backend",
          "profile": "dev",
          "items": []
        },
        {
          "pattern": "웹 ?화면|프론트|홈페이지|웹 ?페이지|사이트|랜딩|frontend|website|landing",
          "profile": "dev",
          "items": [
            "playwright-mcp",
            "unslop"
          ]
        },
        {
          "pattern": "백엔드|웹 ?서버|api ?서버|backend",
          "profile": "dev",
          "items": [
            "security-audit"
          ]
        }
      ],
      "overlaps": [
        {
          "items": [
            "ecc",
            "superpowers"
          ],
          "note": "ECC는 Superpowers와 역할이 겹칩니다. 둘 중 하나만 쓰는 편이 깔끔합니다."
        },
        {
          "items": [
            "ecc",
            "claude-mem"
          ],
          "note": "ECC는 Claude-Mem과 메모리 기능이 겹칩니다."
        },
        {
          "items": [
            "gdas-godot",
            "gdas-bevy"
          ],
          "note": "Godot 용과 Bevy 용 엔진 스킬입니다. 쓰는 엔진 하나만 고르세요."
        },
        {
          "items": [
            "omniroute",
            "freellmapi"
          ],
          "note": "OmniRoute와 Free LLM API는 둘 다 AI 게이트웨이입니다. 하나만 고르세요."
        }
      ],
      "riskyFlags": [
        "hooks",
        "paid",
        "terms",
        "server",
        "remote"
      ]
    },
    "TYPES": {
      "role": {
        "name": "에이전트 모음",
        "desc": "직군별로 역할을 정해 둔 AI 에이전트 묶음."
      },
      "skill": {
        "name": "스킬",
        "desc": "AI가 특정 일을 잘하게 만드는 설명서. 상황에 맞으면 AI가 알아서 꺼내 씁니다."
      },
      "plugin": {
        "name": "플러그인",
        "desc": "스킬·명령·훅을 묶은 꾸러미. 에이전트에 통째로 설치됩니다."
      },
      "mcp": {
        "name": "MCP",
        "desc": "AI가 브라우저·블렌더·DB 같은 다른 프로그램을 직접 다루게 이어 주는 연결."
      },
      "connector": {
        "name": "커넥터",
        "desc": "서비스 계정을 AI에 연결하는 것."
      },
      "model": {
        "name": "모델",
        "desc": "AI 모델 자체."
      },
      "hook": {
        "name": "훅",
        "desc": "작업 중 자동으로 실행되는 스크립트."
      },
      "setting": {
        "name": "설정·앱",
        "desc": "AI 주소를 묶는 게이트웨이, 템플릿, 데스크톱 앱처럼 따로 켜 두는 것."
      }
    },
    "ENGINES": [
      {
        "id": "claude",
        "label": "Claude",
        "product": "Claude Code",
        "company": "Anthropic",
        "attach": "claude plugin install plugin-picker --marketplace LeoJung617/agent_toolkit",
        "call": "프로젝트 폴더에서 Claude Code를 열고 `/plugin-picker:setup` 또는 “이 프로젝트에 맞게 세팅해줘”",
        "installNote": "터미널, Desktop 앱의 Code 탭, VS Code가 같은 설정을 씁니다"
      },
      {
        "id": "codex",
        "label": "OpenAI",
        "product": "Codex CLI",
        "company": "OpenAI",
        "attach": "codex plugin marketplace add LeoJung617/agent_toolkit; codex plugin add plugin-picker@agent-toolkit",
        "call": "프로젝트 폴더에서 Codex를 새로 열고 “이 프로젝트에 맞게 세팅해줘”",
        "installNote": "Claude 플러그인을 Codex 플러그인으로 그대로 설치합니다. 플러그인·MCP는 내 모든 프로젝트에 적용"
      },
      {
        "id": "antigravity",
        "label": "Google Antigravity",
        "product": "Antigravity CLI",
        "company": "Google",
        "former": "Gemini CLI",
        "attach": "agy plugin install https://github.com/LeoJung617/agent_toolkit",
        "call": "프로젝트 폴더에서 Antigravity CLI(agy)를 새로 열고 “이 프로젝트에 맞게 세팅해줘”",
        "installNote": "다른 AI용 플러그인도 바꿔서 설치합니다 (훅 일부는 빠질 수 있음). 플러그인·MCP는 내 모든 프로젝트에 적용"
      },
      {
        "id": "grok",
        "label": "xAI Grok",
        "product": "Grok Build",
        "company": "xAI",
        "former": "Cursor",
        "attach": "grok plugin marketplace add LeoJung617/agent_toolkit; grok plugin install plugin-picker --trust",
        "call": "프로젝트 폴더에서 Grok Build를 새로 열고 `/plugin-picker:setup` 또는 “이 프로젝트에 맞게 세팅해줘”",
        "installNote": "Claude 플러그인 형식을 그대로 읽습니다. Claude Code 설정도 함께 읽습니다"
      }
    ],
    "HEALTH": {
      "checks": [
        {
          "id": "alive",
          "label": "운영 중",
          "rule": "개발 종료(archived) 표시가 없다"
        },
        {
          "id": "recent",
          "label": "최근 커밋",
          "rule": "90일 안에 커밋이 있다",
          "days": 90
        },
        {
          "id": "stars",
          "label": "사용자 수",
          "rule": "GitHub 별이 500개 이상이다",
          "min": 500
        },
        {
          "id": "issues",
          "label": "이슈 대응",
          "rule": "90일간 새 이슈의 절반 이상이 닫히거나 답글을 받았다",
          "days": 90,
          "ratio": 0.5
        },
        {
          "id": "license",
          "label": "라이선스",
          "rule": "라이선스가 있다"
        }
      ]
    },
    "OFFICIAL": "anthropics/claude-plugins-official",
    "source": "클로드 코드 플러그인 34개 설치 가이드 (2026-11-28)",
    "STANDARD": {
      "standard": "agent_toolkit.rules",
      "version": 1,
      "tiers": {
        "core": "기본 세팅",
        "pick": "골라 쓰는 항목"
      }
    }
  };
  CATALOG.VERSION = 'cbbbc5d5656a';
  CATALOG.RELEASE = {"version":"3.14.0","date":"2026-12-27"};
  if (typeof module === 'object' && module.exports) module.exports = CATALOG;
  else root.CATALOG = CATALOG;
})(typeof globalThis !== 'undefined' ? globalThis : this);
