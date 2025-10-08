import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function NotificationSystem() {
  const { state, dispatch } = useApp();

  useEffect(() => {
    // Auto-remove notifications after 6 seconds
    const timers = state.notifications.map(notification => {
      return setTimeout(() => {
        dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id });
      }, 6000);
    });

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [state.notifications, dispatch]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={18} className="text-[#00a884]" />;
      case 'error':
        return <AlertCircle size={18} className="text-[#ff6b6b]" />;
      default:
        return <Bell size={18} className="text-[#00a884]" />;
    }
  };

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-[#202c33] border-[#00a884]';
      case 'error':
        return 'bg-[#202c33] border-[#ff6b6b]';
      default:
        return 'bg-[#202c33] border-[#00a884]';
    }
  };

  if (state.notifications.length === 0) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 space-y-2 max-w-sm w-full px-4">
      {state.notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification border-l-4 rounded-lg p-4 shadow-xl backdrop-blur-sm ${getBackgroundColor(notification.type)}`}
          style={{ animation: 'slideDown 0.3s ease-out' }}
        >
          <div className="flex items-start">
            <div className="flex-shrink-0 mr-3 mt-0.5">
              {getIcon(notification.type)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-white">
                {notification.title}
              </h4>
              <p className="text-sm text-[#8696a0] mt-1 leading-relaxed">
                {notification.message}
              </p>
            </div>
            <button
              onClick={() => dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id })}
              className="flex-shrink-0 ml-2 text-[#8696a0] hover:text-white p-1 rounded-full hover:bg-[#2a3942]"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}