import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, AlertTriangle, Info } from 'lucide-react';

export default function SettingsScreen() {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-whatsapp-green text-white p-4 flex items-center">
        <button
          onClick={() => navigate('/contacts')}
          className="mr-3 p-1 hover:bg-whatsapp-dark rounded-full"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-semibold">Settings</h1>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Web Demo Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <Info className="text-blue-600 mt-1 mr-3 flex-shrink-0" size={20} />
            <div>
              <h3 className="font-medium text-blue-900 mb-2">Web Demo Version</h3>
              <p className="text-sm text-blue-800">
                This is a web-based demo of the Scheduled Messenger app. The auto-send feature 
                works by automatically adding messages to the chat instead of integrating with WhatsApp.
              </p>
            </div>
          </div>
        </div>

        {/* Auto-Send Feature */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-start mb-4">
            <Shield className="text-whatsapp-green mt-1 mr-3 flex-shrink-0" size={20} />
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Auto-Send Feature</h3>
              <p className="text-sm text-gray-600 mb-3">
                In the full Android app, the auto-send feature uses Android's Accessibility Service 
                to automatically send messages through WhatsApp.
              </p>
              <div className="bg-green-50 border border-green-200 rounded p-3">
                <p className="text-sm text-green-800">
                  <strong>Status:</strong> Simulated (Web Demo)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-3">Privacy Notice</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>• All messages are stored locally in your browser</li>
            <li>• No data is sent to external servers</li>
            <li>• Data persists using browser localStorage</li>
            <li>• Clear browser data to reset the app</li>
          </ul>
        </div>

        {/* Android App Instructions */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-3">Full Android App</h3>
          <p className="text-sm text-gray-600 mb-3">
            To use the complete version with real WhatsApp integration:
          </p>
          <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
            <li>Download Android Studio</li>
            <li>Import the provided Android project</li>
            <li>Run on Android device or emulator</li>
            <li>Enable accessibility permission for auto-send</li>
          </ol>
        </div>

        {/* Warning */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <AlertTriangle className="text-yellow-600 mt-1 mr-3 flex-shrink-0" size={20} />
            <div>
              <h3 className="font-medium text-yellow-900 mb-2">Important Notice</h3>
              <p className="text-sm text-yellow-800">
                The Android app's auto-send functionality is experimental and may not work 
                reliably on all devices. Apps using accessibility services may violate 
                Google Play Store policies.
              </p>
            </div>
          </div>
        </div>

        {/* Features Comparison */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-3">Feature Comparison</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Local messaging</span>
              <span className="text-green-600 text-sm">✓ Both</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Schedule reminders</span>
              <span className="text-green-600 text-sm">✓ Both</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">WhatsApp integration</span>
              <span className="text-blue-600 text-sm">Android only</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Background persistence</span>
              <span className="text-blue-600 text-sm">Android only</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Accessibility service</span>
              <span className="text-blue-600 text-sm">Android only</span>
            </div>
          </div>
        </div>

        {/* Clear Data Button */}
        <button
          onClick={() => {
            if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
              localStorage.removeItem('scheduledMessengerData');
              window.location.reload();
            }
          }}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700"
        >
          Clear All Data
        </button>
      </div>
    </div>
  );
}