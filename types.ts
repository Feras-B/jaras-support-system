
export enum TicketStatus {
  OPEN = 'مفتوحة',
  IN_PROGRESS = 'قيد المعالجة',
  WAITING = 'بانتظار العميل',
  CLOSED = 'مغلقة'
}

export enum TicketPriority {
  URGENT = 'عاجل',
  MEDIUM = 'متوسط',
  LOW = 'منخفض'
}

export enum TicketCategory {
  TECHNICAL = 'مشكلة تقنية',
  FINANCIAL = 'استفسار مالي',
  TRAINING = 'طلب تدريب',
  INTEGRATION = 'تكامل قنوات الحجز',
  FEATURE = 'اقتراح تطوير'
}

export interface Comment {
  id: string;
  author: string;
  role: 'customer' | 'agent';
  message: string;
  timestamp: string;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  customerId: string;
  customerName: string;
  hotelName: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  assignedAgent?: string;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
  responseTime?: number; // in minutes
}

export interface SupportAgent {
  id: string;
  name: string;
  specialty: TicketCategory[];
  activeTickets: number;
}
