# Scheduled Messenger - Web Demo

A web-based demo of the Scheduled Messenger app built with React, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Option 1: Run Locally

```bash
cd web-version
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Option 2: Static HTML (No Build Required)

Simply open `index.html` in any modern web browser.

## ✨ Features

- **WhatsApp-like UI**: Modern chat interface with message bubbles
- **Local Storage**: Messages persist in browser localStorage
- **Message Scheduling**: Schedule messages with reminder notifications
- **Real-time Updates**: Automatic execution of scheduled messages
- **Responsive Design**: Works on desktop and mobile browsers
- **Mock Contacts**: 5 pre-loaded contacts for testing

## 🎯 How to Test

1. **Send Messages**: Click any contact → type message → send
2. **Schedule Message**:
   - Click "+" button or menu → "Schedule Message"
   - Select contact, enter message, set future time
   - Choose "Reminder Only" or "Auto-Send (Demo)"
3. **View Scheduled**: Menu → "Scheduled Messages"
4. **Wait for Execution**: Messages execute automatically at scheduled time

## 🔄 Demo vs Android App

| Feature               | Web Demo              | Android App |
| --------------------- | --------------------- | ----------- |
| Local messaging       | ✅                    | ✅          |
| Schedule reminders    | ✅                    | ✅          |
| WhatsApp integration  | ❌ (simulated)        | ✅          |
| Background execution  | ❌ (tab must be open) | ✅          |
| Accessibility service | ❌                    | ✅          |
| Push notifications    | ❌                    | ✅          |

## 🛠 Technical Details

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **date-fns** for date formatting
- **Lucide React** for icons
- **Vite** for fast development

## 📱 Mobile Testing

The web app is responsive and works on mobile browsers. For the best mobile experience, add to home screen:

**iOS Safari**: Share → Add to Home Screen
**Android Chrome**: Menu → Add to Home Screen

## 🔒 Privacy

- All data stored locally in browser
- No external API calls
- No tracking or analytics
- Clear data anytime in Settings

## ⚠️ Limitations

- Requires browser tab to stay open for scheduled execution
- No real WhatsApp integration
- No push notifications
- Data lost if browser storage is cleared

For full functionality, use the Android app version.
