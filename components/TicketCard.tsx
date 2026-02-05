
import React from 'react';
import { Ticket, TicketStatus, TicketPriority } from '../types';

interface Props {
  ticket: Ticket;
  onClick: () => void;
}

const TicketCard: React.FC<Props> = ({ ticket, onClick }) => {
  const getStatusColor = (status: TicketStatus) => {
    switch (status) {
      case TicketStatus.OPEN: return 'bg-blue-100 text-blue-700 border-blue-200';
      case TicketStatus.IN_PROGRESS: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case TicketStatus.WAITING: return 'bg-orange-100 text-orange-700 border-orange-200';
      case TicketStatus.CLOSED: return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: TicketPriority) => {
    switch (priority) {
      case TicketPriority.URGENT: return 'text-red-600';
      case TicketPriority.MEDIUM: return 'text-orange-600';
      case TicketPriority.LOW: return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer relative group overflow-hidden"
    >
      <div className={`absolute top-0 right-0 h-full w-1 ${getPriorityColor(ticket.priority).replace('text-', 'bg-')}`}></div>
      
      <div className="flex justify-between items-start mb-3">
        <span className="text-xs font-mono text-gray-500">{ticket.ticketNumber}</span>
        <span className={`text-xs px-2.5 py-1 rounded-full border ${getStatusColor(ticket.status)}`}>
          {ticket.status}
        </span>
      </div>
      
      <h3 className="font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">{ticket.subject}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">{ticket.description}</p>
      
      <div className="flex justify-between items-center text-xs text-gray-400 mt-auto border-t border-gray-50 pt-3">
        <div className="flex items-center">
          <span className={`w-2 h-2 rounded-full mr-2 ${getPriorityColor(ticket.priority).replace('text-', 'bg-')}`}></span>
          <span className="mr-1">{ticket.priority}</span>
        </div>
        <span>{new Date(ticket.createdAt).toLocaleDateString('ar-SA')}</span>
      </div>
    </div>
  );
};

export default TicketCard;
