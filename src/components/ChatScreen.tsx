 import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Clock, MoreVertical, Phone, Video, Smile, Paperclip, Mic, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';

export default function ChatScreen() {
  const { contactId } = useParams<{ contactId: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const [messageText, setMessageText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const contact = state.contacts.find(c => c.id === contactId);
  const messages = state.messages.filter(m => m.contactId === contactId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!messageText.trim() || !contactId) return;

    const newMessage = {
      id: Date.now().toString(),
      contactId,
      text: messageText.trim(),
      timestamp: Date.now(),
      isFromMe: true,
    };

    dispatch({ type: 'ADD_MESSAGE', payload: newMessage });
    setMessageText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!contact) {
    return (
      <div className="max-w-md mx-auto bg-[#0b141a] min-h-screen flex items-center justify-center">
        <div className="text-[#8696a0]">Contact not found</div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-[#0b141a] min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-[#202c33] px-4 py-2 flex items-center h-16">
        <button
          onClick={() => navigate('/whatsapp')}
          className="mr-3 p-2 hover:bg-[#2a3942] rounded-full -ml-2"
        >
          <ArrowLeft size={24} className="text-[#aebac1]" />
        </button>
        
        {/* Contact Info */}
        <div className="flex items-center flex-1 cursor-pointer py-2">
          <div className="w-10 h-10 bg-[#6b7c85] rounded-full flex items-center justify-center text-white font-normal mr-3">
            {contact.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-[#e9edef] font-normal text-[16px]">{contact.name}</h2>
            <p className="text-[#8696a0] text-[13px]">online</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-[#2a3942] rounded-full">
            <Video size={22} className="text-[#aebac1]" />
          </button>
          <button className="p-2 hover:bg-[#2a3942] rounded-full">
            <Phone size={22} className="text-[#aebac1]" />
          </button>
          <div className="relative">
            <button 
              className="p-2 hover:bg-[#2a3942] rounded-full"
              onClick={() => setShowMenu(!showMenu)}
            >
              <MoreVertical size={22} className="text-[#aebac1]" />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-12 bg-[#233138] rounded-md shadow-xl py-2 w-52 z-20 border border-[#3b4a54]">
                <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                  Contact info
                </button>
                <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                  Select messages
                </button>
                <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                  Mute notifications
                </button>
                <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                  Disappearing messages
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
                <div className="border-t border-[#3b4a54] my-1"></div>
                <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                  Clear chat
                </button>
                <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                  Export chat
                </button>
                <button className="w-full text-left px-6 py-3 text-[#e9edef] hover:bg-[#182229] text-[14px]">
                  Add shortcut
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chat Background */}
      <div 
        className="flex-1 overflow-y-auto px-2 py-1"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundColor: '#0b141a'
        }}
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-[#8696a0] px-8">
            <div className="w-16 h-16 bg-[#202c33] rounded-full flex items-center justify-center mb-4">
              <div className="text-2xl">🔒</div>
            </div>
            <p className="text-center text-[14px] leading-relaxed">
              Messages to {contact.name} are secured with end-to-end encryption. Tap to learn more.
            </p>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`mb-1 flex ${message.isFromMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-2 py-1.5 rounded-lg message-bubble relative ${
                    message.isFromMe
                      ? 'bg-[#005c4b] text-white'
                      : 'bg-[#202c33] text-white'
                  }`}
                  style={{
                    borderRadius: message.isFromMe 
                      ? '7.5px 7.5px 7.5px 7.5px' 
                      : '7.5px 7.5px 7.5px 7.5px'
                  }}
                >
                  <p className="text-[14px] leading-[1.3] break-words">{message.text}</p>
                  <div className="flex items-end justify-end mt-1 ml-4 -mb-1">
                    <span className="text-[11px] text-[#ffffff]/60 mr-1">
                      {format(new Date(message.timestamp), 'HH:mm')}
                    </span>
                    {message.isFromMe && (
                      <svg viewBox="0 0 16 15" width="16" height="15" className="text-[#ffffff]/60">
                        <path fill="currentColor" d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.063-.51zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l3.61 3.463c.143.14.361.125.484-.033L10.91 3.879a.366.366 0 0 0-.063-.51z"/>
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Message Input */}
      <div className="bg-[#202c33] px-2 py-1.5">
        <div className="flex items-end space-x-2">
          <div className="flex-1 bg-[#2a3942] rounded-3xl flex items-center px-3 py-2 min-h-[42px]">
            <button className="p-1 hover:bg-[#3b4a54] rounded-full mr-2">
              <Smile size={24} className="text-[#8696a0]" />
            </button>
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message"
              className="flex-1 bg-transparent text-[#e9edef] placeholder-[#8696a0] focus:outline-none text-[15px] py-1"
            />
            <button className="p-1 hover:bg-[#3b4a54] rounded-full ml-2">
              <Paperclip size={24} className="text-[#8696a0] rotate-45" />
            </button>
          </div>
          
          {messageText.trim() ? (
            <button
              onClick={sendMessage}
              className="bg-[#00a884] text-white p-3 rounded-full hover:bg-[#008f6f] transition-colors min-w-[48px] h-12 flex items-center justify-center"
            >
              <Send size={20} />
            </button>
          ) : (
            <button className="bg-[#00a884] text-white p-3 rounded-full hover:bg-[#008f6f] transition-colors min-w-[48px] h-12 flex items-center justify-center">
              <Mic size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}