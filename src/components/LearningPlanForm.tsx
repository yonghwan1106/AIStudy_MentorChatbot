'use client';

import { useState } from 'react';
import { LearningPlanForm as FormData } from '@/types';
import { generateLearningPlan } from '@/lib/upstage';
import { useAppStore } from '@/store/useAppStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Textarea } from './ui/Textarea';
import { MultiSelect } from './ui/MultiSelect';
import toast from 'react-hot-toast';

const TECH_OPTIONS = [
  'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular',
  'Node.js', 'Python', 'Django', 'FastAPI', 'Java',
  'Spring Boot', 'C#', '.NET', 'PHP', 'Laravel',
  'Go', 'Rust', 'Swift', 'Kotlin', 'Flutter',
  'React Native', 'Docker', 'Kubernetes', 'AWS',
  'Azure', 'GCP', 'MongoDB', 'PostgreSQL', 'MySQL',
  'Redis', 'GraphQL', 'REST API', 'Microservices',
  'DevOps', 'CI/CD', 'Machine Learning', 'Data Science',
  'AI', 'Blockchain', 'Web3', 'Cybersecurity'
];

interface LearningPlanFormProps {
  onPlanGenerated: (plan: string) => void;
}

export function LearningPlanForm({ onPlanGenerated }: LearningPlanFormProps) {
  const { isGeneratingPlan, setIsGeneratingPlan } = useAppStore();
  const [formData, setFormData] = useState<FormData>({
    goal: '',
    availableHours: 10,
    preferredTech: [],
    level: 'beginner',
    duration: 4
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.goal.trim()) {
      toast.error('학습 목표를 입력해주세요.');
      return;
    }
    
    if (formData.preferredTech.length === 0) {
      toast.error('선호하는 기술을 최소 1개 선택해주세요.');
      return;
    }

    setIsGeneratingPlan(true);
    
    try {
      const plan = await generateLearningPlan(
        formData.goal,
        formData.availableHours,
        formData.preferredTech,
        formData.level,
        formData.duration
      );
      
      onPlanGenerated(plan);
      toast.success('학습 계획이 생성되었습니다!');
    } catch (error) {
      toast.error('학습 계획 생성에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        개인 맞춤 학습 플랜 생성
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            학습 목표 *
          </label>
          <Textarea
            value={formData.goal}
            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
            placeholder="예: 프론트엔드 개발자로 전직하고 싶습니다. React와 TypeScript를 활용한 웹 애플리케이션 개발 능력을 기르고 싶습니다."
            rows={3}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              주당 사용 가능 시간 *
            </label>
            <Input
              type="number"
              min="1"
              max="40"
              value={formData.availableHours}
              onChange={(e) => setFormData({ 
                ...formData, 
                availableHours: parseInt(e.target.value) || 1 
              })}
              required
            />
            <p className="text-xs text-gray-500 mt-1">1-40시간 사이로 설정해주세요</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              학습 기간 *
            </label>
            <Select
              value={formData.duration.toString()}
              onChange={(value) => setFormData({ 
                ...formData, 
                duration: parseInt(value) 
              })}
            >
              <option value="2">2주</option>
              <option value="4">4주</option>
              <option value="8">8주</option>
              <option value="12">12주</option>
              <option value="16">16주</option>
              <option value="24">24주</option>
            </Select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            현재 수준 *
          </label>
          <Select
            value={formData.level}
            onChange={(value) => setFormData({ 
              ...formData, 
              level: value as 'beginner' | 'intermediate' | 'advanced' 
            })}
          >
            <option value="beginner">초급자 - 해당 분야가 처음이거나 기초 지식이 부족</option>
            <option value="intermediate">중급자 - 기본 지식은 있지만 실무 경험이 부족</option>
            <option value="advanced">고급자 - 실무 경험이 있고 심화 학습을 원함</option>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            관심 있는 기술/분야 * (복수 선택 가능)
          </label>
          <MultiSelect
            options={TECH_OPTIONS}
            selected={formData.preferredTech}
            onChange={(selected) => setFormData({ 
              ...formData, 
              preferredTech: selected 
            })}
            placeholder="기술을 선택해주세요..."
          />
        </div>

        <Button
          type="submit"
          disabled={isGeneratingPlan}
          className="w-full"
          size="lg"
        >
          {isGeneratingPlan ? '학습 계획 생성 중...' : '맞춤 학습 계획 생성하기'}
        </Button>
      </form>
    </div>
  );
}