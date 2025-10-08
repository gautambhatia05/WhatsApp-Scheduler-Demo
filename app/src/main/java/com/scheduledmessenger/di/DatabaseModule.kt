package com.scheduledmessenger.di

import android.content.Context
import androidx.work.WorkManager
import com.scheduledmessenger.data.database.AppDatabase
import com.scheduledmessenger.data.database.dao.ContactDao
import com.scheduledmessenger.data.database.dao.MessageDao
import com.scheduledmessenger.data.database.dao.ScheduledMessageDao
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object DatabaseModule {
    
    @Provides
    @Singleton
    fun provideAppDatabase(@ApplicationContext context: Context): AppDatabase {
        return AppDatabase.create(context)
    }
    
    @Provides
    fun provideContactDao(database: AppDatabase): ContactDao = database.contactDao()
    
    @Provides
    fun provideMessageDao(database: AppDatabase): MessageDao = database.messageDao()
    
    @Provides
    fun provideScheduledMessageDao(database: AppDatabase): ScheduledMessageDao = database.scheduledMessageDao()
    
    @Provides
    @Singleton
    fun provideWorkManager(@ApplicationContext context: Context): WorkManager {
        return WorkManager.getInstance(context)
    }
}