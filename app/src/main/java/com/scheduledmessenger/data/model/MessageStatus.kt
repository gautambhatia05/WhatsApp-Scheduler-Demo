package com.scheduledmessenger.data.model

enum class MessageStatus {
    PENDING,
    SENT,
    FAILED,
    CANCELLED
}

enum class SendMethod {
    REMINDER_ONLY,
    AUTO_SEND
}