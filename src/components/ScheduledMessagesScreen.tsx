import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MoreVertical, X, Trash2, Clock, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';

export default function ScheduledMessagesScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-[#fef3c7] text-[#92400e]';
      case 'SENT':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'FAILED':
        return 'bg-[#fee2e2] text-[#991b1b]';
      case 'CANCELLED':
        return 'bg-[#f3f4f6] text-[#374151]';
      default:
        return 'bg-[#f3f4f6] text-[#374151]';
    }
  };

  const cancelMessage = (messageId: string) => {
    dispatch({
      type: 'UPDATE_SCHEDULED_MESSAGE',
      payload: {
        id: messageId,
        updates: { status: 'CANCELLED' },
      },
    });
    setActiveMenu(null);
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        title: 'Message Cancelled',
        message: 'Scheduled message has been cancelled',
        type: 'info',
      },
    });
  };

  const deleteMessage = (messageId: string) => {
    dispatch({ type: 'DELETE_SCHEDULED_MESSAGE', payload: messageId });
    setActiveMenu(null);
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        title: 'Message Deleted',
        message: 'Scheduled message has been deleted',
        type: 'info',
      },
    });
  };

  return (
    <div className="max-w-md mx-auto bg-[#111b21] min-h-screen">
      {/* Header */}
      <div className="bg-[#202c33] px-4 py-3 flex items-center">
        <button
          onClick={() => navigate('/whatsapp')}
          className="mr-3 p-1 hover:bg-[#2a3942] rounded-full"
        >
          <ArrowLeft size={20} className="text-[#8696a0]" />
        </button>
        <Calendar size={20} className="text-[#00a884] mr-3" />
        <h1 className="text-white text-xl font-medium">Scheduled Messages</h1>
      </div>

      {/* Messages List */}
      <div className="p-4">
        {state.scheduledMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96 text-[#8696a0]">
            <Calendar size={64} className="mb-4 opacity-50" />
            <p className="text-lg mb-2">No scheduled messages</p>
            <p className="text-sm text-center mb-6">Schedule messages to send them automatically at a specific time</p>
            <button
              onClick={() => navigate('/schedule')}
              className="bg-[#00a884] text-white px-6 py-3 rounded-full hover:bg-[#008f6f] flex items-center"
            >
              <Clock size={16} className="mr-2" />
              Schedule Your First Message
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {state.scheduledMessages
              .sort((a, b) => a.scheduledTime - b.scheduledTime)
              .map((scheduledMessage) => {
                const contact = state.contacts.find(c => c.id === scheduledMessage.recipientId);
                return (
                  <div
                    key={scheduledMessage.id}
                    className="bg-[#202c33] rounded-lg p-4 hover:bg-[#2a3942] transition-colors"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="relative">
                          <div className="w-12 h-12 bg-[#6b7c85] rounded-full flex items-center justify-center text-white font-medium mr-3">
                            {contact?.name.charAt(0).toUpperCase() || '?'}
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#00a884] rounded-full flex items-center justify-center">
                            <Clock size={12} className="text-white" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-white font-medium">
                            {contact?.name || 'Unknown Contact'}
                          </h3>
                          <p className="text-sm text-[#8696a0]">{contact?.phoneNumber}</p>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <button
                          onClick={() => setActiveMenu(activeMenu === scheduledMessage.id ? null : scheduledMessage.id)}
                          className="p-2 hover:bg-[#2a3942] rounded-full"
                        >
                          <MoreVertical size={16} className="text-[#8696a0]" />
                        </button>
                        
                        {activeMenu === scheduledMessage.id && (
                          <div className="absolute right-0 mt-2 w-36 bg-[#233138] rounded-lg shadow-lg z-10 py-2">
                            {scheduledMessage.status === 'PENDING' && (
                              <button
                                onClick={() => cancelMessage(scheduledMessage.id)}
                                className="w-full text-left px-4 py-2 text-white hover:bg-[#2a3942] flex items-center"
                              >
                                <X size={14} className="mr-3" />
                                Cancel
                              </button>
                            )}
                            <button
                              onClick={() => deleteMessage(scheduledMessage.id)}
                              className="w-full text-left px-4 py-2 text-red-400 hover:bg-[#2a3942] flex items-center"
                            >
                              <Trash2 size={14} className="mr-3" />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Message Text */}
                    <div className="bg-[#2a3942] rounded-lg p-3 mb-3">
                      <p className="text-white text-sm leading-relaxed">
                        {scheduledMessage.messageText}
                      </p>
                    </div>

                    {/* Scheduled Time */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-[#8696a0]">
                        <Clock size={14} className="mr-2" />
                        {format(new Date(scheduledMessage.scheduledTime), 'MMM dd, yyyy \'at\' HH:mm')}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            scheduledMessage.status
                          )}`}
                        >
                          {scheduledMessage.status}
                        </span>
                        
                        <span className="text-xs text-[#8696a0]">
                          {scheduledMessage.sendMethod === 'REMINDER_ONLY' ? '🔔' : '⚡'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}