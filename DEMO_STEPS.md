# Demo Steps for Scheduled Messenger

## Quick Demo Guide

### 1. Initial Setup (First Launch)

1. Install and launch the app
2. App automatically creates 5 mock contacts:
   - Alice Johnson (+1234567890)
   - Bob Smith (+1234567891)
   - Charlie Brown (+1234567892)
   - Diana Prince (+1234567893)
   - Eve Wilson (+1234567894)

### 2. Basic Chat Functionality

1. Tap on any contact (e.g., "Alice Johnson")
2. Type a message in the text field
3. Tap the send button (paper plane icon)
4. Message appears in chat with timestamp
5. Tap back arrow to return to contacts

### 3. Schedule a Reminder-Only Message

1. From contacts screen, tap the "+" (FAB) or menu → "Schedule Message"
2. Tap "Choose" next to "Select Contact"
3. Select a contact from the dialog
4. Enter message text (e.g., "Don't forget about our meeting!")
5. Tap the calendar icon next to "Schedule Date & Time"
6. Select a date/time 2-3 minutes in the future
7. Keep "Reminder Only" selected
8. Tap "Schedule Message"
9. You'll return to contacts screen
10. Wait for the scheduled time
11. You'll receive a notification
12. Tap the notification to open WhatsApp with pre-filled message

### 4. View Scheduled Messages

1. From contacts screen, tap menu (3 dots) → "Scheduled Messages"
2. See list of all scheduled messages with:
   - Contact name
   - Message preview
   - Scheduled date/time
   - Status (PENDING, SENT, FAILED, CANCELLED)
   - Send method (Reminder/Auto-send)
3. Tap the 3-dot menu on any message to Cancel or Delete

### 5. Auto-Send Setup (Advanced)

1. Go to menu → "Settings"
2. Read the privacy notice and instructions
3. Tap "Open Accessibility Settings"
4. Find "Scheduled Messenger" in the list
5. Toggle it ON
6. Confirm by tapping "Allow"
7. Return to the app

### 6. Schedule an Auto-Send Message

1. Follow steps 1-6 from "Schedule a Reminder-Only Message"
2. Select "Auto-Send" instead of "Reminder Only"
3. Tap "Schedule Message"
4. At scheduled time, WhatsApp will open automatically
5. The message should be sent automatically (if accessibility service works)

### 7. Test Edge Cases

1. **Past Date**: Try scheduling a message in the past - should show error
2. **Empty Fields**: Try scheduling without selecting contact or entering message
3. **Cancel Message**: Schedule a message, then cancel it from Scheduled Messages screen
4. **Device Reboot**: Schedule a message, reboot device, verify it still executes

## Troubleshooting

### Auto-Send Not Working

- Verify accessibility permission is enabled
- Check if WhatsApp is installed
- Try with WhatsApp Business if regular WhatsApp fails
- Some devices/Android versions may not support this feature

### Notifications Not Appearing

- Check notification permissions
- Verify device isn't in Do Not Disturb mode
- Check battery optimization settings for the app

### Messages Not Executing

- Verify WorkManager isn't being killed by battery optimization
- Check if device has aggressive power management
- Ensure app isn't being force-stopped

## Demo Script for Presentation

### 5-Minute Demo

1. **[30s]** Show contacts screen, explain mock data
2. **[60s]** Open chat, send a message, show local storage
3. **[90s]** Schedule a reminder message 2 minutes in future
4. **[60s]** Show scheduled messages screen, explain status
5. **[30s]** Show settings screen, explain accessibility
6. **[30s]** Wait for notification and demonstrate WhatsApp opening

### Key Points to Highlight

- **Local-First**: All data stored on device
- **WorkManager**: Reliable background scheduling
- **Accessibility**: Optional auto-send with clear consent
- **Privacy**: No external servers, user control
- **Limitations**: Experimental nature of auto-send

## Testing Checklist

- [ ] App launches successfully
- [ ] Mock contacts are created
- [ ] Chat functionality works
- [ ] Message scheduling works
- [ ] Notifications appear at scheduled time
- [ ] WhatsApp opens with pre-filled message
- [ ] Scheduled messages list updates correctly
- [ ] Cancel/delete functionality works
- [ ] Settings screen accessibility toggle works
- [ ] Auto-send attempts to work (device dependent)
- [ ] Past date validation works
- [ ] Form validation works
- [ ] App survives device reboot with scheduled messages
