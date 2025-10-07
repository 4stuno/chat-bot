'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  TextInput, 
  PasswordInput, 
  Button, 
  Title, 
  Text, 
  Paper, 
  Container, 
  Group, 
  SegmentedControl,
  Stack,
  rem
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconAt, IconLock, IconUser, IconBuildingSkyscraper } from '@tabler/icons-react';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types/auth';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm({
    initialValues: {
      email: '',
      password: '',
      role: 'visitor' as UserRole,
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'E-mail inválido'),
      password: (value) => (value.length >= 6 ? null : 'A senha deve ter pelo menos 6 caracteres'),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    setIsLoading(true);
    try {
      await login(values);
      router.push('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container size={420} my={40}>
      <Title ta="center" fw={900}>
        Chatbot de Onboarding
      </Title>
      <Text c="dimmed" size="sm" ta="center" mt={5}>
        Digite suas credenciais para continuar
      </Text>

      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <SegmentedControl
              fullWidth
              data={[
                {
                  value: 'visitor',
                  label: (
                    <Group gap={10}>
                      <IconUser style={{ width: rem(16), height: rem(16) }} />
                      <span>Visitante</span>
                    </Group>
                  ),
                },
                {
                  value: 'hr',
                  label: (
                    <Group gap={10}>
                      <IconBuildingSkyscraper style={{ width: rem(16), height: rem(16) }} />
                      <span>RH</span>
                    </Group>
                  ),
                },
              ]}
              {...form.getInputProps('role')}
            />

            <TextInput
              required
              label="E-mail"
              placeholder="seu@email.com"
              leftSection={<IconAt style={{ width: rem(16), height: rem(16) }} />}
              {...form.getInputProps('email')}
            />

            <PasswordInput
              required
              label="Senha"
              placeholder="Sua senha"
              leftSection={<IconLock style={{ width: rem(16), height: rem(16) }} />}
              {...form.getInputProps('password')}
            />
          </Stack>

          <Group justify="space-between" mt="lg">
            <Text size="xs" c="dimmed">
              Contas de demonstração:
              <br />
              visitor@example.com / password
              <br />
              hr@example.com / password
            </Text>
          </Group>

          <Button fullWidth mt="xl" type="submit" loading={isLoading}>
            Entrar
          </Button>
        </form>
      </Paper>
    </Container>
  );
}
