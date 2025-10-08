package com.scheduledmessenger.data.repository

import com.scheduledmessenger.data.database.dao.MessageDao
import com.scheduledmessenger.data.database.entity.Message
import kotlinx.coroutines.flow.Flow
import java.util.UUID
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class MessageRepository @Inject constructor(
    private val messageDao: MessageDao
) {
    
    fun getMessagesForContact(contactId: String): Flow<List<Message>> = 
        messageDao.getMessagesForContact(contactId)
    
    fun getAllMessages(): Flow<List<Message>> = messageDao.getAllMessages()
    
    suspend fun sendMessage(contactId: String, text: String) {
        val message = Message(
            id = UUID.randomUUID().toString(),
            contactId = contactId,
            text = text,
            timestamp = System.currentTimeMillis(),
            isFromMe = true
        )
        messageDao.insertMessage(message)
    }
    
    suspend fun insertMessage(message: Message) = messageDao.insertMessage(message)
    
    suspend fun deleteMessage(message: Message) = messageDao.deleteMessage(message)
}