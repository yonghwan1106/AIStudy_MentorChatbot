'use client';

import { useState } from 'react';
import { CheckCircle, Circle, Clock, BookOpen, ExternalLink } from 'lucide-react';
import { Button } from './ui/Button';

interface LearningPlanDisplayProps {
  plan: string;
  className?: string;
}

export function LearningPlanDisplay({ plan, className }: LearningPlanDisplayProps) {
  const [checkedTasks, setCheckedTasks] = useState<Set<string>>(new Set());

  const toggleTask = (taskId: string) => {
    const newChecked = new Set(checkedTasks);
    if (newChecked.has(taskId)) {
      newChecked.delete(taskId);
    } else {
      newChecked.add(taskId);
    }
    setCheckedTasks(newChecked);
  };

  // Parse the markdown plan to extract structured data
  const parsePlan = (planText: string) => {
    const lines = planText.split('\n');
    const sections: { title: string; content: string[] }[] = [];
    let currentSection: { title: string; content: string[] } | null = null;

    lines.forEach(line => {
      if (line.startsWith('## ') || line.startsWith('### ')) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          title: line.replace(/^#{2,3}\s/, ''),
          content: []
        };
      } else if (currentSection && line.trim()) {
        currentSection.content.push(line);
      }
    });

    if (currentSection) {
      sections.push(currentSection);
    }

    return sections;
  };

  const sections = parsePlan(plan);

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">생성된 학습 계획</h2>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => {
            navigator.clipboard.writeText(plan);
          }}
        >
          복사하기
        </Button>
      </div>

      <div className="space-y-6 max-h-[600px] overflow-y-auto">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="border rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              {section.title.includes('주차') ? (
                <Calendar className="h-5 w-5 mr-2 text-primary-600" />
              ) : section.title === '개요' ? (
                <BookOpen className="h-5 w-5 mr-2 text-primary-600" />
              ) : (
                <CheckCircle className="h-5 w-5 mr-2 text-primary-600" />
              )}
              {section.title}
            </h3>
            
            <div className="space-y-2">
              {section.content.map((line, lineIndex) => {
                const taskId = `${sectionIndex}-${lineIndex}`;
                const isTask = line.match(/^\d+\.\s\*\*(.+?)\*\*/);
                const isSubTask = line.includes('- 설명:') || line.includes('- 리소스:');
                
                if (isTask) {
                  const taskName = isTask[1];
                  const timeMatch = line.match(/\(추정 시간: (.+?)\)/);
                  const estimatedTime = timeMatch ? timeMatch[1] : null;
                  
                  return (
                    <div key={lineIndex} className="flex items-start space-x-3 p-2 hover:bg-gray-50 rounded">
                      <button
                        onClick={() => toggleTask(taskId)}
                        className="mt-0.5 flex-shrink-0"
                      >
                        {checkedTasks.has(taskId) ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                        )}
                      </button>
                      <div className="flex-1">
                        <p className={`font-medium ${checkedTasks.has(taskId) ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {taskName}
                        </p>
                        {estimatedTime && (
                          <div className="flex items-center text-sm text-gray-500 mt-1">
                            <Clock className="h-3 w-3 mr-1" />
                            {estimatedTime}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                } else if (isSubTask) {
                  return (
                    <div key={lineIndex} className="ml-8 text-sm text-gray-600">
                      {line}
                    </div>
                  );
                } else if (line.trim().startsWith('- ')) {
                  return (
                    <div key={lineIndex} className="ml-4 text-sm text-gray-700">
                      {line}
                    </div>
                  );
                } else {
                  return (
                    <div key={lineIndex} className="text-gray-700">
                      {line}
                    </div>
                  );
                }
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Progress Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">완료된 작업</span>
          <span className="font-medium text-gray-900">
            {checkedTasks.size}개 완료
          </span>
        </div>
      </div>
    </div>
  );
}

// Calendar icon component (since it's not in lucide-react by default)
function Calendar({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}