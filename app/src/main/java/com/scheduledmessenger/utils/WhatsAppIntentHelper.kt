package com.scheduledmessenger.utils

import android.content.Intent
import android.net.Uri

object WhatsAppIntentHelper {
    
    fun createWhatsAppIntent(phoneNumber: String, message: String): Intent {
        val cleanPhoneNumber = phoneNumber.replace("+", "").replace("-", "").replace(" ", "")
        
        // Try WhatsApp first
        val whatsappIntent = Intent(Intent.ACTION_VIEW).apply {
            data = Uri.parse("https://api.whatsapp.com/send?phone=$cleanPhoneNumber&text=${Uri.encode(message)}")
            setPackage("com.whatsapp")
        }
        
        return whatsappIntent
    }
    
    fun createWhatsAppBusinessIntent(phoneNumber: String, message: String): Intent {
        val cleanPhoneNumber = phoneNumber.replace("+", "").replace("-", "").replace(" ", "")
        
        return Intent(Intent.ACTION_VIEW).apply {
            data = Uri.parse("https://api.whatsapp.com/send?phone=$cleanPhoneNumber&text=${Uri.encode(message)}")
            setPackage("com.whatsapp.w4b")
        }
    }
    
    fun createGenericIntent(phoneNumber: String, message: String): Intent {
        val cleanPhoneNumber = phoneNumber.replace("+", "").replace("-", "").replace(" ", "")
        
        return Intent(Intent.ACTION_VIEW).apply {
            data = Uri.parse("https://api.whatsapp.com/send?phone=$cleanPhoneNumber&text=${Uri.encode(message)}")
        }
    }
}