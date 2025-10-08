package com.scheduledmessenger.data.repository

import androidx.work.WorkManager
import com.scheduledmessenger.data.database.dao.ScheduledMessageDao
import com.scheduledmessenger.data.database.entity.ScheduledMessage
import com.scheduledmessenger.data.model.MessageStatus
import com.scheduledmessenger.data.model.SendMethod
import kotlinx.coroutines.test.runTest
import org.junit.Before
import org.junit.Test
import org.mockito.Mock
import org.mockito.MockitoAnnotations
import org.mockito.kotlin.verify
import org.mockito.kotlin.whenever
import java.util.*

class ScheduledMessageRepositoryTest {

    @Mock
    private lateinit var scheduledMessageDao: ScheduledMessageDao

    @Mock
    private lateinit var workManager: WorkManager

    private lateinit var repository: ScheduledMessageRepository

    @Before
    fun setup() {
        MockitoAnnotations.openMocks(this)
        repository = ScheduledMessageRepository(scheduledMessageDao, workManager)
    }

    @Test
    fun `scheduleMessage should throw exception for past date`() = runTest {
        val pastTime = System.currentTimeMillis() - 1000
        val scheduledMessage = ScheduledMessage(
            id = "test-id",
            recipientId = "recipient-1",
            messageText = "Test message",
            scheduledEpochMs = pastTime,
            sendMethod = SendMethod.REMINDER_ONLY
        )

        try {
            repository.scheduleMessage(scheduledMessage)
            assert(false) { "Expected IllegalArgumentException" }
        } catch (e: IllegalArgumentException) {
            assert(e.message == "Cannot schedule message in the past")
        }
    }

    @Test
    fun `scheduleMessage should save message and enqueue work`() = runTest {
        val futureTime = System.currentTimeMillis() + 60000 // 1 minute from now
        val scheduledMessage = ScheduledMessage(
            id = "test-id",
            recipientId = "recipient-1",
            messageText = "Test message",
            scheduledEpochMs = futureTime,
            sendMethod = SendMethod.REMINDER_ONLY
        )

        val messageId = repository.scheduleMessage(scheduledMessage)

        assert(messageId == "test-id")
        verify(scheduledMessageDao).insertScheduledMessage(scheduledMessage.copy(workRequestId = messageId))
    }

    @Test
    fun `cancelScheduledMessage should update status and cancel work`() = runTest {
        val messageId = "test-id"
        val workRequestId = UUID.randomUUID().toString()
        val scheduledMessage = ScheduledMessage(
            id = messageId,
            recipientId = "recipient-1",
            messageText = "Test message",
            scheduledEpochMs = System.currentTimeMillis() + 60000,
            workRequestId = workRequestId
        )

        whenever(scheduledMessageDao.getScheduledMessageById(messageId)).thenReturn(scheduledMessage)

        repository.cancelScheduledMessage(messageId)

        verify(workManager).cancelWorkById(UUID.fromString(workRequestId))
        verify(scheduledMessageDao).updateMessageStatus(messageId, MessageStatus.CANCELLED)
    }
}