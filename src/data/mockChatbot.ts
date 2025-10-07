import { ChatbotConfig } from '@/types/chat';

export const defaultChatbotConfig: ChatbotConfig = {
  id: 'default-chatbot',
  name: 'Assistente de Integração',
  welcomeMessage: 'Olá! Bem-vindo à nossa empresa. Estou aqui para ajudá-lo com o processo de integração. Sobre o que você gostaria de saber?',
  steps: [
    {
      id: 'welcome',
      order: 0,
      message: 'Olá! Bem-vindo à nossa empresa. Estou aqui para ajudá-lo com o processo de integração. Sobre o que você gostaria de saber?',
      options: [
        { id: 'opt-1', text: 'Informações da Empresa', nextStepId: 'company-info' },
        { id: 'opt-2', text: 'Políticas de RH', nextStepId: 'hr-policies' },
        { id: 'opt-3', text: 'Configuração de TI', nextStepId: 'it-setup' },
        { id: 'opt-4', text: 'Benefícios', nextStepId: 'benefits' }
      ],
      inputType: 'none',
    },
    {
      id: 'company-info',
      order: 1,
      message: 'Nossa empresa foi fundada em 2010 e cresceu para mais de 500 funcionários em todo o mundo. Somos especializados em soluções de software inovadoras para clientes corporativos. Gostaria de saber mais sobre nossa cultura organizacional ou sobre nossa estrutura organizacional?',
      options: [
        { id: 'opt-5', text: 'Cultura Organizacional', nextStepId: 'company-culture' },
        { id: 'opt-6', text: 'Estrutura Organizacional', nextStepId: 'org-structure' },
        { id: 'opt-7', text: 'Voltar', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'company-culture',
      order: 2,
      message: 'Temos orgulho de uma cultura colaborativa e inovadora. Valorizamos o equilíbrio entre vida pessoal e profissional, o aprendizado contínuo e a diversidade. Promovemos regularmente eventos de integração e incentivamos todos a compartilharem suas ideias. Gostaria de saber sobre nossos valores fundamentais?',
      options: [
        { id: 'opt-8', text: 'Valores Fundamentais', nextStepId: 'core-values' },
        { id: 'opt-9', text: 'Voltar', nextStepId: 'company-info' },
        { id: 'opt-10', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'core-values',
      order: 3,
      message: 'Nossos valores fundamentais são: 1. Inovação - buscamos constantemente novas e melhores formas de resolver problemas. 2. Integridade - somos honestos e transparentes em todas as nossas ações. 3. Colaboração - acreditamos que os melhores resultados vêm do trabalho em equipe. 4. Excelência - buscamos a mais alta qualidade em tudo o que fazemos.',
      options: [
        { id: 'opt-11', text: 'Voltar', nextStepId: 'company-culture' },
        { id: 'opt-12', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'org-structure',
      order: 4,
      message: 'Nossa empresa é organizada em vários departamentos: Engenharia, Produto, Marketing, Vendas, RH e Finanças. Cada departamento possui um vice-presidente (VP) que se reporta ao CEO. As equipes dentro dos departamentos são lideradas por gerentes que se reportam aos seus respectivos VPs.',
      options: [
        { id: 'opt-13', text: 'Voltar', nextStepId: 'company-info' },
        { id: 'opt-14', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'hr-policies',
      order: 5,
      message: 'Nossas políticas de RH abrangem vários aspectos do seu emprego. Sobre qual política específica você gostaria de saber mais?',
      options: [
        { id: 'opt-15', text: 'Horário de Trabalho', nextStepId: 'working-hours' },
        { id: 'opt-16', text: 'Política de Férias', nextStepId: 'leave-policy' },
        { id: 'opt-17', text: 'Código de Conduta', nextStepId: 'code-of-conduct' },
        { id: 'opt-18', text: 'Voltar', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'working-hours',
      order: 6,
      message: 'Nosso horário padrão de trabalho é das 9h às 17h, de segunda a sexta-feira. Oferecemos horários flexíveis, permitindo começar entre 8h e 10h e encerrar entre 16h e 18h, desde que as 8 horas diárias sejam cumpridas. Opções de trabalho remoto estão disponíveis conforme a política da sua equipe.',
      options: [
        { id: 'opt-19', text: 'Voltar', nextStepId: 'hr-policies' },
        { id: 'opt-20', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'leave-policy',
      order: 7,
      message: 'Você tem direito a 20 dias de férias remuneradas por ano, além dos feriados oficiais. Licença médica é concedida conforme necessário, mediante atestado para ausências superiores a 3 dias consecutivos. A licença parental segue a legislação local, com benefícios adicionais da empresa. Solicitações de férias devem ser feitas com pelo menos 2 semanas de antecedência pelo portal de RH.',
      options: [
        { id: 'opt-21', text: 'Voltar', nextStepId: 'hr-policies' },
        { id: 'opt-22', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'code-of-conduct',
      order: 8,
      message: 'Nosso código de conduta enfatiza respeito, integridade e profissionalismo. Temos tolerância zero para discriminação, assédio ou comportamento antiético. Todos os colaboradores devem manter a confidencialidade das informações da empresa e evitar conflitos de interesse. O código completo está disponível no manual do colaborador.',
      options: [
        { id: 'opt-23', text: 'Voltar', nextStepId: 'hr-policies' },
        { id: 'opt-24', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'it-setup',
      order: 9,
      message: 'Para a configuração de TI, você deve ter recebido seu notebook corporativo e suas credenciais de acesso. Que tipo de informação de TI você precisa?',
      options: [
        { id: 'opt-25', text: 'Configuração de E-mail', nextStepId: 'email-setup' },
        { id: 'opt-26', text: 'Acesso a Softwares', nextStepId: 'software-access' },
        { id: 'opt-27', text: 'Suporte de TI', nextStepId: 'it-support' },
        { id: 'opt-28', text: 'Voltar', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'email-setup',
      order: 10,
      message: 'Seu e-mail corporativo já deve estar configurado. Você pode acessá-lo pelo Microsoft Outlook ou via webmail em mail.company.com. Seu endereço é seu.nome@company.com e a senha inicial foi enviada para seu e-mail pessoal. Caso tenha problemas, entre em contato com o suporte de TI.',
      options: [
        { id: 'opt-29', text: 'Voltar', nextStepId: 'it-setup' },
        { id: 'opt-30', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'software-access',
      order: 11,
      message: 'Você deve ter acesso às nossas principais ferramentas: Slack (comunicação), Google Workspace (produtividade) e aplicativos internos da empresa. Softwares adicionais podem ser solicitados pelo portal de TI, com prazo de 1 a 2 dias úteis para aprovação e instalação.',
      options: [
        { id: 'opt-31', text: 'Voltar', nextStepId: 'it-setup' },
        { id: 'opt-32', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'it-support',
      order: 12,
      message: 'O suporte de TI está disponível de segunda a sexta, das 8h às 18h. Você pode entrar em contato pelo e-mail suporte@company.com ou pelo ramal 1234. Para emergências fora do horário comercial, ligue na linha de plantão pelo ramal 5678.',
      options: [
        { id: 'opt-33', text: 'Voltar', nextStepId: 'it-setup' },
        { id: 'opt-34', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'benefits',
      order: 13,
      message: 'Oferecemos um pacote de benefícios completo. Sobre qual benefício você gostaria de saber mais?',
      options: [
        { id: 'opt-35', text: 'Plano de Saúde', nextStepId: 'health-insurance' },
        { id: 'opt-36', text: 'Plano de Aposentadoria', nextStepId: 'retirement-plan' },
        { id: 'opt-37', text: 'Outros Benefícios', nextStepId: 'other-benefits' },
        { id: 'opt-38', text: 'Voltar', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'health-insurance',
      order: 14,
      message: 'Oferecemos um plano de saúde completo pela BlueCross, cobrindo assistência médica, odontológica e oftalmológica. A cobertura começa no seu primeiro dia de trabalho. Você pode adicionar dependentes durante o período de inscrição. O portal de RH possui detalhes sobre as opções e como registrar reembolsos.',
      options: [
        { id: 'opt-39', text: 'Voltar', nextStepId: 'benefits' },
        { id: 'opt-40', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'retirement-plan',
      order: 15,
      message: 'Oferecemos um plano de aposentadoria 401(k) com contrapartida da empresa de até 5% do seu salário. Você se torna elegível após 3 meses de trabalho. O plano é administrado pela Fidelity, com várias opções de investimento. As informações de inscrição serão enviadas assim que você se tornar elegível.',
      options: [
        { id: 'opt-41', text: 'Voltar', nextStepId: 'benefits' },
        { id: 'opt-42', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    },
    {
      id: 'other-benefits',
      order: 16,
      message: 'Benefícios adicionais incluem: 1. Orçamento anual de R$2.000 para desenvolvimento profissional. 2. Reembolso de academia de até R$250 por mês. 3. Recursos de saúde mental e aconselhamento psicológico. 4. Benefícios de transporte público. 5. Contas flexíveis para despesas médicas e dependentes.',
      options: [
        { id: 'opt-43', text: 'Voltar', nextStepId: 'benefits' },
        { id: 'opt-44', text: 'Menu Principal', nextStepId: 'welcome' }
      ],
      inputType: 'none',
    }
  ]
};
