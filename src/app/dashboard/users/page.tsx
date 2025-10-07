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
  Select,
  Paper,
  Table,
  ActionIcon,
  Modal,
  Badge,
  Menu,
  Pagination
} from '@mantine/core';
import { 
  IconPlus, 
  IconTrash, 
  IconEdit,
  IconSearch,
  IconDotsVertical,
  IconUserCheck,
  IconUserX
} from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import { useAuth } from '@/contexts/AuthContext';
import { notifications } from '@mantine/notifications';
import { v4 as uuidv4 } from 'uuid';
import { UserRole } from '@/types/auth';

// Mock users data
const mockUsers = [
  { id: '1', name: 'HR Admin', email: 'hr@example.com', role: 'hr' as UserRole, status: 'active' as const },
  { id: '2', name: 'Visitor User', email: 'visitor@example.com', role: 'visitor' as UserRole, status: 'active' as const },
  { id: '3', name: 'John Doe', email: 'john@example.com', role: 'visitor' as UserRole, status: 'pending' as const },
  { id: '4', name: 'Jane Smith', email: 'jane@example.com', role: 'visitor' as UserRole, status: 'active' as const },
  { id: '5', name: 'Robert Johnson', email: 'robert@example.com', role: 'hr' as UserRole, status: 'inactive' as const },
  { id: '6', name: 'Emily Davis', email: 'emily@example.com', role: 'visitor' as UserRole, status: 'active' as const },
  { id: '7', name: 'Michael Wilson', email: 'michael@example.com', role: 'visitor' as UserRole, status: 'pending' as const },
  { id: '8', name: 'Sarah Brown', email: 'sarah@example.com', role: 'visitor' as UserRole, status: 'active' as const },
];

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive' | 'pending';
}

export default function UsersPage() {
  const { authState } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 5;
  
  const form = useForm({
    initialValues: {
      id: '',
      name: '',
      email: '',
      role: 'visitor' as UserRole,
      status: 'active' as 'active' | 'inactive' | 'pending',
    },
    validate: {
      name: (value) => (value.length < 2 ? 'Name must be at least 2 characters' : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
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

  // Usar uma ref para evitar loop infinito
  const initialRender = useRef(true);
  
  useEffect(() => {
    // Pular a primeira renderização
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    
    if (editingUser) {
      form.setValues(editingUser);
    } else {
      // Apenas resetar quando realmente mudar para null
      if (editingUser === null) {
        form.reset();
      }
    }
  }, [editingUser]);

  if (!authState.user || authState.user.role !== 'hr') {
    return null;
  }

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const paginatedUsers = filteredUsers.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );
  
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleOpenModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
    } else {
      setEditingUser(null);
      form.reset();
    }
    setModalOpen(true);
  };

  const handleSubmit = (values: typeof form.values) => {
    if (editingUser) {
      // Update existing user
      setUsers(prev => 
        prev.map(user => user.id === editingUser.id ? { ...values } : user)
      );
      
      notifications.show({
        title: 'Usuário atualizado',
        message: `As informações de ${values.name} foram atualizadas`,
        color: 'green',
      });
    } else {
      // Add new user
      const newUser = {
        ...values,
        id: uuidv4(),
      };
      
      setUsers(prev => [...prev, newUser]);
      
      notifications.show({
        title: 'Usuário adicionado',
        message: `${newUser.name} foi adicionado ao sistema`,
        color: 'green',
      });
    }
    
    setModalOpen(false);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(user => user.id !== userId));
    
    notifications.show({
      title: 'Usuário excluído',
      message: 'O usuário foi removido do sistema',
      color: 'red',
    });
  };
  const handleUpdateStatus = (userId: string, status: 'active' | 'inactive' | 'pending') => {
    setUsers(prev => 
      prev.map(user => user.id === userId ? { ...user, status } : user)
    );
    
    const statusMessages: Record<string, string> = {
      active: 'ativado com sucesso',
      inactive: 'desativado com sucesso',
      pending: 'definido como pendente com sucesso',
    };
    
    notifications.show({
      title: 'Status atualizado',
      message: `O usuário foi ${statusMessages[status]}`,
      color: status === 'active' ? 'green' : status === 'inactive' ? 'red' : 'yellow',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge color="green">Ativo</Badge>;
      case 'inactive':
        return <Badge color="red">Inativo</Badge>;
      case 'pending':
        return <Badge color="yellow">Pendente</Badge>;
      default:
        return <Badge>Desconhecido</Badge>;
    }
  };

  return (
    <Stack h="calc(100vh - 120px)" gap="md" p="md">
      <Group justify="space-between" align="center">
        <div>
          <Title order={2}>Gerenciamento de Usuários</Title>
          <Text c="dimmed" size="sm">
            Gerencie usuários e seus acessos
          </Text>
        </div>
        
        <Button 
          leftSection={<IconPlus size={16} />}
          onClick={() => handleOpenModal()}
        >
          Adicionar Usuário
        </Button>
      </Group>

      <Paper p="md" withBorder shadow="xs">
        <Group mb="md">
          <TextInput
            placeholder="Buscar usuários..."
            leftSection={<IconSearch size={16} />}
            style={{ flex: 1 }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Group>
        
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Nome</Table.Th>
              <Table.Th>E-mail</Table.Th>
              <Table.Th>Função</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th style={{ width: 100 }}>Ações</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <Table.Tr key={user.id}>
                  <Table.Td>{user.name}</Table.Td>
                  <Table.Td>{user.email}</Table.Td>
                  <Table.Td>
                    <Badge color={user.role === 'hr' ? 'blue' : 'green'}>
                      {user.role === 'hr' ? 'RH' : 'Visitante'}
                    </Badge>
                  </Table.Td>
                  <Table.Td>{getStatusBadge(user.status)}</Table.Td>
                  <Table.Td>
                    <Group gap={5} justify="flex-end">
                      <Menu position="bottom-end" withArrow shadow="md">
                        <Menu.Target>
                          <ActionIcon variant="subtle">
                            <IconDotsVertical size={16} />
                          </ActionIcon>
                        </Menu.Target>
                        
                        <Menu.Dropdown>
                          <Menu.Item
                            leftSection={<IconEdit size={14} />}
                            onClick={() => handleOpenModal(user)}
                          >
                            Editar
                          </Menu.Item>
                          
                          {user.status !== 'active' && (
                            <Menu.Item
                              leftSection={<IconUserCheck size={14} />}
                              onClick={() => handleUpdateStatus(user.id, 'active')}
                            >
                              Ativar
                            </Menu.Item>
                          )}
                          
                          {user.status !== 'inactive' && (
                            <Menu.Item
                              leftSection={<IconUserX size={14} />}
                              onClick={() => handleUpdateStatus(user.id, 'inactive')}
                              color="red"
                            >
                              Desativar
                            </Menu.Item>
                          )}
                          
                          <Menu.Divider />
                          
                          <Menu.Item
                            leftSection={<IconTrash size={14} />}
                            onClick={() => handleDeleteUser(user.id)}
                            color="red"
                          >
                            Excluir
                          </Menu.Item>
                        </Menu.Dropdown>
                      </Menu>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))
            ) : (
              <Table.Tr>
                <Table.Td colSpan={5} style={{ textAlign: 'center' }}>
                  Nenhum usuário encontrado
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
        
        {totalPages > 1 && (
          <Group justify="center" mt="md">
            <Pagination 
              total={totalPages} 
              value={activePage} 
              onChange={setActivePage} 
            />
          </Group>
        )}
      </Paper>
      
      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingUser ? 'Editar Usuário' : 'Adicionar Novo Usuário'}
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              label="Nome"
              placeholder="Digite o nome do usuário"
              required
              {...form.getInputProps('name')}
            />
            
            <TextInput
              label="E-mail"
              placeholder="Digite o e-mail do usuário"
              required
              {...form.getInputProps('email')}
            />
            
            <Select
              label="Função"
              data={[
                { value: 'visitor', label: 'Visitante' },
                { value: 'hr', label: 'RH' },
              ]}
              required
              {...form.getInputProps('role')}
            />
            
            <Select
              label="Status"
              data={[
                { value: 'active', label: 'Ativo' },
                { value: 'inactive', label: 'Inativo' },
                { value: 'pending', label: 'Pendente' },
              ]}
              required
              {...form.getInputProps('status')}
            />
            
            <Group justify="flex-end" mt="md">
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">
                {editingUser ? 'Salvar Alterações' : 'Adicionar Usuário'}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </Stack>
  );
}
