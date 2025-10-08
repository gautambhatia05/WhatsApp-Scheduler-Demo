package com.scheduledmessenger.accessibility

import android.accessibilityservice.AccessibilityService
import android.content.Context
import android.provider.Settings
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class AutoSendAccessibilityService : AccessibilityService() {
    
    companion object {
        private const val WHATSAPP_PACKAGE = "com.whatsapp"
        private const val WHATSAPP_BUSINESS_PACKAGE = "com.whatsapp.w4b"
        
        fun isServiceEnabled(context: Context): Boolean {
            val enabledServices = Settings.Secure.getString(
                context.contentResolver,
                Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
            )
            return enabledServices?.contains(AutoSendAccessibilityService::class.java.name) == true
        }
    }
    
    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        event?.let { accessibilityEvent ->
            if (accessibilityEvent.packageName == WHATSAPP_PACKAGE || 
                accessibilityEvent.packageName == WHATSAPP_BUSINESS_PACKAGE) {
                
                when (accessibilityEvent.eventType) {
                    AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED -> {
                        // WhatsApp chat window opened
                        CoroutineScope(Dispatchers.Main).launch {
                            delay(1000) // Wait for UI to load
                            attemptAutoSend()
                        }
                    }
                }
            }
        }
    }
    
    private fun attemptAutoSend() {
        val rootNode = rootInActiveWindow ?: return
        
        try {
            // Find the send button and click it
            val sendButton = findSendButton(rootNode)
            sendButton?.performAction(AccessibilityNodeInfo.ACTION_CLICK)
        } catch (e: Exception) {
            // Auto-send failed, user will need to send manually
        } finally {
            rootNode.recycle()
        }
    }
    
    private fun findSendButton(node: AccessibilityNodeInfo): AccessibilityNodeInfo? {
        // Look for send button by content description or resource ID
        if (node.contentDescription?.contains("Send", ignoreCase = true) == true ||
            node.viewIdResourceName?.contains("send", ignoreCase = true) == true) {
            return node
        }
        
        // Recursively search child nodes
        for (i in 0 until node.childCount) {
            val child = node.getChild(i)
            child?.let {
                val result = findSendButton(it)
                if (result != null) {
                    it.recycle()
                    return result
                }
                it.recycle()
            }
        }
        
        return null
    }
    
    override fun onInterrupt() {
        // Service interrupted
    }
}