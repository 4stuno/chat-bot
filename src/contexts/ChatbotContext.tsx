'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Message, ChatSession, ChatbotConfig, ChatbotStep } from '@/types/chat';
import { defaultChatbotConfig } from '@/data/mockChatbot';
import { notifications } from '@mantine/notifications';

interface ChatbotContextType {
  config: ChatbotConfig;
  currentSession: ChatSession;
  currentStep: ChatbotStep | null;
  messages: Message[];
  isTyping: boolean;
  sendMessage: (content: string) => void;
  selectOption: (optionId: string) => void;
  resetChat: () => void;
  updateConfig: (newConfig: ChatbotConfig) => void;
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined);

export function ChatbotProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<ChatbotConfig>(defaultChatbotConfig);
  const [currentSession, setCurrentSession] = useState<ChatSession>({
    id: uuidv4(),
    messages: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  const [currentStep, setCurrentStep] = useState<ChatbotStep | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Inicializar chat com mensagem de boas-vindas
  useEffect(() => {
    const welcomeStep = config.steps.find(step => step.id === 'welcome');
    if (welcomeStep) {
      setCurrentStep(welcomeStep);
      const welcomeMessage: Message = {
        id: uuidv4(),
        content: welcomeStep.message,
        role: 'bot',
        timestamp: new Date(),
      };
      
      setIsTyping(true);
      
      // Simular delay de digitação
      setTimeout(() => {
        setMessages([welcomeMessage]);
        setIsTyping(false);
      }, 1000);
    }
  }, [config]);

  const sendMessage = (content: string) => {
    if (!content.trim()) return;
    
    // Adicionar mensagem do usuário
    const userMessage: Message = {
      id: uuidv4(),
      content,
      role: 'user',
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Simular bot pensando
    setIsTyping(true);
    
    // Simular resposta do bot após delay
    setTimeout(() => {
      // Por enquanto, apenas retornar uma resposta genérica
      const botMessage: Message = {
        id: uuidv4(),
        content: "Desculpe, no momento só posso responder às opções fornecidas.",
        role: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const selectOption = (optionId: string) => {
    if (!currentStep) return;
    
    const selectedOption = currentStep.options?.find(opt => opt.id === optionId);
    if (!selectedOption) return;
    
    // Adicionar seleção do usuário como mensagem
    const userMessage: Message = {
      id: uuidv4(),
      content: selectedOption.text,
      role: 'user',
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Encontrar próxima etapa
    const nextStep = config.steps.find(step => step.id === selectedOption.nextStepId);
    if (!nextStep) return;
    
    // Simular bot digitando
    setIsTyping(true);
    
    // Atualizar etapa atual e adicionar resposta do bot após delay
    setTimeout(() => {
      setCurrentStep(nextStep);
      
      const botMessage: Message = {
        id: uuidv4(),
        content: nextStep.message,
        role: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const resetChat = () => {
    // Criar uma nova sessão
    const newSession: ChatSession = {
      id: uuidv4(),
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setCurrentSession(newSession);
    setMessages([]);
    
    // Iniciar com mensagem de boas-vindas
    const welcomeStep = config.steps.find(step => step.id === 'welcome');
    if (welcomeStep) {
      setCurrentStep(welcomeStep);
      
      setIsTyping(true);
      
      setTimeout(() => {
        const welcomeMessage: Message = {
          id: uuidv4(),
          content: welcomeStep.message,
          role: 'bot',
          timestamp: new Date(),
        };
        
        setMessages([welcomeMessage]);
        setIsTyping(false);
      }, 1000);
    }
  };

  const updateConfig = (newConfig: ChatbotConfig) => {
    setConfig(newConfig);
    resetChat();
  };

  return (
    <ChatbotContext.Provider
      value={{
        config,
        currentSession,
        currentStep,
        messages,
        isTyping,
        sendMessage,
        selectOption,
        resetChat,
        updateConfig,
      }}
    >
      {children}
    </ChatbotContext.Provider>
  );
}

export function useChatbot() {
  const context = useContext(ChatbotContext);
  if (context === undefined) {
    throw new Error('useChatbot must be used within a ChatbotProvider');
  }
  return context;
}
