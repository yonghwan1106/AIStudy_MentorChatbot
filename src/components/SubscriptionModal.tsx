'use client';

import { useState } from 'react';
import { Button } from './ui/Button';
import { 
  X, 
  Crown, 
  Check, 
  Star, 
  BarChart3, 
  Bell, 
  Clock,
  Shield
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import toast from 'react-hot-toast';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubscriptionModal({ isOpen, onClose }: SubscriptionModalProps) {
  const { setIsPremium } = useAppStore();
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleUpgrade = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsPremium(true);
    toast.success('Premium으로 업그레이드되었습니다! 🎉');
    setIsProcessing(false);
    onClose();
  };

  const features = {
    free: [
      '개인 맞춤 학습 플랜 생성',
      '실시간 AI 질문/답변',
      '기본 학습 추적',
      '주간 로드맵 제공'
    ],
    premium: [
      '모든 무료 기능 포함',
      '학습 진행률 대시보드',
      '데일리 학습 리마인더',
      '상세 통계 및 분석',
      '우선 지원 서비스',
      '고급 AI 기능 (GPT-4 등)',
      '무제한 채팅',
      '학습 목표 자동 조정'
    ]
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 py-6">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />
        
        {/* Modal */}
        <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-full">
                <Crown className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Premium으로 업그레이드
                </h2>
                <p className="text-gray-600">
                  더 강력한 AI 학습 경험을 시작하세요
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Pricing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Free Plan */}
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">Free</h3>
                  <div className="text-3xl font-bold text-gray-900 mt-2">
                    $0<span className="text-base font-normal text-gray-600">/월</span>
                  </div>
                  <p className="text-gray-600 mt-2">기본 AI 학습 멘토 기능</p>
                </div>

                <ul className="space-y-3">
                  {features.free.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant="outline" 
                  className="w-full mt-6" 
                  disabled
                >
                  현재 플랜
                </Button>
              </div>

              {/* Premium Plan */}
              <div className="border-2 border-yellow-400 rounded-lg p-6 relative bg-gradient-to-br from-yellow-50 to-orange-50">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Most Popular
                  </span>
                </div>

                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 flex items-center justify-center">
                    <Crown className="h-5 w-5 text-yellow-600 mr-2" />
                    Premium
                  </h3>
                  <div className="text-3xl font-bold text-gray-900 mt-2">
                    $4.99<span className="text-base font-normal text-gray-600">/월</span>
                  </div>
                  <p className="text-gray-600 mt-2">완전한 AI 학습 경험</p>
                </div>

                <ul className="space-y-3">
                  {features.premium.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  onClick={handleUpgrade}
                  disabled={isProcessing}
                  className="w-full mt-6 bg-yellow-600 hover:bg-yellow-700 text-white"
                >
                  {isProcessing ? '처리 중...' : 'Premium 시작하기'}
                </Button>
              </div>
            </div>

            {/* Premium Features Highlight */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                Premium으로 얻는 핵심 혜택
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">상세 분석</h4>
                  <p className="text-sm text-gray-600">
                    학습 패턴과 진행률을 시각적으로 추적
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <Bell className="h-6 w-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">스마트 알림</h4>
                  <p className="text-sm text-gray-600">
                    개인화된 학습 리마인더와 동기부여
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">시간 최적화</h4>
                  <p className="text-sm text-gray-600">
                    AI가 당신의 학습 속도에 맞춰 계획 조정
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-orange-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">우선 지원</h4>
                  <p className="text-sm text-gray-600">
                    더 빠른 응답과 전용 고객 지원
                  </p>
                </div>
              </div>
            </div>

            {/* Money Back Guarantee */}
            <div className="text-center mt-6 p-4 bg-green-50 rounded-lg">
              <p className="text-green-800">
                <strong>30일 무료 체험 · 언제든 취소 가능</strong>
              </p>
              <p className="text-sm text-green-700 mt-1">
                만족하지 않으시면 전액 환불해드립니다
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}