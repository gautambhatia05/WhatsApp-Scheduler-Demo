package com.scheduledmessenger.data.database.entity

import androidx.room.Entity
import androidx.room.PrimaryKey
import androidx.room.ForeignKey
import com.scheduledmessenger.data.model.MessageStatus
import com.scheduledmessenger.data.model.SendMethod

@Entity(
    tableName = "scheduled_messages",
    foreignKeys = [
        ForeignKey(
            entity = Contact::class,
            parentColumns = ["id"],
            childColumns = ["recipientId"],
            onDelete = ForeignKey.CASCADE
        )
    ]
)
data class ScheduledMessage(
    @PrimaryKey
    val id: String,
    val recipientId: String,
    val messageText: String,
    val scheduledEpochMs: Long,
    val repeatRule: String? = null, // Future feature for recurring messages
    val status: MessageStatus = MessageStatus.PENDING,
    val sendMethod: SendMethod = SendMethod.REMINDER_ONLY,
    val createdAt: Long = System.currentTimeMillis(),
    val workRequestId: String? = null // WorkManager request ID for cancellation
)