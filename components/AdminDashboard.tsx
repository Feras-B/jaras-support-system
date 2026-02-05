
import React from 'react';
import { Ticket, TicketStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface Props {
  tickets: Ticket[];
}

const AdminDashboard: React.FC<Props> = ({ tickets }) => {
  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === TicketStatus.OPEN).length,
    inProgress: tickets.filter(t => t.status === TicketStatus.IN_PROGRESS).length,
    slaCompliance: '94%',
    avgResponseTime: '24 دقيقة'
  };

  const categoryData = [
    { name: 'تقنية', value: tickets.filter(t => t.category === 'مشكلة تقنية').length },
    { name: 'مالية', value: tickets.filter(t => t.category === 'استفسار مالي').length },
    { name: 'تدريب', value: tickets.filter(t => t.category === 'طلب تدريب').length },
    { name: 'تكامل', value: tickets.filter(t => t.category === 'تكامل قنوات الحجز').length },
    { name: 'تطوير', value: tickets.filter(t => t.category === 'اقتراح تطوير').length },
  ];

  const COLORS = ['#2d50f2', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* AI Smart Summary */}
      <div className="bg-gradient-to-r from-[#2d50f2] to-blue-600 rounded-[2rem] p-8 text-white shadow-xl shadow-blue-200/50">
        <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            </div>
            <h3 className="text-xl font-black uppercase tracking-tighter">ملخص جرس الذكي (AI Insight)</h3>
        </div>
        <p className="text-blue-50 font-bold leading-relaxed max-w-3xl">
            "يلاحظ الذكاء الاصطناعي ارتفاعاً بنسبة 15% في بلاغات 'تكامل قنوات الحجز' خلال الـ 24 ساعة الماضية، معظمها يتعلق بـ Booking.com. نقترح مراجعة استقرار الـ API الخاص بالمزود أو تحديث دليل الاستخدام السريع للعملاء."
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="إجمالي التذاكر" value={stats.total} color="blue" />
        <StatCard label="تذاكر مفتوحة" value={stats.open} color="amber" />
        <StatCard label="الالتزام بـ SLA" value={stats.slaCompliance} color="emerald" />
        <StatCard label="متوسط الاستجابة" value={stats.avgResponseTime} color="indigo" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Chart */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <h3 className="text-lg font-black mb-8 text-slate-800 uppercase tracking-tighter">توزيع الضغط حسب القسم</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12, fontWeight: 'bold', fill: '#94a3b8'}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={20}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Predictions */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <h3 className="text-lg font-black mb-6 text-slate-800 uppercase tracking-tighter">توقعات الذكاء الاصطناعي للأسبوع القادم</h3>
          <div className="space-y-6">
             <PredictionRow label="توقعات حجم البلاغات" value="+5%" trend="up" description="بسبب موسم العطلات القادم" />
             <PredictionRow label="كفاءة فريق الدعم" value="98%" trend="stable" description="ثبات في سرعة الاستجابة" />
             <PredictionRow label="تذاكر متوقع حلها آلياً" value="22%" trend="up" description="بناءً على تحديثات البوت الجديد" />
          </div>
        </div>
      </div>

      {/* Agents Performance */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter">أداء فريق العمل</h3>
          <button className="text-xs font-black text-[#2d50f2] bg-blue-50 px-4 py-2 rounded-xl">تحميل تقرير كامل</button>
        </div>
        <table className="w-full text-right">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-tighter">الموظف</th>
              <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-tighter">التخصص الأساسي</th>
              <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-tighter text-center">التذاكر النشطة</th>
              <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-tighter text-center">تقييم العملاء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {[
              { name: 'أحمد علي', specialty: 'تقني / تكامل', active: 5, rating: '4.8/5' },
              { name: 'سارة خالد', specialty: 'مالي / تدريب', active: 2, rating: '4.9/5' },
              { name: 'عمر حسن', specialty: 'تطوير / تقني', active: 3, rating: '4.7/5' },
            ].map((agent, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5 text-sm font-black text-slate-800">{agent.name}</td>
                <td className="px-8 py-5 text-xs font-bold text-slate-400">{agent.specialty}</td>
                <td className="px-8 py-5 text-sm font-black text-center text-[#2d50f2]">{agent.active}</td>
                <td className="px-8 py-5 text-sm font-black text-center text-emerald-600">{agent.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, color }: { label: string, value: string | number, color: string }) => {
  const colorMap: any = {
    blue: 'border-blue-500 text-[#2d50f2]',
    amber: 'border-amber-500 text-amber-600',
    emerald: 'border-emerald-500 text-emerald-600',
    indigo: 'border-indigo-500 text-indigo-600',
  };
  return (
    <div className={`bg-white p-8 rounded-[2rem] shadow-sm border-r-8 ${colorMap[color]}`}>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <h4 className="text-3xl font-black">{value}</h4>
    </div>
  );
};

const PredictionRow = ({ label, value, trend, description }: { label: string, value: string, trend: 'up' | 'down' | 'stable', description: string }) => (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-gray-100">
        <div className="flex flex-col">
            <span className="text-xs font-black text-slate-800">{label}</span>
            <span className="text-[10px] font-bold text-slate-400">{description}</span>
        </div>
        <div className="flex items-center gap-3">
            <span className={`text-sm font-black ${trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-blue-600'}`}>
                {value}
            </span>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${trend === 'up' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
            </div>
        </div>
    </div>
);

export default AdminDashboard;
