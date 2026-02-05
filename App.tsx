
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import TicketCard from './components/TicketCard';
import TicketForm from './components/TicketForm';
import TicketDetails from './components/TicketDetails';
import AdminDashboard from './components/AdminDashboard';
import { initialTickets, mockAgents } from './services/mockData';
import { Ticket, TicketStatus, TicketCategory, TicketPriority, Comment } from './types';
import { COLORS } from './constants';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<'customer' | 'admin'>('customer');
  const [activeTab, setActiveTab] = useState('overview');
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  // Auto-switch tabs when changing roles
  useEffect(() => {
    if (userRole === 'customer') {
      setActiveTab('overview');
    } else {
      setActiveTab('admin-dashboard');
    }
  }, [userRole]);

  const handleCreateTicket = (data: any) => {
    const newTicket: Ticket = {
      id: Math.random().toString(36).substr(2, 9),
      ticketNumber: `JAR-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: 'c1',
      customerName: 'فندق الرمال الذهبية',
      hotelName: 'الرمال الذهبية',
      subject: data.subject,
      description: data.description,
      category: data.category,
      priority: data.priority,
      status: TicketStatus.OPEN,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      comments: [],
      assignedAgent: mockAgents.find(a => a.specialty.includes(data.category))?.name || 'غير معين'
    };

    setTickets([newTicket, ...tickets]);
    setActiveTab('my-tickets');
  };

  const handleUpdateStatus = (id: string, status: TicketStatus) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t));
  };

  const handleAddComment = (id: string, message: string) => {
    // Fix: Map 'admin' userRole to 'agent' Comment role to resolve type mismatch
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      author: userRole === 'customer' ? 'مدير الفندق' : 'دعم جرس',
      role: userRole === 'customer' ? 'customer' : 'agent',
      message,
      timestamp: new Date().toISOString(),
    };

    setTickets(tickets.map(t => 
      t.id === id 
        ? { ...t, comments: [...t.comments, newComment], updatedAt: new Date().toISOString() } 
        : t
    ));
  };

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  return (
    <Layout 
      userRole={userRole} 
      setUserRole={setUserRole} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      {/* Customer Views */}
      {userRole === 'customer' && (
        <>
          {activeTab === 'overview' && (
            <div className="space-y-10">
              <div className="bg-[#2d50f2] rounded-[2.5rem] p-12 text-white shadow-2xl shadow-[#2d50f2]/20 relative overflow-hidden">
                <div className="relative z-10 max-w-xl text-right">
                  <h2 className="text-4xl font-extrabold mb-5 leading-tight">مركز الدعم الفني الذكي</h2>
                  <p className="text-blue-100 text-lg opacity-80 leading-relaxed mb-8">
                    نحن نراقب أداء فندقك على مدار الساعة. هل تود الإبلاغ عن مشكلة تقنية أو تحتاج تدريب لفريقك؟
                  </p>
                  <button 
                    onClick={() => setActiveTab('new-ticket')}
                    className="bg-white text-[#2d50f2] font-black py-4 px-10 rounded-2xl transition-all shadow-xl hover:scale-105 active:scale-95"
                  >
                    رفع بلاغ جديد الآن
                  </button>
                </div>
                {/* Abstract visual elements */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full translate-x-1/4 translate-y-1/4 blur-2xl"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div className="col-span-2">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold flex items-center gap-3 text-slate-800">
                        <span className="w-1.5 h-7 bg-[#2d50f2] rounded-full"></span>
                        بلاغاتك الأخيرة
                    </h3>
                    <button onClick={() => setActiveTab('my-tickets')} className="text-sm font-black text-[#2d50f2] hover:underline uppercase tracking-tighter">عرض كامل الأرشيف</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {tickets.slice(0, 4).map(ticket => (
                      <TicketCard 
                        key={ticket.id} 
                        ticket={ticket} 
                        onClick={() => { setSelectedTicketId(ticket.id); setActiveTab('ticket-details'); }} 
                      />
                    ))}
                    {tickets.length === 0 && (
                        <div className="col-span-2 py-12 bg-white border border-dashed border-gray-200 rounded-[2rem] flex flex-col items-center justify-center text-slate-400">
                            <p className="font-bold">لا توجد بلاغات نشطة حالياً</p>
                            <p className="text-xs">كل شيء يعمل بكفاءة!</p>
                        </div>
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-800">
                    <span className="w-1.5 h-7 bg-amber-500 rounded-full"></span>
                    تعلم استخدام جرس
                  </h3>
                  <div className="bg-white border border-gray-100 rounded-3xl p-8 space-y-6 shadow-sm">
                    <QuickLink label="إدارة الحجوزات" description="كيفية استقبال وتأكيد الحجوزات" />
                    <QuickLink label="إعدادات الضرائب" description="ربط النظام مع هيئة الزكاة" />
                    <QuickLink label="ربط القنوات" description="الربط مع Booking و Expedia" />
                    <div className="pt-4 mt-4 border-t border-gray-50">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">تحتاج دعم مباشر؟</span>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        </div>
                        <button className="w-full py-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs font-black hover:bg-emerald-100 transition-all flex items-center justify-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            تواصل عبر الواتساب
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'new-ticket' && (
            <TicketForm onSubmit={handleCreateTicket} onCancel={() => setActiveTab('overview')} />
          )}

          {activeTab === 'my-tickets' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
              {tickets.map(ticket => (
                <TicketCard 
                  key={ticket.id} 
                  ticket={ticket} 
                  onClick={() => { setSelectedTicketId(ticket.id); setActiveTab('ticket-details'); }} 
                />
              ))}
            </div>
          )}

          {/* Floating Action Button (FAB) for Quick Support */}
          {activeTab !== 'new-ticket' && activeTab !== 'ticket-details' && (
              <button 
                onClick={() => setActiveTab('new-ticket')}
                className="fixed bottom-8 left-8 w-16 h-16 bg-[#2d50f2] text-white rounded-full shadow-2xl shadow-[#2d50f2]/50 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group border-4 border-white"
              >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="absolute right-full mr-4 bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">بلاغ جديد سريع</span>
              </button>
          )}
        </>
      )}

      {/* Admin Views */}
      {userRole === 'admin' && (
        <>
          {activeTab === 'admin-dashboard' && (
            <AdminDashboard tickets={tickets} />
          )}

          {activeTab === 'admin-tickets' && (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-500">
               <div className="p-6 border-b bg-slate-50/50 flex justify-between items-center">
                <div className="flex gap-3">
                  <span className="text-xs bg-white border border-gray-200 px-4 py-2 rounded-xl cursor-pointer hover:bg-white shadow-sm font-bold text-[#2d50f2]">كل التذاكر</span>
                  <span className="text-xs bg-white/50 text-gray-400 border border-gray-100 px-4 py-2 rounded-xl cursor-pointer hover:bg-white font-bold">المفتوحة فقط</span>
                </div>
                <div className="relative">
                    <input type="text" placeholder="ابحث برقم التذكرة أو اسم الفندق..." className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs w-72 outline-none focus:ring-2 focus:ring-[#2d50f2]/20 transition-all font-bold" />
                </div>
              </div>
              <table className="w-full text-right">
                <thead className="bg-gray-50/50 border-b border-gray-100">
                  <tr>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-tighter">رقم البلاغ</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-tighter">العميل (الفندق)</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-tighter">موضوع البلاغ</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-tighter text-center">الأولوية</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase text-center">الحالة</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase">الوكيل المسؤول</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {tickets.map(ticket => (
                    <tr 
                      key={ticket.id} 
                      className="hover:bg-slate-50/80 cursor-pointer transition-colors group"
                      onClick={() => { setSelectedTicketId(ticket.id); setActiveTab('ticket-details'); }}
                    >
                      <td className="px-8 py-5 text-xs font-mono font-black text-slate-400 group-hover:text-[#2d50f2]">{ticket.ticketNumber}</td>
                      <td className="px-8 py-5 text-sm font-black text-slate-700">{ticket.hotelName}</td>
                      <td className="px-8 py-5 text-sm text-slate-500 max-w-xs truncate font-bold">{ticket.subject}</td>
                      <td className="px-8 py-5 text-sm text-center">
                        <span className={`inline-block px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                          ticket.priority === TicketPriority.URGENT ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                        }`}>{ticket.priority}</span>
                      </td>
                      <td className="px-8 py-5 text-sm text-center">
                         <span className={`px-3 py-1 rounded-lg text-[10px] font-black border ${
                            ticket.status === TicketStatus.OPEN ? 'bg-blue-50 border-blue-200 text-[#2d50f2]' : 'bg-gray-50 border-gray-200 text-gray-500'
                          }`}>{ticket.status}</span>
                      </td>
                      <td className="px-8 py-5 text-sm font-black text-slate-400">{ticket.assignedAgent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
               {mockAgents.map(agent => (
                 <div key={agent.id} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center text-center transition-all hover:shadow-md group">
                    <div className="w-20 h-20 bg-blue-50 border-2 border-white shadow-inner rounded-full flex items-center justify-center text-[#2d50f2] mb-5 font-black text-2xl group-hover:scale-110 transition-transform">
                      {agent.name[0]}
                    </div>
                    <h4 className="font-extrabold text-xl mb-1 text-slate-800">{agent.name}</h4>
                    <p className="text-xs font-black text-slate-400 mb-6 px-4 py-1.5 bg-slate-50 rounded-full">{agent.specialty.join(' / ')}</p>
                    <div className="w-full pt-6 border-t border-slate-50 flex justify-between items-center px-4">
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">تذاكر نشطة</span>
                       <span className="text-lg font-black text-[#2d50f2]">{agent.activeTickets}</span>
                    </div>
                 </div>
               ))}
            </div>
          )}
        </>
      )}

      {/* Shared Detail View */}
      {activeTab === 'ticket-details' && selectedTicket && (
        <TicketDetails 
          ticket={selectedTicket} 
          userRole={userRole}
          onUpdateStatus={(status) => handleUpdateStatus(selectedTicket.id, status)}
          onAddComment={(msg) => handleAddComment(selectedTicket.id, msg)}
          onBack={() => setActiveTab(userRole === 'customer' ? 'my-tickets' : 'admin-tickets')}
        />
      )}
    </Layout>
  );
};

const QuickLink = ({ label, description }: { label: string, description: string }) => (
  <button className="w-full text-right p-4 rounded-2xl hover:bg-[#2d50f2]/5 transition-all border border-transparent hover:border-[#2d50f2]/10 group">
    <div className="flex justify-between items-center mb-1">
      <span className="font-black text-slate-700 group-hover:text-[#2d50f2] transition-colors text-sm">{label}</span>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300 group-hover:text-[#2d50f2] group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
      </svg>
    </div>
    <p className="text-[10px] text-slate-400 font-black uppercase tracking-tighter">{description}</p>
  </button>
);

export default App;
