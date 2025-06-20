
import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Building2 className="h-8 w-8 text-finance-blue" />
              <span className="text-xl font-bold">FinanceGlobal</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Soluções financeiras internacionais para empresas que buscam crescimento 
              sustentável e assessoria especializada em mercados globais.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-finance-blue" />
                <span className="text-gray-300">contato@financeglobal.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-finance-blue" />
                <span className="text-gray-300">+55 (11) 9999-9999</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-finance-blue" />
                <span className="text-gray-300">São Paulo, Brasil</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-finance-blue transition-colors">Sobre Nós</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-finance-blue transition-colors">Serviços</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-finance-blue transition-colors">Contato</Link></li>
              <li><Link to="/dashboard" className="text-gray-300 hover:text-finance-blue transition-colors">Área do Cliente</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li className="text-gray-300">Assessoria Financeira</li>
              <li className="text-gray-300">Gestão de Investimentos</li>
              <li className="text-gray-300">Consultoria Empresarial</li>
              <li className="text-gray-300">Análise de Mercado</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 FinanceGlobal. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
