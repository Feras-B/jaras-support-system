
import React from 'react';
import { Icons, COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  userRole: 'customer' | 'admin';
  activeTab: string;
  setActiveTab: (tab: string) => void;
  setUserRole: (role: 'customer' | 'admin') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, userRole, activeTab, setActiveTab, setUserRole }) => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0a0f2b] text-white flex flex-col shadow-xl">
        <div className="p-8 text-center border-b border-slate-800/50">
          <div className="flex items-center justify-center space-x-reverse space-x-2">
            <h1 className="text-3xl font-bold tracking-wider text-white">جَرس</h1>
            <div className="w-2 h-2 rounded-full bg-[#2d50f2]"></div>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-semibold opacity-60">نظام إدارة البلاغات</p>
        </div>
        
        <nav className="flex-1 mt-6 px-4 space-y-2">
          {userRole === 'customer' ? (
            <>
              <SidebarItem 
                icon={<Icons.Dashboard />} 
                label="نظرة عامة" 
                active={activeTab === 'overview'} 
                onClick={() => setActiveTab('overview')} 
              />
              <SidebarItem 
                icon={<Icons.Plus />} 
                label="بلاغ جديد" 
                active={activeTab === 'new-ticket'} 
                onClick={() => setActiveTab('new-ticket')} 
              />
              <SidebarItem 
                icon={<Icons.Tickets />} 
                label="بلاغاتي" 
                active={activeTab === 'my-tickets'} 
                onClick={() => setActiveTab('my-tickets')} 
              />
            </>
          ) : (
            <>
              <SidebarItem 
                icon={<Icons.Analytics />} 
                label="التقارير و SLA" 
                active={activeTab === 'admin-dashboard'} 
                onClick={() => setActiveTab('admin-dashboard')} 
              />
              <SidebarItem 
                icon={<Icons.Tickets />} 
                label="إدارة التذاكر" 
                active={activeTab === 'admin-tickets'} 
                onClick={() => setActiveTab('admin-tickets')} 
              />
              <SidebarItem 
                icon={<Icons.User />} 
                label="الفريق" 
                active={activeTab === 'team'} 
                onClick={() => setActiveTab('team')} 
              />
            </>
          )}
        </nav>

        <div className="p-4 border-t border-slate-800/50">
           <button 
            onClick={() => setUserRole(userRole === 'customer' ? 'admin' : 'customer')}
            className="w-full py-2.5 px-4 bg-slate-800/50 hover:bg-[#2d50f2]/20 hover:text-white hover:border-[#2d50f2] rounded-xl text-xs transition-all duration-200 border border-slate-700 font-bold"
          >
            تبديل إلى {userRole === 'customer' ? 'فريق الدعم' : 'لوحة العميل'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white h-20 shadow-sm flex items-center justify-between px-10 z-10 border-b border-gray-100">
          <h2 className="text-xl font-bold text-slate-800">
            {activeTab === 'overview' && 'نظرة عامة'}
            {activeTab === 'new-ticket' && 'فتح بلاغ جديد'}
            {activeTab === 'my-tickets' && 'قائمة البلاغات'}
            {activeTab === 'admin-dashboard' && 'لوحة أداء فريق الدعم'}
            {activeTab === 'admin-tickets' && 'مركز التحكم بالتذاكر'}
            {activeTab === 'team' && 'إدارة الموظفين'}
            {activeTab === 'ticket-details' && 'تفاصيل البلاغ'}
          </h2>
          <div className="flex items-center space-x-reverse space-x-4">
            <div className="flex flex-col items-end">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">المستخدم الحالي</span>
                <span className="text-sm font-bold text-[#2d50f2]">
                {userRole === 'customer' ? 'فندق الرمال الذهبية' : 'مشرف النظام'}
                </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border border-gray-200">
                <Icons.User />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-10">
          {children}
        </div>
      </main>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-reverse space-x-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${
      active 
        ? 'bg-[#2d50f2] text-white shadow-xl shadow-[#2d50f2]/30 translate-x-1' 
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
    }`}
  >
    <span className={`${active ? 'text-white' : 'text-slate-500'}`}>{icon}</span>
    <span className="font-bold text-sm">{label}</span>
  </button>
);

export default Layout;
