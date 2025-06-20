
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageSquare } from 'lucide-react';

interface Contact {
  client: string;
  contact: string;
  date: string;
  type: string;
  status: string;
}

const RecentContacts = () => {
  const recentContacts: Contact[] = [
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

  return (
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
  );
};

export default RecentContacts;
