import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import WhatsAppHome from './components/WhatsAppHome';
import ChatScreen from './components/ChatScreen';
import ScheduleMessageScreen from './components/ScheduleMessageScreen';
import ScheduledMessagesScreen from './components/ScheduledMessagesScreen';
import NotificationSystem from './components/NotificationSystem';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-[#111b21]">
          <NotificationSystem />
          <Routes>
            <Route path="/" element={<Navigate to="/whatsapp" replace />} />
            <Route path="/whatsapp" element={<WhatsAppHome />} />
            <Route path="/chat/:contactId" element={<ChatScreen />} />
            <Route path="/schedule" element={<ScheduleMessageScreen />} />
            <Route path="/scheduled" element={<ScheduledMessagesScreen />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;