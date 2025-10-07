export type MessageRole = 'user' | 'bot';

export interface Message {
  id: string;
  content: string;
  role: MessageRole;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatbotConfig {
  id: string;
  name: string;
  welcomeMessage: string;
  steps: ChatbotStep[];
}

export interface ChatbotStep {
  id: string;
  order: number;
  message: string;
  options?: ChatbotOption[];
  inputType?: 'text' | 'email' | 'phone' | 'select' | 'none';
  inputPlaceholder?: string;
  inputRequired?: boolean;
  nextStepId?: string;
}

export interface ChatbotOption {
  id: string;
  text: string;
  nextStepId: string;
}
