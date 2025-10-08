package com.scheduledmessenger.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.scheduledmessenger.data.database.entity.Contact
import com.scheduledmessenger.data.database.entity.ScheduledMessage
import com.scheduledmessenger.data.repository.ContactRepository
import com.scheduledmessenger.data.repository.ScheduledMessageRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.launch
import javax.inject.Inject

data class ScheduledMessageWithContact(
    val scheduledMessage: ScheduledMessage,
    val contact: Contact?
)

@HiltViewModel
class ScheduledMessagesViewModel @Inject constructor(
    private val scheduledMessageRepository: ScheduledMessageRepository,
    private val contactRepository: ContactRepository
) : ViewModel() {
    
    private val _scheduledMessages = MutableStateFlow<List<ScheduledMessage>>(emptyList())
    private val _contacts = MutableStateFlow<List<Contact>>(emptyList())
    
    private val _scheduledMessagesWithContacts = MutableStateFlow<List<ScheduledMessageWithContact>>(emptyList())
    val scheduledMessagesWithContacts: StateFlow<List<ScheduledMessageWithContact>> = _scheduledMessagesWithContacts.asStateFlow()
    
    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()
    
    init {
        loadData()
    }
    
    private fun loadData() {
        viewModelScope.launch {
            _isLoading.value = true
            
            // Combine scheduled messages with contacts
            combine(
                scheduledMessageRepository.getAllScheduledMessages(),
                contactRepository.getAllContacts()
            ) { messages, contacts ->
                _scheduledMessages.value = messages
                _contacts.value = contacts
                
                messages.map { message ->
                    val contact = contacts.find { it.id == message.recipientId }
                    ScheduledMessageWithContact(message, contact)
                }
            }.collect { messagesWithContacts ->
                _scheduledMessagesWithContacts.value = messagesWithContacts
                _isLoading.value = false
            }
        }
    }
    
    fun cancelScheduledMessage(scheduledMessage: ScheduledMessage) {
        viewModelScope.launch {
            try {
                scheduledMessageRepository.cancelScheduledMessage(scheduledMessage.id)
            } catch (e: Exception) {
                // Handle error
            }
        }
    }
    
    fun deleteScheduledMessage(scheduledMessage: ScheduledMessage) {
        viewModelScope.launch {
            try {
                scheduledMessageRepository.deleteScheduledMessage(scheduledMessage)
            } catch (e: Exception) {
                // Handle error
            }
        }
    }
}