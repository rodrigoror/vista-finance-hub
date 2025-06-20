
import { Button } from '@/components/ui/button';
import { Calendar, Globe } from 'lucide-react';

const DashboardHeader = () => {
  return (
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
  );
};

export default DashboardHeader;
