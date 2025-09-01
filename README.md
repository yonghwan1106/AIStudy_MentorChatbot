# AI Study Mentor Chatbot

Upstage LLM을 활용한 개인 맞춤형 학습 플랜 생성 및 실시간 질문답변 서비스

## 🎯 주요 기능

### P0 (핵심 기능)
- **🎓 개인 맞춤 학습 플랜 생성**: 목표·가용 시간·선호 기술 입력 → Upstage LLM이 주간 로드맵 출력
- **💬 실시간 질문/답변 채팅**: 간단한 채팅 UI, Upstage API 호출로 답변 표시

### P1 (Premium 기능)
- **🔔 데일리 학습 리마인더**: 브라우저 알림으로 학습 시간 알림
- **📊 학습 진행률 대시보드**: 완료한 학습 과제·시간을 차트로 시각화

## 🚀 기술 스택

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **상태관리**: Zustand
- **Charts**: Recharts
- **AI**: Upstage LLM API
- **알림**: Browser Notification API

## 📦 설치 및 실행

1. **의존성 설치**
```bash
npm install
```

2. **환경변수 설정**
```bash
cp .env.example .env
```

`.env` 파일에 Upstage API 키를 설정하세요:
```
UPSTAGE_API_KEY=your_upstage_api_key_here
UPSTAGE_API_URL=https://api.upstage.ai/v1/solar
```

3. **개발 서버 실행**
```bash
npm run dev
```

4. **브라우저에서 확인**
[http://localhost:3000](http://localhost:3000)

## 📱 사용 방법

### 1. 학습 플랜 생성
1. 홈페이지에서 "학습 플랜" 탭 선택
2. 학습 목표, 주당 가용 시간, 선호 기술, 현재 수준, 학습 기간 입력
3. "맞춤 학습 계획 생성하기" 버튼 클릭
4. AI가 생성한 주차별 학습 로드맵 확인

### 2. AI 채팅 상담
1. "AI 채팅" 탭 또는 우측 채팅 패널 사용
2. 학습 관련 질문 입력
3. AI 멘토의 실시간 답변 확인

### 3. Premium 기능 (구독 필요)
1. "Premium 업그레이드" 버튼 클릭
2. 구독 후 "대시보드", "알림" 탭 활성화
3. 학습 진행률 시각화 및 리마인더 설정 가능

## 💰 비즈니스 모델

**Freemium**: 
- 무료: 플랜 생성 & Q&A
- Premium ($4.99/월): 알림·대시보드 잠금 해제

## 📊 성공 지표

- DAU/WAU
- 1주차 리텐션
- 학습 플랜 생성 완료율
- 첫 질문 → 답변 완료까지 소요 시간
- 구독 전환율

## 🗂 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── chat/         # 채팅 API
│   │   └── generate-plan/ # 학습 플랜 생성 API
│   ├── globals.css       # 전역 스타일
│   ├── layout.tsx        # 루트 레이아웃
│   └── page.tsx          # 홈페이지
├── components/            # React 컴포넌트
│   ├── ui/               # 기본 UI 컴포넌트
│   ├── ChatInterface.tsx
│   ├── LearningPlanForm.tsx
│   ├── LearningPlanDisplay.tsx
│   ├── Navigation.tsx
│   ├── ProgressDashboard.tsx
│   ├── ReminderSettings.tsx
│   └── SubscriptionModal.tsx
├── lib/                  # 유틸리티 라이브러리
│   ├── upstage.ts       # Upstage API 클라이언트
│   └── utils.ts         # 공통 유틸리티
├── store/               # 상태 관리
│   └── useAppStore.ts   # Zustand 스토어
└── types/               # TypeScript 타입 정의
    └── index.ts
```

## 🔧 개발

### 코드 품질 검사
```bash
npm run lint
npm run type-check
```

### 빌드
```bash
npm run build
```

## 🎯 사용자 스토리

> "나는 데이터 분석가로 전환하고 싶은 마케팅 직장인이다. 지하철에서 챗봇을 열어 주간 로드맵을 받고, 그날 밤 알림을 받아 플랜을 소화한다."

## 📄 라이선스

MIT License

## 🤝 기여

이슈 및 PR은 언제든 환영합니다!

---

Made with ❤️ using Upstage LLM