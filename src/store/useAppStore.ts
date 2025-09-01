import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, LearningPlan, Progress, ChatSession } from '@/types';

interface AppState {
  // User state
  user: User | null;
  setUser: (user: User) => void;
  
  // Learning plan state
  currentPlan: LearningPlan | null;
  setCurrentPlan: (plan: LearningPlan) => void;
  
  // Progress state
  progress: Progress | null;
  setProgress: (progress: Progress) => void;
  updateTaskCompletion: (taskId: string, completed: boolean) => void;
  
  // Chat state
  chatSessions: ChatSession[];
  currentChatSession: ChatSession | null;
  addChatSession: (session: ChatSession) => void;
  setCurrentChatSession: (session: ChatSession) => void;
  
  // UI state
  isGeneratingPlan: boolean;
  setIsGeneratingPlan: (generating: boolean) => void;
  isChatLoading: boolean;
  setIsChatLoading: (loading: boolean) => void;
  
  // Subscription state
  isPremium: boolean;
  setIsPremium: (premium: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      currentPlan: null,
      progress: null,
      chatSessions: [],
      currentChatSession: null,
      isGeneratingPlan: false,
      isChatLoading: false,
      isPremium: false,
      
      // Actions
      setUser: (user) => set({ user, isPremium: user.subscription === 'premium' }),
      
      setCurrentPlan: (plan) => set({ currentPlan: plan }),
      
      setProgress: (progress) => set({ progress }),
      
      updateTaskCompletion: (taskId, completed) => {
        const { progress, currentPlan } = get();
        if (!progress || !currentPlan) return;
        
        const updatedProgress = { ...progress };
        
        if (completed && !updatedProgress.completedTasks.includes(taskId)) {
          updatedProgress.completedTasks.push(taskId);
        } else if (!completed) {
          updatedProgress.completedTasks = updatedProgress.completedTasks.filter(
            (id) => id !== taskId
          );
        }
        
        // Recalculate weekly progress
        updatedProgress.weeklyProgress = currentPlan.weeklyPlans.map((weekPlan) => {
          const weekTasks = weekPlan.tasks;
          const completedWeekTasks = weekTasks.filter((task) =>
            updatedProgress.completedTasks.includes(task.id)
          );
          
          return {
            week: weekPlan.week,
            completedTasks: completedWeekTasks.length,
            totalTasks: weekTasks.length,
            timeSpent: completedWeekTasks.reduce((acc, task) => acc + task.estimatedTime, 0),
            completionRate: weekTasks.length > 0 ? completedWeekTasks.length / weekTasks.length : 0,
          };
        });
        
        updatedProgress.lastUpdated = new Date();
        set({ progress: updatedProgress });
      },
      
      addChatSession: (session) => {
        const { chatSessions } = get();
        set({ 
          chatSessions: [...chatSessions, session],
          currentChatSession: session 
        });
      },
      
      setCurrentChatSession: (session) => set({ currentChatSession: session }),
      
      setIsGeneratingPlan: (generating) => set({ isGeneratingPlan: generating }),
      
      setIsChatLoading: (loading) => set({ isChatLoading: loading }),
      
      setIsPremium: (premium) => set({ isPremium: premium }),
    }),
    {
      name: 'aistudy-mentor-store',
      partialize: (state) => ({
        user: state.user,
        currentPlan: state.currentPlan,
        progress: state.progress,
        chatSessions: state.chatSessions,
        isPremium: state.isPremium,
      }),
    }
  )
);