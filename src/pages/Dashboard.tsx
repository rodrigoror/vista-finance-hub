
import Sidebar from '@/components/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MessageSquare,
  Calendar,
  Globe
} from 'lucide-react';

const Dashboard = () => {
  const monthlyData = [
    { month: 'Jan', receita: 120000, clientes: 45, lucro: 25000 },
    { month: 'Fev', receita: 135000, clientes: 52, lucro: 28000 },
    { month: 'Mar', receita: 148000, clientes: 58, lucro: 32000 },
    { month: 'Abr', receita: 162000, clientes: 64, lucro: 35000 },
    { month: 'Mai', receita: 180000, clientes: 72, lucro: 40000 },
    { month: 'Jun', receita: 195000, clientes: 78, lucro: 45000 },
  ];

  const portfolioData = [
    { name: 'Ações', value: 35, color: '#2563eb' },
    { name: 'Bonds', value: 25, color: '#f59e0b' },
    { name: 'Imóveis', value: 20, color: '#10b981' },
    { name: 'Commodities', value: 12, color: '#ef4444' },
    { name: 'Outros', value: 8, color: '#8b5cf6' },
  ];

  const recentContacts = [
    {
      client: 'TechCorp Brasil',
      contact: 'Maria Silva',
      date: '2024-06-20',
      type: 'Reunião',
      status: 'Concluído'
    },
    {
      client: 'ExportMax Ltda',
      contact: 'João Santos',
      date: '2024-06-19',
      type: 'Ligação',
      status: 'Pendente'
    },
    {
      client: 'Global Industries',
      contact: 'Ana Costa',
      date: '2024-06-18',
      type: 'Email',
      status: 'Concluído'
    },
    {
      client: 'InnovaCorp',
      contact: 'Carlos Lima',
      date: '2024-06-17',
      type: 'Videoconferência',
      status: 'Agendado'
    }
  ];

  const kpiCards = [
    {
      title: 'Receita Total',
      value: 'R$ 1.2M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Clientes Ativos',
      value: '78',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'ROI Médio',
      value: '18.4%',
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      title: 'Operações Ativas',
      value: '156',
      change: '-3.2%',
      trend: 'down',
      icon: Activity,
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Visão geral dos principais indicadores</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="border-finance-blue text-finance-blue">
                <Calendar className="h-4 w-4 mr-2" />
                Relatório Mensal
              </Button>
              <Button className="bg-finance-blue hover:bg-finance-darkblue">
                <Globe className="h-4 w-4 mr-2" />
                Novo Cliente
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiCards.map((kpi, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
                      <div className="flex items-center mt-2">
                        {kpi.trend === 'up' ? (
                          <ArrowUpRight className="h-4 w-4 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-red-500" />
                        )}
                        <span className={`text-sm ml-1 ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {kpi.change}
                        </span>
                        <span className="text-sm text-gray-600 ml-1">vs mês anterior</span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-full bg-gray-50`}>
                      <kpi.icon className={`h-6 w-6 ${kpi.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Receita Mensal</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`R$ ${value.toLocaleString()}`, 'Receita']} />
                    <Legend />
                    <Bar dataKey="receita" fill="#2563eb" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Portfolio Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Distribuição do Portfólio</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={portfolioData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {portfolioData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Growth Trend */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Tendência de Crescimento</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="clientes" stroke="#2563eb" strokeWidth={2} />
                    <Line type="monotone" dataKey="lucro" stroke="#f59e0b" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Recent Contacts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Últimos Contatos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentContacts.map((contact, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-2 h-2 bg-finance-blue rounded-full mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {contact.client}
                        </p>
                        <p className="text-sm text-gray-600">{contact.contact}</p>
                        <div className="flex items-center mt-1 space-x-2">
                          <span className="text-xs text-gray-500">{contact.date}</span>
                          <Badge 
                            variant={contact.status === 'Concluído' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {contact.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Ver Todos os Contatos
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
