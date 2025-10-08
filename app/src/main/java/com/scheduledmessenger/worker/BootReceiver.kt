package com.scheduledmessenger.worker

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import androidx.work.*
import com.scheduledmessenger.data.database.AppDatabase
import com.scheduledmessenger.data.model.MessageStatus
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import java.util.concurrent.TimeUnit

class BootReceiver : BroadcastReceiver() {
    
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED || 
            intent.action == Intent.ACTION_MY_PACKAGE_REPLACED) {
            
            // Reschedule pending messages after boot
            CoroutineScope(Dispatchers.IO).launch {
                reschedulePendingMessages(context)
            }
        }
    }
    
    private suspend fun reschedulePendingMessages(context: Context) {
        val database = AppDatabase.create(context)
        val scheduledMessageDao = database.scheduledMessageDao()
        val workManager = WorkManager.getInstance(context)
        
        // Get all pending messages
        val pendingMessages = scheduledMessageDao.getScheduledMessagesByStatus(MessageStatus.PENDING)
        
        pendingMessages.collect { messages ->
            messages.forEach { scheduledMessage ->
                val currentTime = System.currentTimeMillis()
                val delay = scheduledMessage.scheduledEpochMs - currentTime
                
                if (delay > 0) {
                    // Reschedule the message
                    val workRequest = OneTimeWorkRequestBuilder<MessageSchedulerWorker>()
                        .setInitialDelay(delay, TimeUnit.MILLISECONDS)
                        .setInputData(
                            Data.Builder()
                                .putString("messageId", scheduledMessage.id)
                                .build()
                        )
                        .addTag("scheduled_message_${scheduledMessage.id}")
                        .build()
                    
                    // Update work request ID
                    scheduledMessageDao.updateWorkRequestId(
                        scheduledMessage.id, 
                        workRequest.id.toString()
                    )
                    
                    workManager.enqueue(workRequest)
                } else {
                    // Message time has passed, mark as failed
                    scheduledMessageDao.updateMessageStatus(
                        scheduledMessage.id, 
                        MessageStatus.FAILED
                    )
                }
            }
        }
    }
}