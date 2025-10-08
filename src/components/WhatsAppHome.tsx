import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MoreVertical, MessageCircle, Camera, Clock, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';

export default function WhatsAppHome() {
  const navigate = useNavigate();
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('CHATS');
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Get last message for each contact
  const getLastMessage = (contactId: string) => {
    const contactMessages = state.messages.filter(m => m.contactId === contactId);
    return contactMessages[contactMessages.length - 1];
  };

  // Filter contacts based on search
  const filteredContacts = state.contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.phoneNumber.includes(searchQuery)
  );

  const renderChatsTab = () => (
    <div className="flex-1 overflow-y-auto bg-[#0b141a]">
      {filteredContacts.map((contact) => {
        const lastMessage = getLastMessage(contact.id);
        return (
          <div
            key={contact.id}
            onClick={() => navigate(`/chat/${contact.id}`)}
            className="flex items-center px-4 py-3 hover:bg-[#202c33] cursor-pointer active:bg-[#2a3942]"
          >
            {/* Avatar */}
            <div className="w-12 h-12 bg-[#6b7c85] rounded-full flex items-center justify-center text-white font-normal mr-3 flex-shrink-0">
              {contact.name.charAt(0).toUpperCase()}
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0 border-b border-[#8696a0]/10 pb-3">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-[#e9edef] font-normal text-[17px] truncate">{contact.name}</h3>
                {lastMessage && (
                  <span className="text-[#8696a0] text-[12px] font-normal">
                    {format(new Date(lastMessage.timestamp), 'HH:mm')}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <p className="text-[#8696a0] text-[14px] truncate flex items-center">
                  {lastMessage ? (
                    <>
                      {lastMessage.isFromMe && (
                        <svg viewBox="0 0 16 15" width="16" height="15" className="mr-1">
                          <path fill="#8696a0" d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.063-.51zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l3.61 3.463c.143.14.361.125.484-.033L10.91 3.879a.366.366 0 0 0-.063-.51z"/>
                        </svg>
                      )}
                      {lastMessage.text}
                    </>
                  ) : (
                    'Tap to start messaging'
                  )}
                </p>
              </div>
            </div>
          </div>
        );
      })}
      
      {filteredContacts.length === 0 && (
        <div className="flex flex-col items-center justify-center h-64 text-[#8696a0] px-8">
          <MessageCircle size={64} className="mb-4 opacity-30" />
          <p className="text-center">No chats found</p>
        </div>
      )}
    </div>
  );

  const renderScheduledTab = () => {
    const pendingMessages = state.scheduledMessages.filter(msg => msg.status === 'PENDING');
    
    return (
      <div className="flex-1 overflow-y-auto bg-[#0b141a]">
        {pendingMessages.map((scheduledMsg) => {
          const contact = state.contacts.find(c => c.id === scheduledMsg.recipientId);
          return (
            <div
              key={scheduledMsg.id}
              onClick={() => navigate('/scheduled')}
              className="flex items-center px-4 py-3 hover:bg-[#202c33] cursor-pointer active:bg-[#2a3942]"
            >
              {/* Avatar with clock overlay */}
              <div className="relative mr-3 flex-shrink-0">
                <div className="w-12 h-12 bg-[#6b7c85] rounded-full flex items-center justify-center text-white font-normal">
                  {contact?.name.charAt(0).toUpperCase() || '?'}
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#00a884] rounded-full flex items-center justify-center">
                  <Clock size={10} className="text-white" />
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0 border-b border-[#8696a0]/10 pb-3">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[#e9edef] font-normal text-[17px] truncate">{contact?.name || 'Unknown'}</h3>
                  <span className="text-[#8696a0] text-[12px] font-normal">
                    {format(new Date(scheduledMsg.scheduledTime), 'MMM dd, HH:mm')}
                  </span>
                </div>
                <p className="text-[#8696a0] text-[14px] truncate">
                  📅 {scheduledMsg.messageText}
                </p>
              </div>
            </div>
          );
        })}
        
        {pendingMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-[#8696a0] px-8">
            <Calendar size={64} className="mb-4 opacity-30" />
            <p className="text-center mb-2">No scheduled messages</p>
            <button
              onClick={() => navigate('/schedule')}
              className="bg-[#00a884] text-white px-6 py-2 rounded-full text-[14px] hover:bg-[#008f6f] font-medium"
            >
              Schedule a message
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto bg-[#0b141a] min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-[#202c33] px-4 py-2">
        <div className="flex items-center justify-between h-14">
          <h1 className="text-[#e9edef] text-[19px] font-medium">WhatsApp</h1>
          <div className="flex items-center space-x-6">
            <Camera size={22} className="text-[#aebac1] cursor-pointer hover:text-white" />
            <Search size={22} className="text-[#aebac1] cursor-pointer hover:text-white" />
            <div className="relative">
              <MoreVertical 
                size={22} 
                className="text-[#aebac1] cursor-pointer hover:text-white"
                onClick={() => setShowMenu(!showMenu)}
              />
              {showMenu && (
                <div className="absolute right-0 top-8 bg-[#233138] rounded-md shadow-xl py-2 w-52 z-20 border border-[#3b4a54]">
                  <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                    New group
                  </button>
                  <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                    New broadcast
                  </button>
                  <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                    Linked devices
                  </button>
                  <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                    Starred messages
                  </button>
                  <div className="border-t border-[#3b4a54] my-1"></div>
                  <button
                    onClick={() => {
                      navigate('/schedule');
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px] flex items-center"
                  >
                    <Clock size={16} className="mr-3" />
                    Schedule Message
                  </button>
                  <button
                    onClick={() => {
                      navigate('/scheduled');
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px] flex items-center"
                  >
                    <Calendar size={16} className="mr-3" />
                    Scheduled Messages
                  </button>
                  <div className="border-t border-[#3b4a54] my-1"></div>
                  <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                    Settings
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-[#202c33]">
        <div className="flex">
          {['CHATS', 'STATUS', 'CALLS'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-center font-medium text-[14px] relative ${
                activeTab === tab
                  ? 'text-[#00a884]'
                  : 'text-[#8696a0]'
              }`}
            >
              {tab}
              {tab === 'CHATS' && state.scheduledMessages.filter(msg => msg.status === 'PENDING').length > 0 && (
                <span className="absolute -top-1 right-4 bg-[#00a884] text-white text-[11px] rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {state.scheduledMessages.filter(msg => msg.status === 'PENDING').length}
                </span>
              )}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00a884]"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'CHATS' ? renderChatsTab() : 
       activeTab === 'STATUS' ? renderScheduledTab() : 
       <div className="flex-1 flex items-center justify-center text-[#8696a0]">
         <p>Calls feature coming soon</p>
       </div>}

      {/* Floating Action Button */}
      <button
        onClick={() => navigate('/schedule')}
        className="fixed bottom-6 right-6 bg-[#00a884] text-white p-4 rounded-full shadow-2xl hover:bg-[#008f6f] transition-all duration-200 z-10"
        style={{ boxShadow: '0 4px 12px rgba(0, 168, 132, 0.3)' }}
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
}  