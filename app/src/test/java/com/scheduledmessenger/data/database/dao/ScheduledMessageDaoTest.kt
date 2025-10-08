package com.scheduledmessenger.data.database.dao

import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.scheduledmessenger.data.database.AppDatabase
import com.scheduledmessenger.data.database.entity.Contact
import com.scheduledmessenger.data.database.entity.ScheduledMessage
import com.scheduledmessenger.data.model.MessageStatus
import com.scheduledmessenger.data.model.SendMethod
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.test.runTest
import org.junit.After
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class ScheduledMessageDaoTest {

    private lateinit var database: AppDatabase
    private lateinit var scheduledMessageDao: ScheduledMessageDao
    private lateinit var contactDao: ContactDao

    @Before
    fun setup() {
        database = Room.inMemoryDatabaseBuilder(
            ApplicationProvider.getApplicationContext(),
            AppDatabase::class.java
        ).allowMainThreadQueries().build()
        
        scheduledMessageDao = database.scheduledMessageDao()
        contactDao = database.contactDao()
    }

    @After
    fun teardown() {
        database.close()
    }

    @Test
    fun insertAndGetScheduledMessage() = runTest {
        // Insert a contact first
        val contact = Contact("1", "Test Contact", "+1234567890")
        contactDao.insertContact(contact)

        val scheduledMessage = ScheduledMessage(
            id = "test-id",
            recipientId = "1",
            messageText = "Test message",
            scheduledEpochMs = System.currentTimeMillis() + 60000,
            sendMethod = SendMethod.REMINDER_ONLY
        )

        scheduledMessageDao.insertScheduledMessage(scheduledMessage)

        val retrieved = scheduledMessageDao.getScheduledMessageById("test-id")
        assert(retrieved != null)
        assert(retrieved?.messageText == "Test message")
        assert(retrieved?.sendMethod == SendMethod.REMINDER_ONLY)
    }

    @Test
    fun updateMessageStatus() = runTest {
        val contact = Contact("1", "Test Contact", "+1234567890")
        contactDao.insertContact(contact)

        val scheduledMessage = ScheduledMessage(
            id = "test-id",
            recipientId = "1",
            messageText = "Test message",
            scheduledEpochMs = System.currentTimeMillis() + 60000,
            status = MessageStatus.PENDING
        )

        scheduledMessageDao.insertScheduledMessage(scheduledMessage)
        scheduledMessageDao.updateMessageStatus("test-id", MessageStatus.SENT)

        val updated = scheduledMessageDao.getScheduledMessageById("test-id")
        assert(updated?.status == MessageStatus.SENT)
    }

    @Test
    fun getScheduledMessagesByStatus() = runTest {
        val contact = Contact("1", "Test Contact", "+1234567890")
        contactDao.insertContact(contact)

        val pendingMessage = ScheduledMessage(
            id = "pending-id",
            recipientId = "1",
            messageText = "Pending message",
            scheduledEpochMs = System.currentTimeMillis() + 60000,
            status = MessageStatus.PENDING
        )

        val sentMessage = ScheduledMessage(
            id = "sent-id",
            recipientId = "1",
            messageText = "Sent message",
            scheduledEpochMs = System.currentTimeMillis() + 120000,
            status = MessageStatus.SENT
        )

        scheduledMessageDao.insertScheduledMessage(pendingMessage)
        scheduledMessageDao.insertScheduledMessage(sentMessage)

        val pendingMessages = scheduledMessageDao.getScheduledMessagesByStatus(MessageStatus.PENDING).first()
        assert(pendingMessages.size == 1)
        assert(pendingMessages[0].id == "pending-id")

        val sentMessages = scheduledMessageDao.getScheduledMessagesByStatus(MessageStatus.SENT).first()
        assert(sentMessages.size == 1)
        assert(sentMessages[0].id == "sent-id")
    }
}