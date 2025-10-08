import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Menu, Clock, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ContactsScreen() {
  const navigate = useNavigate();
  const { state } = useApp();
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-whatsapp-green text-white p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Scheduled Messenger</h1>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-whatsapp-dark rounded-full"
          >
            <Menu size={20} />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
              <button
                onClick={() => {
                  navigate('/schedule');
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 flex items-center"
              >
                <Clock size={16} className="mr-2" />
                Schedule Message
              </button>
              <button
                onClick={() => {
                  navigate('/scheduled');
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
              >
                Scheduled Messages
              </button>
              <button
                onClick={() => {
                  navigate('/settings');
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 flex items-center"
              >
                <Settings size={16} className="mr-2" />
                Settings
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Contacts List */}
      <div className="p-4">
        {state.contacts.map((contact) => (
          <div
            key={contact.id}
            onClick={() => navigate(`/chat/${contact.id}`)}
            className="flex items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer mb-2 border border-gray-200"
          >
            <div className="w-12 h-12 bg-whatsapp-green rounded-full flex items-center justify-center text-white font-bold mr-3">
              {contact.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-900">{contact.name}</h3>
              <p className="text-sm text-gray-500">{contact.phoneNumber}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => navigate('/schedule')}
        className="fixed bottom-6 right-6 bg-whatsapp-green text-white p-4 rounded-full shadow-lg hover:bg-whatsapp-dark transition-colors"
      >
        <Plus size={24} />
      </button>
    </div>
  );
}