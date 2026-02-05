
import { Ticket, TicketStatus, TicketPriority, TicketCategory, SupportAgent } from '../types';

export const mockAgents: SupportAgent[] = [
  { id: '1', name: 'أحمد علي', specialty: [TicketCategory.TECHNICAL, TicketCategory.INTEGRATION], activeTickets: 2 },
  { id: '2', name: 'سارة خالد', specialty: [TicketCategory.FINANCIAL, TicketCategory.TRAINING], activeTickets: 1 },
  { id: '3', name: 'عمر حسن', specialty: [TicketCategory.FEATURE, TicketCategory.TECHNICAL], activeTickets: 0 },
];

export const initialTickets: Ticket[] = [
  {
    id: 't1',
    ticketNumber: 'JAR-1001',
    customerId: 'c1',
    customerName: 'فندق الرمال الذهبية',
    hotelName: 'الرمال الذهبية',
    subject: 'مشكلة في مزامنة الأسعار مع Booking.com',
    description: 'الأسعار في نظام جرس تختلف عن المعروض في بوكينج، يرجى المراجعة.',
    category: TicketCategory.INTEGRATION,
    priority: TicketPriority.URGENT,
    status: TicketStatus.OPEN,
    assignedAgent: 'أحمد علي',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [
      { id: 'comm1', author: 'مدير الفندق', role: 'customer', message: 'نحتاج حلاً سريعاً لارتباطنا بموسم سياحي.', timestamp: new Date(Date.now() - 3600000).toISOString() }
    ],
  },
  {
    id: 't2',
    ticketNumber: 'JAR-1002',
    customerId: 'c2',
    customerName: 'أجنحة السلام',
    hotelName: 'أجنحة السلام الفندقية',
    subject: 'طلب تدريب للموظفين الجدد',
    description: 'لدينا 3 موظفين جدد في الاستقبال ونريد تحديد موعد لتدريبهم على النظام.',
    category: TicketCategory.TRAINING,
    priority: TicketPriority.MEDIUM,
    status: TicketStatus.IN_PROGRESS,
    assignedAgent: 'سارة خالد',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 43200000).toISOString(),
    comments: [
      { id: 'comm2', author: 'سارة خالد', role: 'agent', message: 'تم استلام الطلب، جاري التنسيق مع فريق التدريب.', timestamp: new Date(Date.now() - 43200000).toISOString() }
    ],
  }
];
