
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  BarChart3,
  Building2,
  Users,
  MessageSquare,
  Settings,
  Home,
  TrendingUp,
  FileText,
  Bell,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
    { name: 'Clientes', href: '/dashboard/clients', icon: Users },
    { name: 'Últimos Contatos', href: '/dashboard/contacts', icon: MessageSquare },
    { name: 'Relatórios', href: '/dashboard/reports', icon: FileText },
    { name: 'Análises', href: '/dashboard/analytics', icon: TrendingUp },
    { name: 'Notificações', href: '/dashboard/notifications', icon: Bell },
    { name: 'Configurações', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className={cn(
      "bg-white border-r border-gray-200 h-screen transition-all duration-300 flex flex-col",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!collapsed && (
          <Link to="/dashboard" className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-finance-blue" />
            <span className="text-lg font-bold gradient-text">FinanceGlobal</span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5 text-gray-600" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={cn(
                    "flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-finance-blue text-white"
                      : "text-gray-700 hover:bg-gray-100 hover:text-finance-blue",
                    collapsed && "justify-center"
                  )}
                  title={collapsed ? item.name : undefined}
                >
                  <item.icon className={cn("h-5 w-5", !collapsed && "mr-3")} />
                  {!collapsed && <span>{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <Link
          to="/"
          className={cn(
            "flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-finance-blue transition-colors",
            collapsed && "justify-center"
          )}
          title={collapsed ? "Voltar ao Site" : undefined}
        >
          <Home className={cn("h-5 w-5", !collapsed && "mr-3")} />
          {!collapsed && <span>Voltar ao Site</span>}
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
