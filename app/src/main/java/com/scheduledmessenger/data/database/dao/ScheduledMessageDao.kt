package com.scheduledmessenger.data.database.dao

import androidx.room.*
import com.scheduledmessenger.data.database.entity.ScheduledMessage
import com.scheduledmessenger.data.model.MessageStatus
import kotlinx.coroutines.flow.Flow

@Dao
interface ScheduledMessageDao {
    
    @Query("SELECT * FROM scheduled_messages ORDER BY scheduledEpochMs ASC")
    fun getAllScheduledMessages(): Flow<List<ScheduledMessage>>
    
    @Query("SELECT * FROM scheduled_messages WHERE status = :status ORDER BY scheduledEpochMs ASC")
    fun getScheduledMessagesByStatus(status: MessageStatus): Flow<List<ScheduledMessage>>
    
    @Query("SELECT * FROM scheduled_messages WHERE id = :id")
    suspend fun getScheduledMessageById(id: String): ScheduledMessage?
    
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertScheduledMessage(scheduledMessage: ScheduledMessage)
    
    @Update
    suspend fun updateScheduledMessage(scheduledMessage: ScheduledMessage)
    
    @Delete
    suspend fun deleteScheduledMessage(scheduledMessage: ScheduledMessage)
    
    @Query("UPDATE scheduled_messages SET status = :status WHERE id = :id")
    suspend fun updateMessageStatus(id: String, status: MessageStatus)
    
    @Query("UPDATE scheduled_messages SET workRequestId = :workRequestId WHERE id = :id")
    suspend fun updateWorkRequestId(id: String, workRequestId: String)
}