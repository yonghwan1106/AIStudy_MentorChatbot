'use client';

import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '@/types';
import { getChatResponse } from '@/lib/upstage';
import { useAppStore } from '@/store/useAppStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Send, Bot, User } from 'lucide-react';
import { generateId, formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

interface ChatInterfaceProps {
  className?: string;
}

export function ChatInterface({ className }: ChatInterfaceProps) {
  const { 
    isChatLoading, 
    setIsChatLoading, 
    currentChatSession, 
    addChatSession, 
    setCurrentChatSession,
    currentPlan 
  } = useAppStore();
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!currentChatSession && messages.length > 0) {
      // Create new chat session
      const session = {
        id: generateId(),
        userId: 'user', // This should come from auth
        messages: messages,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addChatSession(session);
    }
  }, [messages, currentChatSession, addChatSession]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isChatLoading) return;

    const userMessage: ChatMessage = {
      id: generateId(),
      content: inputMessage.trim(),
      sender: 'user',
      timestamp: new Date(),
      type: 'text',
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsChatLoading(true);

    try {
      // Prepare context from current learning plan if available
      let context = '';
      if (currentPlan) {
        context = `현재 사용자의 학습 계획: ${currentPlan.title}\n목표: ${currentPlan.description}`;
      }

      const response = await getChatResponse(inputMessage, context);

      const assistantMessage: ChatMessage = {
        id: generateId(),
        content: response,
        sender: 'assistant',
        timestamp: new Date(),
        type: 'text',
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      toast.error('답변을 가져오는데 실패했습니다. 다시 시도해주세요.');
      console.error('Chat error:', error);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={`flex flex-col h-full bg-white rounded-lg shadow-lg ${className}`}>
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-100 rounded-full">
            <Bot className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">AI 학습 멘토</h3>
            <p className="text-sm text-gray-500">궁금한 것을 질문해보세요!</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">안녕하세요! AI 학습 멘토입니다.</p>
            <p className="text-gray-400 text-sm">
              학습과 관련된 질문이나 도움이 필요한 것이 있으면 언제든 말씀해주세요.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`p-2 rounded-full ${
                message.sender === 'user' 
                  ? 'bg-primary-100' 
                  : 'bg-gray-100'
              }`}>
                {message.sender === 'user' ? (
                  <User className="h-4 w-4 text-primary-600" />
                ) : (
                  <Bot className="h-4 w-4 text-gray-600" />
                )}
              </div>
              
              <div className={`flex-1 max-w-[80%] ${
                message.sender === 'user' ? 'text-right' : ''
              }`}>
                <div className={`inline-block p-3 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1 px-1">
                  {formatDate(message.timestamp)} {message.timestamp.toLocaleTimeString('ko-KR', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          ))
        )}

        {isChatLoading && (
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-gray-100 rounded-full">
              <Bot className="h-4 w-4 text-gray-600" />
            </div>
            <div className="bg-gray-100 text-gray-900 p-3 rounded-lg">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <Input
            ref={inputRef}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="질문을 입력하세요..."
            disabled={isChatLoading}
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isChatLoading}
            size="md"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}