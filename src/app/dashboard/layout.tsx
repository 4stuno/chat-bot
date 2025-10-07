'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  AppShell, 
  Burger, 
  Group, 
  UnstyledButton, 
  Text, 
  Avatar, 
  Menu, 
  rem, 
  NavLink,
  Title,
  Divider,
  Stack,
  Box,
  useMantineTheme,
  Loader
} from '@mantine/core';
import { 
  IconLogout, 
  IconUser, 
  IconMessage, 
  IconSettings, 
  IconChevronRight,
  IconBuildingSkyscraper
} from '@tabler/icons-react';
import { useAuth } from '@/contexts/AuthContext';
import { ChatbotProvider } from '@/contexts/ChatbotContext';
import { useResponsive } from '@/hooks/useResponsive';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { authState, logout } = useAuth();
  const theme = useMantineTheme();
  const { isMobile } = useResponsive();
  
  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push('/login');
    }
  }, [authState.isAuthenticated, router]);
  
  // Close mobile navbar when navigating
  useEffect(() => {
    if (isMobile) {
      setOpened(false);
    }
  }, [pathname, isMobile]);
  
  // Implementar indicador de carregamento manual
  const handleNavigation = (path: string) => {
    setIsLoading(true);
    router.push(path);
    // Simular tempo de carregamento para melhor UX
    setTimeout(() => setIsLoading(false), 500);
  };
  
  if (!authState.user) {
    return null;
  }
  
  const isHR = authState.user.role === 'hr';
  
  const handleLogout = () => {
    setIsLoading(true);
    logout();
    router.push('/login');
  };

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ 
        width: { base: 270, md: 300 }, 
        breakpoint: 'sm', 
        collapsed: { mobile: !opened },
      }}
      padding={{ base: 'xs', sm: 'md' }}
    >
      <AppShell.Header>
        <Group h="100%" px={{ base: 'xs', sm: 'md' }} justify="space-between">
          <Group>
            <Burger 
              opened={opened} 
              onClick={() => setOpened((o) => !o)} 
              hiddenFrom="sm" 
              size="sm" 
              color={theme.colors.blue[6]}
            />
            <Box visibleFrom="xs">
              <Title order={3}>Chatbot de Onboarding</Title>
            </Box>
            <Box hiddenFrom="xs">
              <Title order={4}>Onboarding</Title>
            </Box>
          </Group>
          
          <Menu position="bottom-end" withArrow shadow="md">
            <Menu.Target>
              <UnstyledButton>
                <Group gap={7}>
                  <Avatar 
                    size={34} 
                    color={isHR ? "blue" : "green"}
                    radius="xl"
                  >
                    {authState.user.name.charAt(0)}
                  </Avatar>
                  <Box visibleFrom="xs" style={{ flex: 1 }}>
                    <Text size="sm" fw={500}>
                      {authState.user.name}
                    </Text>
                    <Text c="dimmed" size="xs">
                      {authState.user.role === 'hr' ? 'Gerente de Recursos Humanos' : 'Visitante'}
                    </Text>
                  </Box>
                </Group>
              </UnstyledButton>
            </Menu.Target>
            
            <Menu.Dropdown>
              <Menu.Label>{authState.user.name}</Menu.Label>
              <Menu.Item
                leftSection={<IconLogout style={{ width: rem(14), height: rem(14) }} />}
                onClick={handleLogout}
              >
                Sair
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </AppShell.Header>
      
      <AppShell.Navbar p={{ base: 'xs', sm: 'md' }}>
        <Stack gap="xs">
          <NavLink
            label="Chat"
            leftSection={<IconMessage size="1.2rem" stroke={1.5} />}
            rightSection={<IconChevronRight size="0.8rem" stroke={1.5} />}
            active={pathname === '/dashboard' || pathname === '/dashboard/chat'}
            onClick={() => handleNavigation('/dashboard')}
          />
          
          {isHR && (
            <>
              <Divider my="sm" />
              <Text size="xs" fw={500} c="dimmed" mb="xs">GERENCIAMENTO DE RH</Text>
              <NavLink
                label="Configuração do Chatbot"
                leftSection={<IconSettings size="1.2rem" stroke={1.5} />}
                rightSection={<IconChevronRight size="0.8rem" stroke={1.5} />}
                active={pathname === '/dashboard/config'}
                onClick={() => handleNavigation('/dashboard/config')}
              />
              <NavLink
                label="Usuários"
                leftSection={<IconUser size="1.2rem" stroke={1.5} />}
                rightSection={<IconChevronRight size="0.8rem" stroke={1.5} />}
                active={pathname === '/dashboard/users'}
                onClick={() => handleNavigation('/dashboard/users')}
              />
              <NavLink
                label="Organização"
                leftSection={<IconBuildingSkyscraper size="1.2rem" stroke={1.5} />}
                rightSection={<IconChevronRight size="0.8rem" stroke={1.5} />}
                active={pathname === '/dashboard/organization'}
                onClick={() => handleNavigation('/dashboard/organization')}
              />
            </>
          )}
        </Stack>
      </AppShell.Navbar>
      
      <AppShell.Main>
        <ChatbotProvider>
          {isLoading ? (
            <Box style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 120px)' }}>
              <Loader size="xl" />
            </Box>
          ) : (
            children
          )}
        </ChatbotProvider>
      </AppShell.Main>
    </AppShell>
  );
}
