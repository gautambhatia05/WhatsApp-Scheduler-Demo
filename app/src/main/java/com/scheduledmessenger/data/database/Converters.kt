package com.scheduledmessenger.data.database

import androidx.room.TypeConverter
import com.scheduledmessenger.data.model.MessageStatus
import com.scheduledmessenger.data.model.SendMethod

class Converters {
    
    @TypeConverter
    fun fromMessageStatus(status: MessageStatus): String = status.name
    
    @TypeConverter
    fun toMessageStatus(status: String): MessageStatus = MessageStatus.valueOf(status)
    
    @TypeConverter
    fun fromSendMethod(method: SendMethod): String = method.name
    
    @TypeConverter
    fun toSendMethod(method: String): SendMethod = SendMethod.valueOf(method)
}