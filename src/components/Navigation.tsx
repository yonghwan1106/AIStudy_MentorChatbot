'use client';

import { Button } from './ui/Button';
import { MessageSquare, FileText, BarChart3, Bell, Crown } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

interface NavigationProps {
  activeTab: 'plan' | 'chat' | 'dashboard' | 'reminders';
  onTabChange: (tab: 'plan' | 'chat' | 'dashboard' | 'reminders') => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const { isPremium } = useAppStore();

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="font-bold text-gray-900">Study Mentor</span>
          </div>

          {/* Navigation Tabs - Mobile & Desktop */}
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <Button
                variant={activeTab === 'plan' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => onTabChange('plan')}
                className="flex items-center space-x-2"
              >
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">학습 플랜</span>
              </Button>
              
              <Button
                variant={activeTab === 'chat' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => onTabChange('chat')}
                className="flex items-center space-x-2"
              >
                <MessageSquare className="h-4 w-4" />
                <span className="hidden sm:inline">AI 채팅</span>
              </Button>
            </div>

            {/* Premium Features Preview */}
            <div className="hidden md:flex items-center space-x-2">
              <Button
                variant={activeTab === 'dashboard' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => onTabChange('dashboard')}
                className={`flex items-center space-x-2 ${!isPremium ? 'opacity-50' : ''}`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>대시보드</span>
                {!isPremium && <Crown className="h-3 w-3 text-yellow-500" />}
              </Button>
              
              <Button
                variant={activeTab === 'reminders' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => onTabChange('reminders')}
                className={`flex items-center space-x-2 ${!isPremium ? 'opacity-50' : ''}`}
              >
                <Bell className="h-4 w-4" />
                <span>알림</span>
                {!isPremium && <Crown className="h-3 w-3 text-yellow-500" />}
              </Button>
            </div>

            {/* Premium Upgrade Button */}
            {!isPremium && (
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2 border-yellow-300 text-yellow-700 hover:bg-yellow-50"
              >
                <Crown className="h-4 w-4" />
                <span className="hidden sm:inline">Premium 업그레이드</span>
                <span className="sm:hidden">Pro</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}