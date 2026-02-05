
import React, { useState, useEffect } from 'react';
import { TicketCategory, TicketPriority } from '../types';

interface Props {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

const TicketForm: React.FC<Props> = ({ onSubmit, onCancel }) => {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TicketCategory | ''>('');
  const [priority, setPriority] = useState(TicketPriority.MEDIUM);
  const [aiTip, setAiTip] = useState<{title: string, content: string} | null>(null);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Advanced AI Mock Logic: Providing open suggestions and guidance
  useEffect(() => {
    if (description.length > 5) {
      setIsAiThinking(true);
      const timer = setTimeout(() => {
        if (description.includes('سعر') || description.includes('بوكينج') || description.includes('قنوات')) {
          setCategory(TicketCategory.INTEGRATION);
          setAiTip({
            title: "نصيحة ذكية بخصوص الربط:",
            content: "يبدو أنك تواجه مشكلة في مزامنة الأسعار. هل قمت بالتأكد من تفعيل خاصية 'Auto-sync' في إعدادات القنوات؟ غالباً ما يتم حل هذه المشكلة بإعادة تنشيط الربط."
          });
        } else if (description.includes('تدريب') || description.includes('تعلم') || description.includes('موظف')) {
          setCategory(TicketCategory.TRAINING);
          setAiTip({
            title: "مساعدة في التدريب:",
            content: "نحن هنا لتمكين فريقك! هل تود تحديد موعد لجلسة زووم جماعية أم تفضل الحصول على روابط الفيديوهات التعليمية المحدثة؟"
          });
        } else if (description.includes('مالي') || description.includes('فاتورة') || description.includes('عمولة')) {
          setCategory(TicketCategory.FINANCIAL);
          setAiTip({
            title: "تنبيه مالي:",
            content: "للمسائل المالية المتعلقة بالفواتير، يرجى إرفاق صورة من الحوالة أو الفاتورة المعنية لنسرع عملية المطابقة لك."
          });
        } else if (description.includes('بطء') || description.includes('تعليق') || description.includes('توقف')) {
          setCategory(TicketCategory.TECHNICAL);
          setAiTip({
            title: "تحليل تقني سريع:",
            content: "نظامنا يشير إلى استقرار السيرفرات حالياً. جرب تحديث الصفحة (Refresh) أو مسح الـ Cache في المتصفح، قد يحل هذا المشكلة فوراً."
          });
        } else {
          setCategory(TicketCategory.FEATURE);
          setAiTip({
            title: "اقتراحك يهمنا:",
            content: "شكراً لمشاركتنا أفكارك! فريق التطوير يراجع هذه الاقتراحات أسبوعياً لبناء جرس بشكل أفضل."
          });
        }
        setIsAiThinking(false);
      }, 600);
      return () => clearTimeout(timer);
    } else {
      setAiTip(null);
      setCategory('');
    }
  }, [description]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      subject: description.length > 0 ? description.split('.')[0].substring(0, 50) : "بلاغ جديد",
      description: description || "لا يوجد وصف إضافي",
      category: category || TicketCategory.TECHNICAL,
      priority,
    });
  };

  return (
    <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-gray-100 max-w-3xl mx-auto animate-in fade-in zoom-in duration-300">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-2xl mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2d50f2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-3xl font-black text-slate-800 mb-2">أخبرنا بما يحدث.. نحن نسمعك</h3>
        <p className="text-slate-400 font-bold">اكتب أي شيء يدور في ذهنك، وسنكون معك فوراً</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="relative group">
          <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 px-1">ما هي المشكلة أو الطلب؟</label>
          <textarea
            autoFocus
            rows={5}
            className="w-full px-8 py-6 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-[#2d50f2]/30 focus:bg-white focus:ring-8 focus:ring-[#2d50f2]/5 outline-none resize-none transition-all text-xl font-bold placeholder:text-slate-300"
            placeholder="اكتب هنا ما يواجهك..."
            value={description}
            onChange={e => setDescription(e.target.value)}
          ></textarea>
          
          {isAiThinking && (
            <div className="absolute top-12 left-6">
               <div className="flex gap-1">
                 <div className="w-1.5 h-1.5 bg-[#2d50f2] rounded-full animate-bounce"></div>
                 <div className="w-1.5 h-1.5 bg-[#2d50f2] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                 <div className="w-1.5 h-1.5 bg-[#2d50f2] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
               </div>
            </div>
          )}
        </div>

        {/* Dynamic AI Open Suggestions */}
        {aiTip && (
          <div className="bg-blue-50/50 border border-blue-100 rounded-[2rem] p-6 animate-in slide-in-from-top-2 duration-500">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                 <span className="text-xl">💡</span>
              </div>
              <div className="flex-1">
                <h4 className="text-[#2d50f2] font-black text-sm mb-1">{aiTip.title}</h4>
                <p className="text-slate-600 text-sm font-bold leading-relaxed">{aiTip.content}</p>
                <div className="mt-3 flex gap-2">
                    <span className="px-3 py-1 bg-white border border-blue-100 rounded-lg text-[10px] font-black text-blue-500 uppercase">
                        تصنيف مقترح: {category}
                    </span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-4 duration-500">
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 px-1">التصنيف (اختياري)</label>
            <select
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-gray-100 font-bold text-sm text-slate-700 outline-none focus:border-[#2d50f2] transition-all"
              value={category}
              onChange={e => setCategory(e.target.value as TicketCategory)}
            >
              <option value="">تلقائي</option>
              {Object.values(TicketCategory).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 px-1">الأولوية</label>
            <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-gray-100">
              {Object.values(TicketPriority).map(prio => (
                <button
                  key={prio}
                  type="button"
                  onClick={() => setPriority(prio)}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all ${
                    priority === prio 
                      ? 'bg-white text-[#2d50f2] shadow-md' 
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {prio}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col items-center gap-6">
          <button
            type="submit"
            className="w-full py-6 rounded-[2.5rem] font-black text-xl transition-all shadow-2xl flex items-center justify-center gap-3 bg-[#2d50f2] text-white hover:scale-[1.02] active:scale-95 shadow-blue-900/10"
          >
            إرسال البلاغ الآن
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-black text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            إلغاء والعودة
          </button>
        </div>
      </form>
    </div>
  );
};

export default TicketForm;
