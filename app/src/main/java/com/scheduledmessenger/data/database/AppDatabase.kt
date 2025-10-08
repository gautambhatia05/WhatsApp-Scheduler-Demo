package com.scheduledmessenger.data.database

import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.TypeConverters
import android.content.Context
import com.scheduledmessenger.data.database.dao.ContactDao
import com.scheduledmessenger.data.database.dao.MessageDao
import com.scheduledmessenger.data.database.dao.ScheduledMessageDao
import com.scheduledmessenger.data.database.entity.Contact
import com.scheduledmessenger.data.database.entity.Message
import com.scheduledmessenger.data.database.entity.ScheduledMessage

@Database(
    entities = [Contact::class, Message::class, ScheduledMessage::class],
    version = 1,
    exportSchema = false
)
@TypeConverters(Converters::class)
abstract class AppDatabase : RoomDatabase() {
    abstract fun contactDao(): ContactDao
    abstract fun messageDao(): MessageDao
    abstract fun scheduledMessageDao(): ScheduledMessageDao

    companion object {
        const val DATABASE_NAME = "scheduled_messenger_db"
        
        fun create(context: Context): AppDatabase {
            return Room.databaseBuilder(
                context,
                AppDatabase::class.java,
                DATABASE_NAME
            ).build()
        }
    }
}