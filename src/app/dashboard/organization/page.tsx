'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Title, 
  Text, 
  Stack, 
  Group, 
  Button, 
  TextInput, 
  Textarea,
  Paper,
  SimpleGrid,
  Card,
  Image,
  FileInput,
  ColorInput,
  ActionIcon,
  Tabs
} from '@mantine/core';
import { 
  IconDeviceFloppy, 
  IconUpload,
  IconBuildingSkyscraper,
  IconUsers,
  IconBrandSlack,
  IconMail
} from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import { useAuth } from '@/contexts/AuthContext';
import { notifications } from '@mantine/notifications';

// Mock organization data
const mockOrganization = {
  name: 'Acme Corporation',
  logo: 'https://placehold.co/400x200?text=Company+Logo',
  primaryColor: '#2563eb',
  secondaryColor: '#4ade80',
  description: 'Acme Corporation is a leading provider of innovative solutions for businesses worldwide. Founded in 2010, we have grown to serve over 1000 clients across 30 countries.',
  contactEmail: 'contact@acmecorp.com',
  contactPhone: '+1 (555) 123-4567',
  address: '123 Business Ave, Suite 100, San Francisco, CA 94107',
  socialLinks: {
    website: 'https://acmecorp.com',
    linkedin: 'https://linkedin.com/company/acmecorp',
    twitter: 'https://twitter.com/acmecorp',
  },
  departments: [
    { id: '1', name: 'Engineering', headCount: 45 },
    { id: '2', name: 'Marketing', headCount: 12 },
    { id: '3', name: 'Sales', headCount: 18 },
    { id: '4', name: 'Human Resources', headCount: 8 },
    { id: '5', name: 'Finance', headCount: 6 },
    { id: '6', name: 'Product', headCount: 15 },
  ]
};

export default function OrganizationPage() {
  const { authState } = useAuth();
  const router = useRouter();
  const [organization, setOrganization] = useState(mockOrganization);
  const [activeTab, setActiveTab] = useState<string | null>('profile');
  
  const form = useForm({
    initialValues: {
      name: organization.name,
      logo: null as File | null,
      primaryColor: organization.primaryColor,
      secondaryColor: organization.secondaryColor,
      description: organization.description,
      contactEmail: organization.contactEmail,
      contactPhone: organization.contactPhone,
      address: organization.address,
      website: organization.socialLinks.website,
      linkedin: organization.socialLinks.linkedin,
      twitter: organization.socialLinks.twitter,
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

  if (!authState.user || authState.user.role !== 'hr') {
    return null;
  }

  const handleSaveProfile = (values: typeof form.values) => {
    // In a real app, you would send this to an API
    setOrganization({
      ...organization,
      name: values.name,
      // logo would be handled with file upload
      primaryColor: values.primaryColor,
      secondaryColor: values.secondaryColor,
      description: values.description,
      contactEmail: values.contactEmail,
      contactPhone: values.contactPhone,
      address: values.address,
      socialLinks: {
        website: values.website,
        linkedin: values.linkedin,
        twitter: values.twitter,
      },
    });
    
    notifications.show({
      title: 'Perfil salvo',
      message: 'O perfil da organização foi atualizado',
      color: 'green',
    });
  };

  return (
    <Stack h="calc(100vh - 120px)" gap="md" p="md">
      <Group justify="space-between" align="center">
        <div>
          <Title order={2}>Organização</Title>
          <Text c="dimmed" size="sm">
            Gerencie o perfil da sua organização
          </Text>
        </div>
      </Group>

      <Tabs value={activeTab} onChange={setActiveTab}>
        <Tabs.List>
          <Tabs.Tab value="profile" leftSection={<IconBuildingSkyscraper size={16} />}>
            Perfil da Empresa
          </Tabs.Tab>
          <Tabs.Tab value="departments" leftSection={<IconUsers size={16} />}>
            Departamentos
          </Tabs.Tab>
          <Tabs.Tab value="integrations" leftSection={<IconBrandSlack size={16} />}>
            Integrações
          </Tabs.Tab>
          <Tabs.Tab value="communications" leftSection={<IconMail size={16} />}>
            Comunicações
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="profile" pt="xs">
          <form onSubmit={form.onSubmit(handleSaveProfile)}>
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md" mt="md">
              <Paper p="md" withBorder shadow="xs">
                <Stack>
                  <TextInput
                    label="Nome da Organização"
                    placeholder="Digite o nome da organização"
                    required
                    {...form.getInputProps('name')}
                  />
                  
                  <Group grow align="flex-start">
                    <ColorInput
                      label="Cor Primária"
                      format="hex"
                      swatches={['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe']}
                      {...form.getInputProps('primaryColor')}
                    />
                    
                    <ColorInput
                      label="Cor Secundária"
                      format="hex"
                      swatches={['#4ade80', '#34d399', '#10b981', '#059669', '#047857']}
                      {...form.getInputProps('secondaryColor')}
                    />
                  </Group>
                  
                  <Textarea
                    label="Descrição"
                    placeholder="Digite a descrição da organização"
                    minRows={4}
                    {...form.getInputProps('description')}
                  />
                </Stack>
              </Paper>
              
              <Paper p="md" withBorder shadow="xs">
                <Stack>
                  <Text fw={500} mb="xs">Logo da Organização</Text>
                  <Card withBorder p="xs">
                    <Card.Section>
                      <Image
                        src={organization.logo}
                        height={150}
                        alt="Logo da organização"
                      />
                    </Card.Section>
                  </Card>
                  
                  <FileInput
                    placeholder="Enviar novo logo"
                    accept="image/png,image/jpeg,image/svg+xml"
                    leftSection={<IconUpload size={16} />}
                    {...form.getInputProps('logo')}
                  />
                  
                  <Text size="xs" c="dimmed">
                    Tamanho recomendado: 400x200px. Tamanho máximo: 2MB.
                  </Text>
                </Stack>
              </Paper>
              
              <Paper p="md" withBorder shadow="xs">
                <Stack>
                  <Title order={5}>Informações de Contato</Title>
                  
                  <TextInput
                    label="E-mail"
                    placeholder="contato@organizacao.com"
                    {...form.getInputProps('contactEmail')}
                  />
                  
                  <TextInput
                    label="Telefone"
                    placeholder="+55 (11) 99999-9999"
                    {...form.getInputProps('contactPhone')}
                  />
                  
                  <Textarea
                    label="Endereço"
                    placeholder="Endereço da organização"
                    minRows={2}
                    {...form.getInputProps('address')}
                  />
                </Stack>
              </Paper>
              
              <Paper p="md" withBorder shadow="xs">
                <Stack>
                  <Title order={5}>Redes Sociais</Title>
                  
                  <TextInput
                    label="Website"
                    placeholder="https://organizacao.com.br"
                    {...form.getInputProps('website')}
                  />
                  
                  <TextInput
                    label="LinkedIn"
                    placeholder="https://linkedin.com/company/organizacao"
                    {...form.getInputProps('linkedin')}
                  />
                  
                  <TextInput
                    label="Twitter"
                    placeholder="https://twitter.com/organizacao"
                    {...form.getInputProps('twitter')}
                  />
                </Stack>
              </Paper>
            </SimpleGrid>
            
            <Group justify="flex-end" mt="xl">
              <Button 
                type="submit" 
                leftSection={<IconDeviceFloppy size={16} />}
              >
                Salvar Alterações
              </Button>
            </Group>
          </form>
        </Tabs.Panel>

        <Tabs.Panel value="departments" pt="xs">
          <Paper p="md" withBorder shadow="xs" mt="md">
            <Group justify="space-between" mb="md">
              <Title order={4}>Departamentos</Title>
              <Button size="xs" leftSection={<IconUpload size={16} />}>
                Adicionar Departamento
              </Button>
            </Group>
            
            <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
              {organization.departments.map((dept) => (
                <Card key={dept.id} withBorder shadow="sm" padding="lg">
                  <Group justify="space-between" mb="xs">
                    <Text fw={500}>{dept.name}</Text>
                    <ActionIcon variant="subtle" color="gray">
                      <IconDeviceFloppy size={16} />
                    </ActionIcon>
                  </Group>
                  
                  <Text size="sm" c="dimmed">
                    Funcionários: {dept.headCount}
                  </Text>
                </Card>
              ))}
            </SimpleGrid>
          </Paper>
        </Tabs.Panel>

        <Tabs.Panel value="integrations" pt="xs">
          <Paper p="md" withBorder shadow="xs" mt="md">
            <Title order={4} mb="md">Integrações</Title>
            <Text c="dimmed">
              Conecte sua organização com outras ferramentas e serviços.
              Este recurso estará disponível em breve.
            </Text>
          </Paper>
        </Tabs.Panel>

        <Tabs.Panel value="communications" pt="xs">
          <Paper p="md" withBorder shadow="xs" mt="md">
            <Title order={4} mb="md">Comunicações</Title>
            <Text c="dimmed">
              Configure modelos de e-mail e configurações de notificação.
              Este recurso estará disponível em breve.
            </Text>
          </Paper>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
