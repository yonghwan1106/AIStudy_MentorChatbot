'use client';

import { useState } from 'react';
import { LearningPlanForm } from '@/components/LearningPlanForm';
import { ChatInterface } from '@/components/ChatInterface';
import { Navigation } from '@/components/Navigation';
import { LearningPlanDisplay } from '@/components/LearningPlanDisplay';
import { ProgressDashboard } from '@/components/ProgressDashboard';
import { ReminderSettings } from '@/components/ReminderSettings';
import { SubscriptionModal } from '@/components/SubscriptionModal';
import { useAppStore } from '@/store/useAppStore';

export default function HomePage() {
  const { currentPlan, isPremium } = useAppStore();
  const [activeTab, setActiveTab] = useState<'plan' | 'chat' | 'dashboard' | 'reminders'>('plan');
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  const handlePlanGenerated = (plan: string) => {
    setGeneratedPlan(plan);
    // Auto switch to chat after plan generation
    setTimeout(() => setActiveTab('chat'), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              AI Study Mentor
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upstage LLM을 활용한 개인 맞춤 학습 플랜 생성과 실시간 학습 상담 서비스
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Panel - Main Content */}
            <div className="order-2 lg:order-1">
              {activeTab === 'plan' && (
                <>
                  {!generatedPlan ? (
                    <LearningPlanForm onPlanGenerated={handlePlanGenerated} />
                  ) : (
                    <LearningPlanDisplay plan={generatedPlan} />
                  )}
                </>
              )}
              
              {activeTab === 'chat' && (
                <div className="lg:hidden">
                  <ChatInterface className="h-[600px]" />
                </div>
              )}
              
              {activeTab === 'dashboard' && (
                <div>
                  {isPremium ? (
                    <ProgressDashboard className="h-[700px]" />
                  ) : (
                    <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                      <div className="text-yellow-500 mb-4">
                        <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium 기능입니다</h3>
                      <p className="text-gray-600 mb-6">학습 진행률 대시보드를 사용하려면 Premium으로 업그레이드하세요.</p>
                      <button 
                        onClick={() => setShowSubscriptionModal(true)}
                        className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
                      >
                        Premium 업그레이드
                      </button>
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'reminders' && (
                <div>
                  {isPremium ? (
                    <ReminderSettings />
                  ) : (
                    <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                      <div className="text-yellow-500 mb-4">
                        <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium 기능입니다</h3>
                      <p className="text-gray-600 mb-6">학습 리마인더를 설정하려면 Premium으로 업그레이드하세요.</p>
                      <button 
                        onClick={() => setShowSubscriptionModal(true)}
                        className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
                      >
                        Premium 업그레이드
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Panel - Chat Interface */}
            <div className="order-1 lg:order-2">
              <div className="hidden lg:block">
                <ChatInterface className="h-[700px]" />
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">맞춤 학습 플랜</h3>
                <p className="text-sm text-gray-600">
                  목표와 상황에 맞는 개인화된 주간 학습 로드맵
                </p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-green-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">실시간 Q&A</h3>
                <p className="text-sm text-gray-600">
                  학습 중 궁금한 점을 즉시 AI 멘토에게 질문
                </p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM9 17H4l5 5v-5zM12 2l1.09 3.26L16 4l-2.91 1.07L12 8l-1.09-3.93L8 4l2.91 1.07L12 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">학습 리마인더</h3>
                <p className="text-sm text-gray-600">
                  일정에 맞춘 학습 알림으로 꾸준한 성장
                </p>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Premium</span>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">진행률 대시보드</h3>
                <p className="text-sm text-gray-600">
                  학습 현황을 시각적으로 추적하고 관리
                </p>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Premium</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <SubscriptionModal 
        isOpen={showSubscriptionModal} 
        onClose={() => setShowSubscriptionModal(false)} 
      />
    </div>
  );
}