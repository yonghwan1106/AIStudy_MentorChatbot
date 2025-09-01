import axios from 'axios';
import { UpstageResponse } from '@/types';

const UPSTAGE_API_URL = process.env.UPSTAGE_API_URL || 'https://api.upstage.ai/v1/solar';
const UPSTAGE_API_KEY = process.env.UPSTAGE_API_KEY;

if (!UPSTAGE_API_KEY) {
  console.warn('UPSTAGE_API_KEY is not configured');
}

const upstageClient = axios.create({
  baseURL: UPSTAGE_API_URL,
  headers: {
    'Authorization': `Bearer ${UPSTAGE_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

export interface UpstageMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function generateLearningPlan(
  goal: string,
  availableHours: number,
  preferredTech: string[],
  level: 'beginner' | 'intermediate' | 'advanced',
  duration: number
): Promise<string> {
  const systemPrompt = `당신은 개인 맞춤형 학습 계획을 생성하는 AI 멘토입니다. 
사용자의 목표, 가용 시간, 선호 기술, 수준을 바탕으로 주간 단위의 구체적인 학습 로드맵을 제작해주세요.

응답 형식:
# 개인 맞춤 학습 플랜

## 개요
- 목표: [목표]
- 총 기간: [기간]주
- 주당 학습 시간: [시간]시간
- 레벨: [수준]

## 주차별 계획

### 1주차: [제목]
**목표**: [이 주차의 학습 목표]
**소요 시간**: [예상 시간]시간

#### 학습 과제:
1. **[과제명]** (추정 시간: [시간]분)
   - 설명: [과제 설명]
   - 리소스: [추천 자료/링크]

2. **[과제명]** (추정 시간: [시간]분)
   - 설명: [과제 설명]
   - 리소스: [추천 자료/링크]

[각 주차별로 반복]

## 성공 팁
- [학습 효과를 높이는 팁들]`;

  const userPrompt = `사용자 정보:
- 목표: ${goal}
- 주당 사용 가능 시간: ${availableHours}시간
- 선호 기술/분야: ${preferredTech.join(', ')}
- 현재 수준: ${level}
- 희망 학습 기간: ${duration}주

위 정보를 바탕으로 체계적이고 실무 중심의 학습 계획을 세워주세요. 각 주차마다 구체적인 학습 과제와 추천 자료를 포함해주세요.`;

  try {
    const response = await upstageClient.post<UpstageResponse>('/chat/completions', {
      model: 'solar-1-mini-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 2000,
      temperature: 0.7
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Upstage API Error:', error);
    throw new Error('학습 계획 생성에 실패했습니다.');
  }
}

export async function getChatResponse(message: string, context?: string): Promise<string> {
  const systemPrompt = `당신은 IT 학습을 도와주는 친근한 AI 멘토입니다. 
사용자의 질문에 대해 명확하고 도움이 되는 답변을 제공해주세요. 
복잡한 개념은 쉽게 설명하고, 실무에 도움이 되는 조언을 포함해주세요.
답변은 한국어로 해주세요.`;

  const messages: UpstageMessage[] = [
    { role: 'system', content: systemPrompt }
  ];

  if (context) {
    messages.push({ role: 'system', content: `참고 컨텍스트: ${context}` });
  }

  messages.push({ role: 'user', content: message });

  try {
    const response = await upstageClient.post<UpstageResponse>('/chat/completions', {
      model: 'solar-1-mini-chat',
      messages,
      max_tokens: 1000,
      temperature: 0.7
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Upstage API Error:', error);
    throw new Error('답변 생성에 실패했습니다.');
  }
}