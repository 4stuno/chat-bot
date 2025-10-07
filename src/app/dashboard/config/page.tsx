'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Title, 
  Text, 
  Stack, 
  Group, 
  Button, 
  TextInput, 
  Textarea, 
  Card, 
  ActionIcon, 
  Select,
  Paper,
  Divider,
  Tabs,
  Badge
} from '@mantine/core';
import { 
  IconPlus, 
  IconTrash, 
  IconArrowUp, 
  IconArrowDown, 
  IconGripVertical,
  IconDeviceFloppy,
  IconRefresh,
  IconMessage,
  IconSettings,
  IconListDetails
} from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import { v4 as uuidv4 } from 'uuid';
import { useAuth } from '@/contexts/AuthContext';
import { useChatbot } from '@/contexts/ChatbotContext';
import { ChatbotConfig, ChatbotStep, ChatbotOption } from '@/types/chat';
import { notifications } from '@mantine/notifications';

// Note: This is a simplified version without actual drag-and-drop functionality
// In a real implementation, you would use a library like react-beautiful-dnd

export default function ConfigPage() {
  const { authState } = useAuth();
  const router = useRouter();
  const { config, updateConfig: updateChatbotConfig } = useChatbot();
  // Criar uma referência local para config para evitar loops infinitos
  const [localConfig, setConfig] = useState<ChatbotConfig>(config);
  const [activeTab, setActiveTab] = useState<string | null>('general');
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  
  // Form for general chatbot settings
  const generalForm = useForm({
    initialValues: {
      name: config.name,
      welcomeMessage: config.welcomeMessage,
    },
  });
  
  // Form for step editing
  const stepForm = useForm({
    initialValues: {
      id: '',
      order: 0,
      message: '',
      inputType: 'none' as 'none' | 'text' | 'email' | 'phone' | 'select',
      inputPlaceholder: '',
      inputRequired: false,
      options: [] as ChatbotOption[],
    },
  });
  
  // Redirect to login if not authenticated or if not HR
  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push('/login');
    } else if (authState.user && authState.user.role !== 'hr') {
      router.push('/dashboard');
    }
  }, [authState.isAuthenticated, authState.user, router]);

  // Referência para evitar loop infinito
  const isInitialMount = useRef(true);
  
  // Load selected step data into form
  useEffect(() => {
    // Pular a primeira renderização para evitar loop
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    if (selectedStep) {
      const step = config.steps.find(s => s.id === selectedStep);
      if (step) {
        stepForm.setValues({
          id: step.id,
          order: step.order,
          message: step.message,
          inputType: step.inputType || 'none',
          inputPlaceholder: step.inputPlaceholder || '',
          inputRequired: step.inputRequired || false,
          options: step.options || [],
        });
      }
    }
  }, [selectedStep, config.steps, stepForm]);

  if (!authState.user || authState.user.role !== 'hr') {
    return null;
  }

  const handleSaveGeneral = () => {
    const updatedConfig: ChatbotConfig = {
      ...config,
      name: generalForm.values.name,
      welcomeMessage: generalForm.values.welcomeMessage,
    };
    
    // Atualizar config local e global
    setConfig(updatedConfig);
    updateChatbotConfig(updatedConfig);
    
    notifications.show({
      title: 'Configurações salvas',
      message: 'As configurações gerais do chatbot foram atualizadas',
      color: 'green',
    });
  };

  const handleAddStep = () => {
    const newStep: ChatbotStep = {
      id: uuidv4(),
      order: config.steps.length,
      message: 'Nova mensagem de etapa',
      options: [],
      inputType: 'none' as const,
    };
    
    const updatedConfig: ChatbotConfig = {
      ...config,
      steps: [...config.steps, newStep],
    };
    
    // Atualizar config sem resetar o chat para evitar loop infinito
    setConfig(updatedConfig);
    setSelectedStep(newStep.id);
  };

  const handleDeleteStep = (stepId: string) => {
    if (config.steps.length <= 1) {
      notifications.show({
        title: 'Não é possível excluir',
        message: 'Você deve ter pelo menos uma etapa no fluxo do chatbot',
        color: 'red',
      });
      return;
    }
    
    const updatedSteps = config.steps
      .filter(step => step.id !== stepId)
      .map((step, index) => ({ ...step, order: index }));
    
    const updatedConfig: ChatbotConfig = {
      ...config,
      steps: updatedSteps,
    };
    
    // Atualizar config local e global
    setConfig(updatedConfig);
    updateChatbotConfig(updatedConfig);
    
    if (selectedStep === stepId) {
      setSelectedStep(updatedSteps[0]?.id || null);
    }
  };

  const handleMoveStep = (stepId: string, direction: 'up' | 'down') => {
    const currentIndex = config.steps.findIndex(step => step.id === stepId);
    if (
      (direction === 'up' && currentIndex === 0) || 
      (direction === 'down' && currentIndex === config.steps.length - 1)
    ) {
      return;
    }
    
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    const updatedSteps = [...config.steps];
    
    // Swap the steps
    [updatedSteps[currentIndex], updatedSteps[newIndex]] = 
      [updatedSteps[newIndex], updatedSteps[currentIndex]];
    
    // Update order values
    const reorderedSteps = updatedSteps.map((step, index) => ({
      ...step,
      order: index,
    }));
    
    const updatedConfig: ChatbotConfig = {
      ...config,
      steps: reorderedSteps,
    };
    
    // Atualizar config local e global
    setConfig(updatedConfig);
    updateChatbotConfig(updatedConfig);
  };

  const handleSaveStep = () => {
    if (!selectedStep) return;
    
    const updatedSteps = config.steps.map(step => 
      step.id === selectedStep ? { ...stepForm.values, options: stepForm.values.options } : step
    );
    
    const updatedConfig: ChatbotConfig = {
      ...config,
      steps: updatedSteps,
    };
    
    // Atualizar config local e global
    setConfig(updatedConfig);
    updateChatbotConfig(updatedConfig);
    
    notifications.show({
      title: 'Etapa salva',
      message: 'A etapa do chatbot foi atualizada',
      color: 'green',
    });
  };

  const handleAddOption = () => {
    const newOption: ChatbotOption = {
      id: uuidv4(),
      text: 'Nova opção',
      nextStepId: config.steps[0]?.id || '',
    };
    
    stepForm.setFieldValue('options', [...stepForm.values.options, newOption]);
  };

  const handleDeleteOption = (optionId: string) => {
    stepForm.setFieldValue(
      'options', 
      stepForm.values.options.filter(opt => opt.id !== optionId)
    );
  };

  const handleUpdateOption = (optionId: string, field: keyof ChatbotOption, value: string) => {
    stepForm.setFieldValue(
      'options',
      stepForm.values.options.map(opt => 
        opt.id === optionId ? { ...opt, [field]: value } : opt
      )
    );
  };

  return (
    <Stack h="calc(100vh - 120px)" gap="md" p="md">
      <Group justify="space-between" align="center">
        <div>
          <Title order={2}>Configuração do Chatbot</Title>
          <Text c="dimmed" size="sm">
            Personalize seu chatbot de onboarding
          </Text>
        </div>
      </Group>

      <Tabs value={activeTab} onChange={setActiveTab}>
        <Tabs.List>
          <Tabs.Tab value="general" leftSection={<IconSettings size={16} />}>
            Configurações Gerais
          </Tabs.Tab>
          <Tabs.Tab value="flow" leftSection={<IconListDetails size={16} />}>
            Fluxo de Conversa
          </Tabs.Tab>
          <Tabs.Tab value="preview" leftSection={<IconMessage size={16} />}>
            Pré-visualização
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="general" pt="xs">
          <Paper p="md" withBorder shadow="xs" mt="md">
            <form onSubmit={generalForm.onSubmit(handleSaveGeneral)}>
              <Stack>
                <TextInput
                  label="Nome do Chatbot"
                  placeholder="Digite um nome para seu chatbot"
                  required
                  {...generalForm.getInputProps('name')}
                />
                
                <Textarea
                  label="Mensagem de Boas-vindas"
                  placeholder="Digite a mensagem de boas-vindas que será exibida quando o chat iniciar"
                  minRows={3}
                  required
                  {...generalForm.getInputProps('welcomeMessage')}
                />
                
                <Group justify="flex-end">
                  <Button 
                    type="submit" 
                    leftSection={<IconDeviceFloppy size={16} />}
                  >
                    Salvar Configurações
                  </Button>
                </Group>
              </Stack>
            </form>
          </Paper>
        </Tabs.Panel>

        <Tabs.Panel value="flow" pt="xs">
          <Group align="flex-start" grow style={{ height: 'calc(100vh - 220px)' }}>
            {/* Steps List */}
            <Paper p="md" withBorder shadow="xs" mt="md" style={{ height: '100%', overflow: 'auto' }}>
              <Group justify="space-between" mb="md">
                <Title order={4}>Etapas da Conversa</Title>
                <Button 
                  size="xs" 
                  leftSection={<IconPlus size={16} />}
                  onClick={handleAddStep}
                >
                  Adicionar Etapa
                </Button>
              </Group>
              
              <Stack gap="xs">
                {config.steps.map((step) => (
                  <Card 
                    key={step.id} 
                    shadow="sm" 
                    p="xs" 
                    withBorder
                    style={{ 
                      cursor: 'pointer',
                      backgroundColor: selectedStep === step.id ? '#E7F5FF' : undefined 
                    }}
                    onClick={() => setSelectedStep(step.id)}
                  >
                    <Group justify="space-between">
                      <Group>
                        <IconGripVertical size={16} style={{ opacity: 0.5 }} />
                        <div>
                          <Text fw={500} size="sm" lineClamp={1}>
                            {step.message.substring(0, 30)}
                            {step.message.length > 30 ? '...' : ''}
                          </Text>
                          <Group gap={5}>
                            <Badge size="xs">Etapa {step.order + 1}</Badge>
                            {step.options && step.options.length > 0 && (
                              <Badge size="xs" color="green">
                                {step.options.length} opções
                              </Badge>
                            )}
                          </Group>
                        </div>
                      </Group>
                      
                      <Group gap={5}>
                        <ActionIcon 
                          size="sm" 
                          variant="subtle"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoveStep(step.id, 'up');
                          }}
                          disabled={step.order === 0}
                        >
                          <IconArrowUp size={16} />
                        </ActionIcon>
                        <ActionIcon 
                          size="sm" 
                          variant="subtle"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoveStep(step.id, 'down');
                          }}
                          disabled={step.order === config.steps.length - 1}
                        >
                          <IconArrowDown size={16} />
                        </ActionIcon>
                        <ActionIcon 
                          size="sm" 
                          color="red" 
                          variant="subtle"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteStep(step.id);
                          }}
                        >
                          <IconTrash size={16} />
                        </ActionIcon>
                      </Group>
                    </Group>
                  </Card>
                ))}
              </Stack>
            </Paper>
            
            {/* Step Editor */}
            <Paper p="md" withBorder shadow="xs" mt="md" style={{ height: '100%', overflow: 'auto' }}>
              <Title order={4} mb="md">Editor de Etapas</Title>
              
              {selectedStep ? (
                <form onSubmit={stepForm.onSubmit(handleSaveStep)}>
                  <Stack>
                    <Textarea
                      label="Mensagem"
                      placeholder="Digite a mensagem para esta etapa"
                      minRows={3}
                      required
                      {...stepForm.getInputProps('message')}
                    />
                    
                    <Select
                      label="Tipo de Entrada"
                      data={[
                        { value: 'none', label: 'Nenhum (Apenas opções)' },
                        { value: 'text', label: 'Entrada de Texto' },
                        { value: 'email', label: 'Entrada de E-mail' },
                        { value: 'phone', label: 'Entrada de Telefone' },
                        { value: 'select', label: 'Menu Suspenso' },
                      ]}
                      {...stepForm.getInputProps('inputType')}
                    />
                    
                    {stepForm.values.inputType !== 'none' && (
                      <>
                        <TextInput
                          label="Texto de Exemplo"
                          placeholder="Digite o texto de exemplo para o campo"
                          {...stepForm.getInputProps('inputPlaceholder')}
                        />
                      </>
                    )}
                    
                    <Divider label="Opções de Resposta" labelPosition="center" />
                    
                    <Stack gap="xs">
                      {stepForm.values.options.map((option, index) => (
                        <Card key={option.id} p="xs" withBorder>
                          <Group align="flex-start">
                            <TextInput
                              label={`Opção ${index + 1}`}
                              placeholder="Texto da opção"
                              required
                              style={{ flex: 1 }}
                              value={option.text}
                              onChange={(e) => handleUpdateOption(option.id, 'text', e.target.value)}
                            />
                            
                            <Select
                              label="Próxima Etapa"
                              data={config.steps.map(step => ({
                                value: step.id,
                                label: `${step.message.substring(0, 30)}${step.message.length > 30 ? '...' : ''}`,
                              }))}
                              style={{ flex: 1 }}
                              value={option.nextStepId}
                              onChange={(value) => handleUpdateOption(option.id, 'nextStepId', value || '')}
                            />
                            
                            <ActionIcon 
                              color="red" 
                              variant="subtle"
                              mt={24}
                              onClick={() => handleDeleteOption(option.id)}
                            >
                              <IconTrash size={16} />
                            </ActionIcon>
                          </Group>
                        </Card>
                      ))}
                      
                      <Button 
                        variant="light" 
                        leftSection={<IconPlus size={16} />}
                        onClick={handleAddOption}
                      >
                        Adicionar Opção
                      </Button>
                    </Stack>
                    
                    <Group justify="flex-end" mt="md">
                      <Button 
                        type="submit" 
                        leftSection={<IconDeviceFloppy size={16} />}
                      >
                        Salvar Etapa
                      </Button>
                    </Group>
                  </Stack>
                </form>
              ) : (
                <Text c="dimmed" ta="center" mt="xl">
                  Selecione uma etapa da lista ou crie uma nova para editar
                </Text>
              )}
            </Paper>
          </Group>
        </Tabs.Panel>

        <Tabs.Panel value="preview" pt="xs">
          <Paper p="md" withBorder shadow="xs" mt="md" style={{ height: 'calc(100vh - 220px)' }}>
            <Group justify="center" mb="md">
              <Button 
                variant="light" 
                leftSection={<IconRefresh size={16} />}
                component="a"
                href="/dashboard"
                target="_blank"
              >
                Abrir Pré-visualização do Chat
              </Button>
            </Group>
            
            <Text ta="center" c="dimmed">
              Clique no botão acima para abrir o chatbot em uma nova aba e visualizar suas alterações
            </Text>
          </Paper>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
