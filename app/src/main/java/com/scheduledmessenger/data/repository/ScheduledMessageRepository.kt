package com.scheduledmessenger.data.repository

import androidx.work.*
import com.scheduledmessenger.data.database.dao.ScheduledMessageDao
import com.scheduledmessenger.data.database.entity.ScheduledMessage
import com.scheduledmessenger.data.model.MessageStatus
import com.scheduledmessenger.worker.MessageSchedulerWorker
import kotlinx.coroutines.flow.Flow
import java.util.UUID
import java.util.concurrent.TimeUnit
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class ScheduledMessageRepository @Inject constructor(
    private val scheduledMessageDao: ScheduledMessageDao,
    private val workManager: WorkManager
) {
    
    fun getAllScheduledMessages(): Flow<List<ScheduledMessage>> = 
        scheduledMessageDao.getAllScheduledMessages()
    
    fun getPendingScheduledMessages(): Flow<List<ScheduledMessage>> = 
        scheduledMessageDao.getScheduledMessagesByStatus(MessageStatus.PENDING)
    
    suspend fun getScheduledMessageById(id: String): ScheduledMessage? = 
        scheduledMessageDao.getScheduledMessageById(id)
    
    suspend fun scheduleMessage(scheduledMessage: ScheduledMessage): String {
        val messageId = scheduledMessage.id.ifEmpty { UUID.randomUUID().toString() }
        val messageWithId = scheduledMessage.copy(id = messageId)
        
        // Calculate delay
        val currentTime = System.currentTimeMillis()
        val delay = scheduledMessage.scheduledEpochMs - currentTime
        
        if (delay <= 0) {
            throw IllegalArgumentException("Cannot schedule message in the past")
        }
        
        // Create WorkManager request
        val workRequest = OneTimeWorkRequestBuilder<MessageSchedulerWorker>()
            .setInitialDelay(delay, TimeUnit.MILLISECONDS)
            .setInputData(
                Data.Builder()
                    .putString("messageId", messageId)
                    .build()
            )
            .addTag("scheduled_message_$messageId")
            .build()
        
        // Save to database with work request ID
        val messageWithWorkId = messageWithId.copy(workRequestId = workRequest.id.toString())
        scheduledMessageDao.insertScheduledMessage(messageWithWorkId)
        
        // Enqueue work
        workManager.enqueue(workRequest)
        
        return messageId
    }
    
    suspend fun cancelScheduledMessage(messageId: String) {
        val scheduledMessage = scheduledMessageDao.getScheduledMessageById(messageId)
        scheduledMessage?.let { message ->
            // Cancel WorkManager job
            message.workRequestId?.let { workRequestId ->
                workManager.cancelWorkById(UUID.fromString(workRequestId))
            }
            
            // Update status
            scheduledMessageDao.updateMessageStatus(messageId, MessageStatus.CANCELLED)
        }
    }
    
    suspend fun updateScheduledMessage(scheduledMessage: ScheduledMessage) = 
        scheduledMessageDao.updateScheduledMessage(scheduledMessage)
    
    suspend fun updateMessageStatus(messageId: String, status: MessageStatus) = 
        scheduledMessageDao.updateMessageStatus(messageId, status)
    
    suspend fun deleteScheduledMessage(scheduledMessage: ScheduledMessage) {
        // Cancel work if pending
        scheduledMessage.workRequestId?.let { workRequestId ->
            workManager.cancelWorkById(UUID.fromString(workRequestId))
        }
        scheduledMessageDao.deleteScheduledMessage(scheduledMessage)
    }
}