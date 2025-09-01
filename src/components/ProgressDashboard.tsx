'use client';

import { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { Progress, WeeklyProgress } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  BookOpen, 
  Award,
  Calendar
} from 'lucide-react';
import { formatTime, calculateCompletionRate } from '@/lib/utils';

interface ProgressDashboardProps {
  className?: string;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export function ProgressDashboard({ className }: ProgressDashboardProps) {
  const { progress, currentPlan } = useAppStore();

  const stats = useMemo(() => {
    if (!progress || !currentPlan) {
      return {
        totalTasks: 0,
        completedTasks: 0,
        completionRate: 0,
        totalTimeSpent: 0,
        estimatedTotalTime: 0,
        currentWeek: 1,
        weeklyData: [],
        techProgress: []
      };
    }

    // Calculate total tasks and completed tasks
    const allTasks = currentPlan.weeklyPlans.flatMap(week => week.tasks);
    const totalTasks = allTasks.length;
    const completedTasks = progress.completedTasks.length;
    const completionRate = calculateCompletionRate(completedTasks, totalTasks);

    // Calculate time statistics
    const completedTaskObjects = allTasks.filter(task => 
      progress.completedTasks.includes(task.id)
    );
    const totalTimeSpent = completedTaskObjects.reduce(
      (acc, task) => acc + task.estimatedTime, 0
    );
    const estimatedTotalTime = allTasks.reduce(
      (acc, task) => acc + task.estimatedTime, 0
    );

    // Determine current week based on progress
    const currentWeek = Math.min(
      Math.floor(completedTasks / Math.ceil(totalTasks / currentPlan.weeklyPlans.length)) + 1,
      currentPlan.weeklyPlans.length
    );

    // Prepare weekly progress data for charts
    const weeklyData = progress.weeklyProgress.map((week, index) => ({
      week: `${week.week}주차`,
      completed: week.completedTasks,
      total: week.totalTasks,
      completionRate: Math.round(week.completionRate * 100),
      timeSpent: Math.round(week.timeSpent / 60), // Convert to hours
    }));

    // Prepare technology progress data
    const techCounts: Record<string, number> = {};
    completedTaskObjects.forEach(task => {
      // Extract technology keywords from task titles and descriptions
      const text = `${task.title} ${task.description}`.toLowerCase();
      const techs = ['javascript', 'typescript', 'react', 'vue', 'angular', 'node.js', 'python', 'java'];
      techs.forEach(tech => {
        if (text.includes(tech.toLowerCase())) {
          techCounts[tech] = (techCounts[tech] || 0) + 1;
        }
      });
    });

    const techProgress = Object.entries(techCounts)
      .map(([tech, count]) => ({
        name: tech,
        value: count,
        percentage: Math.round((count / completedTasks) * 100) || 0
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    return {
      totalTasks,
      completedTasks,
      completionRate,
      totalTimeSpent,
      estimatedTotalTime,
      currentWeek,
      weeklyData,
      techProgress
    };
  }, [progress, currentPlan]);

  if (!progress || !currentPlan) {
    return (
      <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
        <div className="text-center py-12">
          <BarChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">진행률 데이터가 없습니다</p>
          <p className="text-gray-400 text-sm">
            학습 계획을 생성하고 과제를 완료하면 진행률을 확인할 수 있습니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">학습 진행률 대시보드</h2>
        <div className="text-sm text-gray-500">
          현재 {stats.currentWeek}주차 진행 중
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">전체 진행률</p>
              <p className="text-2xl font-bold text-blue-900">
                {stats.completionRate}%
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
          <div className="mt-2 text-xs text-blue-700">
            {stats.completedTasks}/{stats.totalTasks} 과제 완료
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">완료한 과제</p>
              <p className="text-2xl font-bold text-green-900">
                {stats.completedTasks}
              </p>
            </div>
            <Target className="h-8 w-8 text-green-600" />
          </div>
          <div className="mt-2 text-xs text-green-700">
            총 {stats.totalTasks}개 과제
          </div>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-medium">학습 시간</p>
              <p className="text-2xl font-bold text-yellow-900">
                {formatTime(stats.totalTimeSpent)}
              </p>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
          <div className="mt-2 text-xs text-yellow-700">
            목표: {formatTime(stats.estimatedTotalTime)}
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">현재 주차</p>
              <p className="text-2xl font-bold text-purple-900">
                {stats.currentWeek}주차
              </p>
            </div>
            <Calendar className="h-8 w-8 text-purple-600" />
          </div>
          <div className="mt-2 text-xs text-purple-700">
            총 {currentPlan.duration}주 과정
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Progress Chart */}
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <BarChart className="h-5 w-5 mr-2 text-primary-600" />
            주차별 진행률
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'completionRate' ? `${value}%` : value,
                    name === 'completionRate' ? '완료율' : 
                    name === 'completed' ? '완료 과제' :
                    name === 'timeSpent' ? '학습 시간 (시간)' : name
                  ]}
                />
                <Bar dataKey="completionRate" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Technology Progress Pie Chart */}
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <BookOpen className="h-5 w-5 mr-2 text-primary-600" />
            기술별 학습 현황
          </h3>
          <div className="h-64">
            {stats.techProgress.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.techProgress}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name} (${percentage}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {stats.techProgress.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <BookOpen className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>기술별 데이터가 부족합니다</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Achievement Section */}
      <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
        <div className="flex items-center space-x-3 mb-3">
          <Award className="h-6 w-6 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-900">학습 성취</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {Math.floor(stats.totalTimeSpent / 60)}
            </div>
            <div className="text-sm text-gray-600">총 학습 시간 (시간)</div>
          </div>
          
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {stats.completedTasks}
            </div>
            <div className="text-sm text-gray-600">완료한 과제 수</div>
          </div>
          
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {stats.currentWeek}
            </div>
            <div className="text-sm text-gray-600">현재 학습 주차</div>
          </div>
        </div>
      </div>
    </div>
  );
}