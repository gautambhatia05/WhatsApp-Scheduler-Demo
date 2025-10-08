import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';

export default function ScheduleMessageScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  
  const [selectedContact, setSelectedContact] = useState<string>('');
  const [messageText, setMessageText] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [sendMethod, setSendMethod] = useState<'REMINDER_ONLY' | 'AUTO_SEND'>('REMINDER_ONLY');
  const [showContactPicker, setShowContactPicker] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);

  const selectedContactData = state.contacts.find(c => c.id === selectedContact);

  const scheduleMessage = async () => {
    if (!selectedContact || !messageText.trim() || !scheduledDate || !scheduledTime) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          title: 'Error',
          message: 'Please fill in all fields',
          type: 'error',
        },
      });
      return;
    }

    const scheduledDateTime = new Date(`${scheduledDate}T${scheduledTime}`);
    const now = new Date();

    if (scheduledDateTime <= now) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          title: 'Error',
          message: 'Please select a future date and time',
          type: 'error',
        },
      });
      return;
    }

    setIsScheduling(true);

    try {
      const scheduledMessage = {
        id: Date.now().toString(),
        recipientId: selectedContact,
        messageText: messageText.trim(),
        scheduledTime: scheduledDateTime.getTime(),
        status: 'PENDING' as const,
        sendMethod,
        createdAt: Date.now(),
      };

      dispatch({ type: 'ADD_SCHEDULED_MESSAGE', payload: scheduledMessage });
      
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          title: 'Message Scheduled',
          message: `Message scheduled for ${selectedContactData?.name}`,
          type: 'success',
        },
      });

      navigate('/whatsapp');
    } catch (error) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          title: 'Error',
          message: 'Failed to schedule message',
          type: 'error',
        },
      });
    } finally {
      setIsScheduling(false);
    }
  };

  // Set default date/time to 1 minute from now
  React.useEffect(() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 1);
    setScheduledDate(format(now, 'yyyy-MM-dd'));
    setScheduledTime(format(now, 'HH:mm'));
  }, []);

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
        <Clock size={20} className="text-[#00a884] mr-3" />
        <h1 className="text-white text-xl font-medium">Schedule Message</h1>
      </div>

      {/* Form */}
      <div className="p-4 space-y-6">
        {/* Contact Selection */}
        <div>
          <label className="block text-sm font-medium text-[#8696a0] mb-2">
            Select Contact
          </label>
          <button
            onClick={() => setShowContactPicker(true)}
            className="w-full p-4 bg-[#202c33] rounded-lg text-left flex items-center justify-between hover:bg-[#2a3942] focus:outline-none"
          >
            <div className="flex items-center">
              {selectedContactData ? (
                <>
                  <div className="w-10 h-10 bg-[#6b7c85] rounded-full flex items-center justify-center text-white font-medium mr-3">
                    {selectedContactData.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-white font-medium">{selectedContactData.name}</div>
                    <div className="text-sm text-[#8696a0]">{selectedContactData.phoneNumber}</div>
                  </div>
                </>
              ) : (
                <span className="text-[#8696a0]">Choose a contact</span>
              )}
            </div>
            <User size={20} className="text-[#8696a0]" />
          </button>
        </div>

        {/* Message Text */}
        <div>
          <label className="block text-sm font-medium text-[#8696a0] mb-2">
            Message
          </label>
          <textarea
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Type your message..."
            className="w-full p-4 bg-[#202c33] text-white rounded-lg focus:outline-none focus:bg-[#2a3942] placeholder-[#8696a0] resize-none"
            rows={4}
          />
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#8696a0] mb-2">
              Date
            </label>
            <input
              type="date"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              className="w-full p-4 bg-[#202c33] text-white rounded-lg focus:outline-none focus:bg-[#2a3942]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8696a0] mb-2">
              Time
            </label>
            <input
              type="time"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              className="w-full p-4 bg-[#202c33] text-white rounded-lg focus:outline-none focus:bg-[#2a3942]"
            />
          </div>
        </div>

        {/* Send Method */}
        <div>
          <label className="block text-sm font-medium text-[#8696a0] mb-3">
            Delivery Method
          </label>
          <div className="space-y-3">
            <label className="flex items-start p-3 bg-[#202c33] rounded-lg cursor-pointer hover:bg-[#2a3942]">
              <input
                type="radio"
                name="sendMethod"
                value="REMINDER_ONLY"
                checked={sendMethod === 'REMINDER_ONLY'}
                onChange={(e) => setSendMethod(e.target.value as 'REMINDER_ONLY')}
                className="mt-1 mr-3 accent-[#00a884]"
              />
              <div>
                <div className="text-white font-medium">Reminder Notification</div>
                <div className="text-sm text-[#8696a0]">
                  Get notified when it's time to send the message
                </div>
              </div>
            </label>
            <label className="flex items-start p-3 bg-[#202c33] rounded-lg cursor-pointer hover:bg-[#2a3942]">
              <input
                type="radio"
                name="sendMethod"
                value="AUTO_SEND"
                checked={sendMethod === 'AUTO_SEND'}
                onChange={(e) => setSendMethod(e.target.value as 'AUTO_SEND')}
                className="mt-1 mr-3 accent-[#00a884]"
              />
              <div>
                <div className="text-white font-medium">Auto-Send (Demo)</div>
                <div className="text-sm text-[#8696a0]">
                  Automatically add message to chat (web version only)
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Schedule Button */}
        <button
          onClick={scheduleMessage}
          disabled={isScheduling || !selectedContact || !messageText.trim() || !scheduledDate || !scheduledTime}
          className="w-full bg-[#00a884] text-white py-4 rounded-lg font-medium hover:bg-[#008f6f] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
        >
          {isScheduling ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Scheduling...
            </>
          ) : (
            <>
              <Calendar size={20} className="mr-2" />
              Schedule Message
            </>
          )}
        </button>
      </div>

      {/* Contact Picker Modal */}
      {showContactPicker && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-[#202c33] rounded-lg p-4 m-4 max-w-sm w-full max-h-96 overflow-y-auto">
            <h3 className="text-white text-lg font-medium mb-4">Select Contact</h3>
            <div className="space-y-2">
              {state.contacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => {
                    setSelectedContact(contact.id);
                    setShowContactPicker(false);
                  }}
                  className="w-full p-3 text-left hover:bg-[#2a3942] rounded-lg flex items-center"
                >
                  <div className="w-10 h-10 bg-[#6b7c85] rounded-full flex items-center justify-center text-white font-medium mr-3">
                    {contact.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-white font-medium">{contact.name}</div>
                    <div className="text-sm text-[#8696a0]">{contact.phoneNumber}</div>
                  </div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowContactPicker(false)}
              className="w-full mt-4 py-3 text-[#8696a0] hover:bg-[#2a3942] rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}