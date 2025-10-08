package com.scheduledmessenger.worker

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.hilt.work.HiltWorker
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import com.scheduledmessenger.MainActivity
import com.scheduledmessenger.R
import com.scheduledmessenger.accessibility.AutoSendAccessibilityService
import com.scheduledmessenger.data.model.MessageStatus
import com.scheduledmessenger.data.model.SendMethod
import com.scheduledmessenger.data.repository.ContactRepository
import com.scheduledmessenger.data.repository.MessageRepository
import com.scheduledmessenger.data.repository.ScheduledMessageRepository
import com.scheduledmessenger.utils.WhatsAppIntentHelper
import dagger.assisted.Assisted
import dagger.assisted.AssistedInject

@HiltWorker
class MessageSchedulerWorker @AssistedInject constructor(
    @Assisted context: Context,
    @Assisted workerParams: WorkerParameters,
    private val scheduledMessageRepository: ScheduledMessageRepository,
    private val contactRepository: ContactRepository,
    private val messageRepository: MessageRepository
) : CoroutineWorker(context, workerParams) {

    companion object {
        private const val NOTIFICATION_CHANNEL_ID = "scheduled_messages"
        private const val NOTIFICATION_ID = 1001
    }

    override suspend fun doWork(): Result {
        val messageId = inputData.getString("messageId") ?: return Result.failure()
        
        try {
            val scheduledMessage = scheduledMessageRepository.getScheduledMessageById(messageId)
                ?: return Result.failure()
            
            val contact = contactRepository.getContactById(scheduledMessage.recipientId)
                ?: return Result.failure()

            when (scheduledMessage.sendMethod) {
                SendMethod.REMINDER_ONLY -> {
                    showReminderNotification(
                        contact.name,
                        scheduledMessage.messageText,
                        contact.phoneNumber
                    )
                }
                SendMethod.AUTO_SEND -> {
                    if (AutoSendAccessibilityService.isServiceEnabled(applicationContext)) {
                        // Trigger auto-send through accessibility service
                        val intent = WhatsAppIntentHelper.createWhatsAppIntent(
                            contact.phoneNumber,
                            scheduledMessage.messageText
                        )
                        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                        applicationContext.startActivity(intent)
                        
                        // Store message locally
                        messageRepository.sendMessage(contact.id, scheduledMessage.messageText)
                        
                        // Update status
                        scheduledMessageRepository.updateMessageStatus(messageId, MessageStatus.SENT)
                    } else {
                        // Fallback to reminder if accessibility service is disabled
                        showReminderNotification(
                            contact.name,
                            scheduledMessage.messageText,
                            contact.phoneNumber
                        )
                    }
                }
            }
            
            return Result.success()
            
        } catch (e: Exception) {
            scheduledMessageRepository.updateMessageStatus(messageId, MessageStatus.FAILED)
            return Result.failure()
        }
    }

    private fun showReminderNotification(
        contactName: String,
        messageText: String,
        phoneNumber: String
    ) {
        createNotificationChannel()
        
        val intent = WhatsAppIntentHelper.createWhatsAppIntent(phoneNumber, messageText)
        val pendingIntent = PendingIntent.getActivity(
            applicationContext,
            0,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        
        val notification = NotificationCompat.Builder(applicationContext, NOTIFICATION_CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_notification)
            .setContentTitle("Scheduled Message Reminder")
            .setContentText("Time to send message to $contactName")
            .setStyle(NotificationCompat.BigTextStyle().bigText(messageText))
            .setContentIntent(pendingIntent)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .build()
        
        val notificationManager = applicationContext.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        notificationManager.notify(NOTIFICATION_ID, notification)
    }
    
    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                NOTIFICATION_CHANNEL_ID,
                "Scheduled Messages",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Notifications for scheduled message reminders"
            }
            
            val notificationManager = applicationContext.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            notificationManager.createNotificationChannel(channel)
        }
    }
}