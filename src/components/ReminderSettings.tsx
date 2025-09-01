'use client';

import { useState, useEffect } from 'react';
import { Reminder } from '@/types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Bell, Plus, Trash2, Clock } from 'lucide-react';
import { generateId } from '@/lib/utils';
import toast from 'react-hot-toast';

interface ReminderSettingsProps {
  className?: string;
}

export function ReminderSettings({ className }: ReminderSettingsProps) {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReminder, setNewReminder] = useState({
    title: '',
    message: '',
    type: 'daily' as const,
    scheduledTime: '19:00'
  });

  // Load reminders from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('study-reminders');
    if (saved) {
      try {
        const parsedReminders = JSON.parse(saved);
        setReminders(parsedReminders);
      } catch (error) {
        console.error('Failed to parse saved reminders:', error);
      }
    }
  }, []);

  // Save reminders to localStorage whenever reminders change
  useEffect(() => {
    localStorage.setItem('study-reminders', JSON.stringify(reminders));
  }, [reminders]);

  // Request notification permission on component mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const addReminder = () => {
    if (!newReminder.title.trim() || !newReminder.message.trim()) {
      toast.error('제목과 메시지를 모두 입력해주세요.');
      return;
    }

    const reminder: Reminder = {
      id: generateId(),
      userId: 'user', // This should come from auth
      title: newReminder.title.trim(),
      message: newReminder.message.trim(),
      type: newReminder.type,
      scheduledTime: newReminder.scheduledTime,
      enabled: true,
      createdAt: new Date(),
    };

    setReminders(prev => [...prev, reminder]);
    setNewReminder({
      title: '',
      message: '',
      type: 'daily',
      scheduledTime: '19:00'
    });
    setShowAddForm(false);
    
    toast.success('알림이 추가되었습니다!');
    scheduleReminder(reminder);
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
    toast.success('알림이 삭제되었습니다.');
  };

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => {
      if (r.id === id) {
        const updated = { ...r, enabled: !r.enabled };
        if (updated.enabled) {
          scheduleReminder(updated);
        }
        return updated;
      }
      return r;
    }));
  };

  const scheduleReminder = (reminder: Reminder) => {
    if (!('Notification' in window)) {
      toast.error('이 브라우저는 알림을 지원하지 않습니다.');
      return;
    }

    if (Notification.permission !== 'granted') {
      toast.error('알림 권한이 필요합니다. 브라우저 설정에서 알림을 허용해주세요.');
      return;
    }

    // Calculate next notification time
    const now = new Date();
    const [hours, minutes] = reminder.scheduledTime.split(':').map(Number);
    const nextNotification = new Date();
    nextNotification.setHours(hours, minutes, 0, 0);

    // If time has passed today, schedule for tomorrow
    if (nextNotification <= now) {
      nextNotification.setDate(nextNotification.getDate() + 1);
    }

    const timeUntilNotification = nextNotification.getTime() - now.getTime();

    setTimeout(() => {
      new Notification(reminder.title, {
        body: reminder.message,
        icon: '/favicon.ico', // Add a notification icon
        tag: reminder.id,
      });

      // Schedule next notification if it's a daily reminder
      if (reminder.type === 'daily' && reminder.enabled) {
        setTimeout(() => scheduleReminder(reminder), 24 * 60 * 60 * 1000);
      }
    }, timeUntilNotification);

    const timeString = nextNotification.toLocaleString('ko-KR');
    toast.success(`다음 알림: ${timeString}`);
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Bell className="h-6 w-6 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">학습 알림 설정</h2>
        </div>
        
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          size="sm"
          className="flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>알림 추가</span>
        </Button>
      </div>

      {/* Add Reminder Form */}
      {showAddForm && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold mb-4">새 알림 추가</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                알림 제목
              </label>
              <Input
                value={newReminder.title}
                onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                placeholder="예: 오늘의 학습 시간"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                알림 메시지
              </label>
              <Input
                value={newReminder.message}
                onChange={(e) => setNewReminder({ ...newReminder, message: e.target.value })}
                placeholder="예: 계획한 학습을 시작해보세요!"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  알림 유형
                </label>
                <Select
                  value={newReminder.type}
                  onChange={(value) => setNewReminder({ 
                    ...newReminder, 
                    type: value as 'daily' | 'weekly' | 'custom' 
                  })}
                >
                  <option value="daily">매일</option>
                  <option value="weekly">매주</option>
                  <option value="custom">사용자 지정</option>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  알림 시간
                </label>
                <Input
                  type="time"
                  value={newReminder.scheduledTime}
                  onChange={(e) => setNewReminder({ 
                    ...newReminder, 
                    scheduledTime: e.target.value 
                  })}
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <Button onClick={addReminder}>추가하기</Button>
              <Button variant="ghost" onClick={() => setShowAddForm(false)}>
                취소
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Reminders List */}
      <div className="space-y-4">
        {reminders.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>설정된 알림이 없습니다.</p>
            <p className="text-sm">학습 리마인더를 추가해보세요!</p>
          </div>
        ) : (
          reminders.map((reminder) => (
            <div
              key={reminder.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleReminder(reminder.id)}
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                      reminder.enabled 
                        ? 'bg-primary-600 border-primary-600' 
                        : 'border-gray-300'
                    }`}
                  >
                    {reminder.enabled && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                  
                  <div className={reminder.enabled ? '' : 'opacity-50'}>
                    <h4 className="font-medium text-gray-900">{reminder.title}</h4>
                    <p className="text-sm text-gray-600">{reminder.message}</p>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                      <span className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {reminder.scheduledTime}
                      </span>
                      <span className="capitalize">{reminder.type}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => deleteReminder(reminder.id)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))
        )}
      </div>

      {/* Notification Permission Notice */}
      {'Notification' in window && Notification.permission !== 'granted' && (
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>알림 권한이 필요합니다.</strong> 브라우저 설정에서 이 사이트의 알림을 허용해주세요.
          </p>
        </div>
      )}
    </div>
  );
}