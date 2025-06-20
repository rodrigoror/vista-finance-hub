
import Sidebar from '@/components/Sidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import KpiCards from '@/components/dashboard/KpiCards';
import DashboardCharts from '@/components/dashboard/DashboardCharts';
import RecentContacts from '@/components/dashboard/RecentContacts';

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <DashboardHeader />

        <div className="p-6">
          <KpiCards />
          <DashboardCharts />
          <RecentContacts />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
