
import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'pt-BR' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  'pt-BR': {
    // Header
    'header.home': 'Início',
    'header.about': 'Sobre',
    'header.services': 'Serviços',
    'header.contact': 'Contato',
    'header.clientArea': 'Área do Cliente',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.overview': 'Visão geral dos principais indicadores',
    'dashboard.monthlyReport': 'Relatório Mensal',
    'dashboard.newClient': 'Novo Cliente',
    'dashboard.totalRevenue': 'Receita Total',
    'dashboard.activeClients': 'Clientes Ativos',
    'dashboard.averageRoi': 'ROI Médio',
    'dashboard.activeOperations': 'Operações Ativas',
    'dashboard.monthlyRevenue': 'Receita Mensal',
    'dashboard.portfolioDistribution': 'Distribuição do Portfólio',
    'dashboard.growthTrend': 'Tendência de Crescimento',
    'dashboard.recentContacts': 'Últimos Contatos',
    'dashboard.viewAllContacts': 'Ver Todos os Contatos',
    'dashboard.vsPreviousMonth': 'vs mês anterior',
    
    // Clients
    'clients.title': 'Clientes',
    'clients.subtitle': 'Gerencie sua carteira de clientes',
    'clients.newClient': 'Novo Cliente',
    'clients.totalClients': 'Total de Clientes',
    'clients.totalBilling': 'Faturamento Total',
    'clients.totalAssets': 'Patrimônio Total',
    'clients.clientsList': 'Lista de Clientes',
    'clients.id': 'ID',
    'clients.name': 'Nome',
    'clients.billing': 'Faturamento',
    'clients.portfolioPosition': 'Posição da Carteira',
    'clients.products': 'Produtos',
    'clients.actions': 'Ações',
    'clients.totalProducts': 'produtos',
    
    // Create Client Modal
    'createClient.title': 'Novo Cliente',
    'createClient.subtitle': 'Preencha os dados do novo cliente',
    'createClient.name': 'Nome',
    'createClient.namePlaceholder': 'Digite o nome do cliente',
    'createClient.email': 'Email',
    'createClient.emailPlaceholder': 'Digite o email do cliente',
    'createClient.phone': 'Telefone',
    'createClient.phonePlaceholder': 'Digite o telefone do cliente',
    'createClient.billing': 'Faturamento (R$)',
    'createClient.portfolioPosition': 'Posição da Carteira (R$)',
    'createClient.productsPurchased': 'Produtos Comprados',
    'createClient.cancel': 'Cancelar',
    'createClient.create': 'Criar Cliente',
    
    // Delete confirmation
    'delete.title': 'Confirmar Exclusão',
    'delete.message': 'Tem certeza que deseja excluir o cliente',
    'delete.undoWarning': 'Esta ação não pode ser desfeita.',
    'delete.cancel': 'Cancelar',
    'delete.confirm': 'Excluir',
    
    // Toast messages
    'toast.clientCreated': 'Cliente criado',
    'toast.clientCreatedDesc': 'O cliente foi criado com sucesso.',
    'toast.clientUpdated': 'Cliente atualizado',
    'toast.clientUpdatedDesc': 'As informações do cliente foram atualizadas com sucesso.',
    'toast.clientDeleted': 'Cliente deletado',
    'toast.clientDeletedDesc': 'O cliente foi removido com sucesso.',
    
    // Common
    'common.revenue': 'Receita',
    'common.clients': 'clientes',
    'common.profit': 'lucro',
    'common.completed': 'Concluído',
    'common.pending': 'Pendente',
    'common.scheduled': 'Agendado',
    'common.meeting': 'Reunião',
    'common.call': 'Ligação',
    'common.email': 'Email',
    'common.videoconference': 'Videoconferência',
    'common.total': 'Total',
    
    // Portfolio items
    'portfolio.stocks': 'Ações',
    'portfolio.bonds': 'Bonds',
    'portfolio.realestate': 'Imóveis',
    'portfolio.commodities': 'Commodities',
    'portfolio.others': 'Outros',
  },
  'en': {
    // Header
    'header.home': 'Home',
    'header.about': 'About',
    'header.services': 'Services',
    'header.contact': 'Contact',
    'header.clientArea': 'Client Area',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.overview': 'Overview of key indicators',
    'dashboard.monthlyReport': 'Monthly Report',
    'dashboard.newClient': 'New Client',
    'dashboard.totalRevenue': 'Total Revenue',
    'dashboard.activeClients': 'Active Clients',
    'dashboard.averageRoi': 'Average ROI',
    'dashboard.activeOperations': 'Active Operations',
    'dashboard.monthlyRevenue': 'Monthly Revenue',
    'dashboard.portfolioDistribution': 'Portfolio Distribution',
    'dashboard.growthTrend': 'Growth Trend',
    'dashboard.recentContacts': 'Recent Contacts',
    'dashboard.viewAllContacts': 'View All Contacts',
    'dashboard.vsPreviousMonth': 'vs previous month',
    
    // Clients
    'clients.title': 'Clients',
    'clients.subtitle': 'Manage your client portfolio',
    'clients.newClient': 'New Client',
    'clients.totalClients': 'Total Clients',
    'clients.totalBilling': 'Total Billing',
    'clients.totalAssets': 'Total Assets',
    'clients.clientsList': 'Client List',
    'clients.id': 'ID',
    'clients.name': 'Name',
    'clients.billing': 'Billing',
    'clients.portfolioPosition': 'Portfolio Position',
    'clients.products': 'Products',
    'clients.actions': 'Actions',
    'clients.totalProducts': 'products',
    
    // Create Client Modal
    'createClient.title': 'New Client',
    'createClient.subtitle': 'Fill in the new client data',
    'createClient.name': 'Name',
    'createClient.namePlaceholder': 'Enter client name',
    'createClient.email': 'Email',
    'createClient.emailPlaceholder': 'Enter client email',
    'createClient.phone': 'Phone',
    'createClient.phonePlaceholder': 'Enter client phone',
    'createClient.billing': 'Billing ($)',
    'createClient.portfolioPosition': 'Portfolio Position ($)',
    'createClient.productsPurchased': 'Products Purchased',
    'createClient.cancel': 'Cancel',
    'createClient.create': 'Create Client',
    
    // Delete confirmation
    'delete.title': 'Confirm Deletion',
    'delete.message': 'Are you sure you want to delete the client',
    'delete.undoWarning': 'This action cannot be undone.',
    'delete.cancel': 'Cancel',
    'delete.confirm': 'Delete',
    
    // Toast messages
    'toast.clientCreated': 'Client created',
    'toast.clientCreatedDesc': 'The client was created successfully.',
    'toast.clientUpdated': 'Client updated',
    'toast.clientUpdatedDesc': 'Client information was updated successfully.',
    'toast.clientDeleted': 'Client deleted',
    'toast.clientDeletedDesc': 'The client was removed successfully.',
    
    // Common
    'common.revenue': 'Revenue',
    'common.clients': 'clients',
    'common.profit': 'profit',
    'common.completed': 'Completed',
    'common.pending': 'Pending',
    'common.scheduled': 'Scheduled',
    'common.meeting': 'Meeting',
    'common.call': 'Call',
    'common.email': 'Email',
    'common.videoconference': 'Video Conference',
    'common.total': 'Total',
    
    // Portfolio items
    'portfolio.stocks': 'Stocks',
    'portfolio.bonds': 'Bonds',
    'portfolio.realestate': 'Real Estate',
    'portfolio.commodities': 'Commodities',
    'portfolio.others': 'Others',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('pt-BR');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
