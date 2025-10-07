'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Paper, 
  Title, 
  Text, 
  Stack, 
  Group, 
  Button, 
  ScrollArea, 
  TextInput, 
  ActionIcon,
  Loader,
  Box,
  Card,
  Avatar,
  Badge
} from '@mantine/core';
import { IconSend, IconRefresh } from '@tabler/icons-react';
import { useAuth } from '@/contexts/AuthContext';
import { useChatbot } from '@/contexts/ChatbotContext';
import { useState } from 'react';

export default function Dashboard() {
  const { authState } = useAuth();
  const router = useRouter();
  const [userInput, setUserInput] = useState('');
  const { 
    messages, 
    currentStep, 
    isTyping, 
    sendMessage, 
    selectOption, 
    resetChat 
  } = useChatbot();
  
  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push('/login');
    }
  }, [authState.isAuthenticated, router]);

  if (!authState.user) {
    return null;
  }

  const handleSendMessage = () => {
    if (userInput.trim()) {
      sendMessage(userInput);
      setUserInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Stack h="calc(100vh - 120px)" gap="md" p="md">
      <Group justify="space-between" align="center">
        <div>
          <Title order={2}>Assistente de Onboarding</Title>
          <Text c="dimmed" size="sm">
            Obtenha ajuda com seu processo de integração
          </Text>
        </div>
        <Button 
          variant="outline" 
          leftSection={<IconRefresh size={16} />}
          onClick={resetChat}
        >
          Reiniciar Chat
        </Button>
      </Group>

      <Paper 
        shadow="xs" 
        p="md" 
        withBorder 
        radius="md" 
        style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        <ScrollArea style={{ flex: 1 }} scrollbarSize={8} offsetScrollbars>
          <Stack gap="md" p="xs">
            {messages.map((message) => (
              <Box 
                key={message.id} 
                style={{ 
                  alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%'
                }}
              >
                <Card 
                  shadow="sm" 
                  p="sm" 
                  radius="md" 
                  style={{ 
                    backgroundColor: message.role === 'user' ? '#E7F5FF' : '#f8f9fa'
                  }}
                >
                  <Group gap="sm" align="flex-start" mb={8}>
                    {message.role === 'bot' ? (
                      <Avatar color="blue" radius="xl">B</Avatar>
                    ) : (
                      <Avatar color="green" radius="xl">
                        {authState.user ? authState.user.name.charAt(0) : 'U'}
                      </Avatar>
                    )}
                    <div>
                      <Group gap="xs">
                        <Text fw={500} size="sm">
                          {message.role === 'bot' ? 'Assistente' : authState.user ? authState.user.name : ""}
                        </Text>
                        <Badge size="xs" variant="light" color={message.role === 'bot' ? 'blue' : 'green'}>
                          {message.role === 'bot' ? 'Bot' : 'Você'}
                        </Badge>
                      </Group>
                      <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>
                        {message.content}
                      </Text>
                    </div>
                  </Group>
                </Card>
              </Box>
            ))}
            
            {isTyping && (
              <Box style={{ alignSelf: 'flex-start', maxWidth: '80%' }}>
                <Card shadow="sm" p="sm" radius="md" style={{ backgroundColor: '#f8f9fa' }}>
                  <Group gap="sm">
                    <Avatar color="blue" radius="xl">B</Avatar>
                    <Loader size="sm" />
                  </Group>
                </Card>
              </Box>
            )}
          </Stack>
        </ScrollArea>

        {/* Options buttons if available */}
        {currentStep?.options && currentStep.options.length > 0 && (
          <Paper p="md" withBorder style={{ borderTop: '1px solid #e9ecef', borderRadius: 0 }}>
            <Group wrap="wrap" gap="sm">
              {currentStep.options.map((option) => (
                <Button
                  key={option.id}
                  variant="light"
                  size="sm"
                  onClick={() => selectOption(option.id)}
                >
                  {option.text}
                </Button>
              ))}
            </Group>
          </Paper>
        )}

        {/* Input area */}
        <Paper p="md" withBorder style={{ borderTop: '1px solid #e9ecef', borderRadius: 0 }}>
          <Group gap="xs">
            <TextInput
              placeholder="Digite sua mensagem..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleKeyPress}
              style={{ flex: 1 }}
              disabled={isTyping}
            />
            <ActionIcon 
              variant="filled" 
              color="blue" 
              size="lg" 
              onClick={handleSendMessage}
              disabled={isTyping || !userInput.trim()}
            >
              <IconSend size={18} />
            </ActionIcon>
          </Group>
        </Paper>
      </Paper>
    </Stack>
  );
}
