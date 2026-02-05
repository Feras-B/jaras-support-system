
import React, { useState } from 'react';
import { Ticket, TicketStatus, Comment } from '../types';

interface Props {
  ticket: Ticket;
  onUpdateStatus: (status: TicketStatus) => void;
  onAddComment: (message: string) => void;
  onBack: () => void;
  userRole: 'customer' | 'admin';
}

const TicketDetails: React.FC<Props> = ({ ticket, onUpdateStatus, onAddComment, onBack, userRole }) => {
  const [newComment, setNewComment] = useState('');
  const [isAiDrafting, setIsAiDrafting] = useState(false);

  const handleSend = () => {
    if (newComment.trim()) {
      onAddComment(newComment);
      setNewComment('');
    }
  };

  const generateAiReply = () => {
    setIsAiDrafting(true);
    // Mocking AI response generation
    setTimeout(() => {
        let reply = "";
        if (ticket.category === 'تكامل قنوات الحجز') {
            reply = "أهلاً بك، قمنا بفحص الربط مع Booking.com وتبين وجود تحديث في الـ API الخاص بهم. تم تحديث الإعدادات في حسابكم، يرجى المحاولة الآن وإفادتنا بالنتيجة.";
        } else if (ticket.category === 'مشكلة تقنية') {
            reply = "تم استلام ملاحظتكم بخصوص النظام. فريقنا التقني يعمل على الإصلاح حالياً، وسنقوم بإشعاركم فور الانتهاء. شكراً لصبركم.";
        } else {
            reply = "أهلاً بك، نشكرك على تواصلك مع دعم جرس. نحن نراجع بلاغك الآن وسنقوم بالرد عليك في أقرب وقت ممكن.";
        }
        setNewComment(reply);
        setIsAiDrafting(false);
    }, 1200);
  };

  const statusSteps = [
    { label: 'تم الاستلام', active: true, done: true },
    { label: 'قيد المعالجة', active: ticket.status !== TicketStatus.OPEN, done: [TicketStatus.IN_PROGRESS, TicketStatus.WAITING, TicketStatus.CLOSED].includes(ticket.status) },
    { label: 'بانتظار الرد', active: ticket.status === TicketStatus.WAITING, done: ticket.status === TicketStatus.CLOSED },
    { label: 'تم الحل', active: ticket.status === TicketStatus.CLOSED, done: ticket.status === TicketStatus.CLOSED },
  ];

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-full space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="group flex items-center text-slate-400 hover:text-[#2d50f2] font-bold text-sm transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          العودة للقائمة
        </button>
        <div className="flex items-center space-x-reverse space-x-4">
          {userRole === 'admin' && (
            <div className="flex items-center bg-white border border-gray-200 rounded-xl px-4 py-2 shadow-sm">
                <span className="text-[10px] font-bold text-slate-400 ml-3 uppercase">تحديث:</span>
                <select 
                className="bg-transparent text-xs font-black text-[#2d50f2] outline-none cursor-pointer"
                value={ticket.status}
                onChange={(e) => onUpdateStatus(e.target.value as TicketStatus)}
                >
                {Object.values(TicketStatus).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
          )}
          <span className="text-xs font-mono bg-slate-100 px-4 py-2 rounded-xl text-slate-500 font-bold border border-slate-200">
            {ticket.ticketNumber}
          </span>
        </div>
      </div>

      {/* Visual Tracking Stepper */}
      <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center relative">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
              {statusSteps.map((step, idx) => (
                  <div key={idx} className="relative z-10 flex flex-col items-center bg-white px-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                          step.done ? 'bg-[#2d50f2] border-blue-100 text-white' : 
                          step.active ? 'bg-white border-[#2d50f2] text-[#2d50f2] shadow-lg' : 'bg-white border-slate-100 text-slate-200'
                      }`}>
                          {step.done ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                          ) : <span className="text-xs font-black">{idx + 1}</span>}
                      </div>
                      <span className={`mt-2 text-[10px] font-black uppercase tracking-tighter ${step.active || step.done ? 'text-slate-800' : 'text-slate-300'}`}>
                          {step.label}
                      </span>
                  </div>
              ))}
          </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-gray-100 overflow-hidden flex flex-col flex-1">
        <div className="p-10 border-b border-gray-50 bg-gradient-to-br from-slate-50/50 to-white">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-3xl font-black text-slate-800 leading-tight">{ticket.subject}</h2>
            <div className="flex flex-col items-end">
                <span className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase border mb-2 ${
                ticket.status === TicketStatus.OPEN ? 'bg-blue-50 text-[#2d50f2] border-blue-100' : 
                ticket.status === TicketStatus.CLOSED ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                }`}>
                {ticket.status}
                </span>
                <span className="text-[10px] font-black text-slate-300 uppercase">الأولوية: {ticket.priority}</span>
            </div>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg mb-8 whitespace-pre-wrap font-medium">{ticket.description}</p>
          <div className="flex flex-wrap gap-4">
            <InfoChip label="التصنيف" value={ticket.category} />
            <InfoChip label="الوكيل" value={ticket.assignedAgent || 'جاري التعيين...'} />
            <InfoChip label="الموعد" value={new Date(ticket.createdAt).toLocaleDateString('ar-SA')} />
          </div>
        </div>

        {/* Comments Stream */}
        <div className="flex-1 overflow-y-auto p-10 bg-slate-50/30 space-y-8">
          {ticket.comments.map((comment) => (
            <div key={comment.id} className={`flex ${comment.role === 'customer' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] group`}>
                <div className={`flex items-center mb-2 px-1 ${comment.role === 'customer' ? 'justify-end' : 'justify-start'}`}>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mx-2">
                        {new Date(comment.timestamp).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${comment.role === 'customer' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 bg-slate-100'}`}>{comment.author}</span>
                </div>
                <div className={`rounded-3xl p-5 shadow-md border transition-transform hover:scale-[1.01] ${
                  comment.role === 'customer' 
                    ? 'bg-[#2d50f2] text-white rounded-tl-none border-[#2d50f2] shadow-[#2d50f2]/10' 
                    : 'bg-white text-slate-700 rounded-tr-none border-gray-100'
                }`}>
                  <p className="text-sm leading-relaxed font-bold">{comment.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-8 bg-white border-t border-gray-100">
          {userRole === 'admin' && (
            <div className="flex mb-4">
                <button 
                  onClick={generateAiReply}
                  disabled={isAiDrafting}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#2d50f2] rounded-xl text-xs font-black border border-blue-100 hover:bg-blue-100 transition-all disabled:opacity-50"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${isAiDrafting ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    {isAiDrafting ? 'جاري صياغة الرد...' : 'اقتراح رد ذكي'}
                </button>
            </div>
          )}
          <div className="flex items-end space-x-reverse space-x-5">
            <textarea
              rows={2}
              className="flex-1 bg-slate-50 border border-gray-200 rounded-[1.5rem] px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-[#2d50f2]/5 focus:border-[#2d50f2]/30 outline-none resize-none transition-all placeholder:text-slate-300"
              placeholder="اكتب رسالتك هنا..."
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <button 
              onClick={handleSend}
              className="bg-[#2d50f2] hover:bg-[#1e40af] text-white w-14 h-14 flex items-center justify-center rounded-2xl shadow-2xl shadow-[#2d50f2]/30 transition-all active:scale-90 hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoChip = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm min-w-[140px]">
    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</span>
    <span className="text-sm font-black text-[#2d50f2] truncate">{value}</span>
  </div>
);

const Icons = {
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default TicketDetails;
