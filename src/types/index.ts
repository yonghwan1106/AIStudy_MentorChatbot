// User related types
export interface User {
  id: string;
  name: string;
  email: string;
  goal: string;
  availableHours: number;
  preferredTech: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  subscription: 'free' | 'premium';
  createdAt: Date;
  lastActive: Date;
}

// Learning Plan types
export interface LearningPlan {
  id: string;
  userId: string;
  title: string;
  description: string;
  duration: number; // in weeks
  totalHours: number;
  weeklyPlans: WeeklyPlan[];
  createdAt: Date;
  updatedAt: Date;
  status: 'active' | 'completed' | 'paused';
}

export interface WeeklyPlan {
  week: number;
  title: string;
  description: string;
  tasks: Task[];
  estimatedHours: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: 'reading' | 'video' | 'practice' | 'project';
  estimatedTime: number; // in minutes
  resources: string[];
  completed: boolean;
  completedAt?: Date;
}

// Chat types
export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  type: 'text' | 'plan' | 'reminder';
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

// Progress tracking
export interface Progress {
  userId: string;
  planId: string;
  completedTasks: string[];
  totalTimeSpent: number; // in minutes
  weeklyProgress: WeeklyProgress[];
  lastUpdated: Date;
}

export interface WeeklyProgress {
  week: number;
  completedTasks: number;
  totalTasks: number;
  timeSpent: number;
  completionRate: number;
}

// Reminder types
export interface Reminder {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'daily' | 'weekly' | 'custom';
  scheduledTime: string; // HH:MM format
  enabled: boolean;
  createdAt: Date;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface UpstageResponse {
  choices: Array<{
    message: {
      content: string;
      role: string;
    };
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// Form types
export interface LearningPlanForm {
  goal: string;
  availableHours: number;
  preferredTech: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
}