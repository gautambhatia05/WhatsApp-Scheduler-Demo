import React, { createContext, useContext, useReducer, useEffect } from 'react';

export interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  avatar?: string;
}

export interface Message {
  id: string;
  contactId: string;
  text: string;
  timestamp: number;
  isFromMe: boolean;
}

export interface ScheduledMessage {
  id: string;
  recipientId: string;
  messageText: string;
  scheduledTime: number;
  status: 'PENDING' | 'SENT' | 'FAILED' | 'CANCELLED';
  sendMethod: 'REMINDER_ONLY' | 'AUTO_SEND';
  createdAt: number;
}

interface AppState {
  contacts: Contact[];
  messages: Message[];
  scheduledMessages: ScheduledMessage[];
  notifications: Array<{
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'error';
    timestamp: number;
  }>;
}

type AppAction =
  | { type: 'ADD_CONTACT'; payload: Contact }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'ADD_SCHEDULED_MESSAGE'; payload: ScheduledMessage }
  | { type: 'UPDATE_SCHEDULED_MESSAGE'; payload: { id: string; updates: Partial<ScheduledMessage> } }
  | { type: 'DELETE_SCHEDULED_MESSAGE'; payload: string }
  | { type: 'ADD_NOTIFICATION'; payload: { title: string; message: string; type: 'info' | 'success' | 'error' } }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'LOAD_DATA'; payload: Partial<AppState> };

const initialState: AppState = {
  contacts: [
    { id: '1', name: 'Alice Johnson', phoneNumber: '+1234567890' },
    { id: '2', name: 'Bob Smith', phoneNumber: '+1234567891' },
    { id: '3', name: 'Charlie Brown', phoneNumber: '+1234567892' },
    { id: '4', name: 'Diana Prince', phoneNumber: '+1234567893' },
    { id: '5', name: 'Eve Wilson', phoneNumber: '+1234567894' },
  ],
  messages: [],
  scheduledMessages: [],
  notifications: [],
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_CONTACT':
      return { ...state, contacts: [...state.contacts, action.payload] };
    
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    
    case 'ADD_SCHEDULED_MESSAGE':
      return { ...state, scheduledMessages: [...state.scheduledMessages, action.payload] };
    
    case 'UPDATE_SCHEDULED_MESSAGE':
      return {
        ...state,
        scheduledMessages: state.scheduledMessages.map(msg =>
          msg.id === action.payload.id ? { ...msg, ...action.payload.updates } : msg
        ),
      };
    
    case 'DELETE_SCHEDULED_MESSAGE':
      return {
        ...state,
        scheduledMessages: state.scheduledMessages.filter(msg => msg.id !== action.payload),
      };
    
    case 'ADD_NOTIFICATION':
      const notification = {
        id: Date.now().toString(),
        ...action.payload,
        timestamp: Date.now(),
      };
      return { ...state, notifications: [...state.notifications, notification] };
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    
    case 'LOAD_DATA':
      return { ...state, ...action.payload };
    
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('scheduledMessengerData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        dispatch({ type: 'LOAD_DATA', payload: parsed });
      } catch (error) {
        console.error('Failed to load saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('scheduledMessengerData', JSON.stringify({
      messages: state.messages,
      scheduledMessages: state.scheduledMessages,
    }));
  }, [state.messages, state.scheduledMessages]);

  // Check for scheduled messages that should be executed
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      state.scheduledMessages.forEach(scheduledMsg => {
        if (scheduledMsg.status === 'PENDING' && scheduledMsg.scheduledTime <= now) {
          // Execute the scheduled message
          if (scheduledMsg.sendMethod === 'REMINDER_ONLY') {
            dispatch({
              type: 'ADD_NOTIFICATION',
              payload: {
                title: 'Scheduled Message Reminder',
                message: `Time to send message to ${state.contacts.find(c => c.id === scheduledMsg.recipientId)?.name}: "${scheduledMsg.messageText}"`,
                type: 'info',
              },
            });
          } else {
            // Auto-send simulation
            const newMessage: Message = {
              id: Date.now().toString(),
              contactId: scheduledMsg.recipientId,
              text: scheduledMsg.messageText,
              timestamp: now,
              isFromMe: true,
            };
            dispatch({ type: 'ADD_MESSAGE', payload: newMessage });
            
            dispatch({
              type: 'ADD_NOTIFICATION',
              payload: {
                title: 'Message Sent Automatically',
                message: `Auto-sent message to ${state.contacts.find(c => c.id === scheduledMsg.recipientId)?.name}`,
                type: 'success',
              },
            });
          }
          
          dispatch({
            type: 'UPDATE_SCHEDULED_MESSAGE',
            payload: {
              id: scheduledMsg.id,
              updates: { status: 'SENT' },
            },
          });
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.scheduledMessages, state.contacts]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}