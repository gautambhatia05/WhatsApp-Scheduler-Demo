package com.scheduledmessenger.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.scheduledmessenger.data.database.entity.Contact
import com.scheduledmessenger.data.database.entity.Message
import com.scheduledmessenger.data.repository.ContactRepository
import com.scheduledmessenger.data.repository.MessageRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class ChatViewModel @Inject constructor(
    private val messageRepository: MessageRepository,
    private val contactRepository: ContactRepository
) : ViewModel() {
    
    private val _messages = MutableStateFlow<List<Message>>(emptyList())
    val messages: StateFlow<List<Message>> = _messages.asStateFlow()
    
    private val _contact = MutableStateFlow<Contact?>(null)
    val contact: StateFlow<Contact?> = _contact.asStateFlow()
    
    private val _messageText = MutableStateFlow("")
    val messageText: StateFlow<String> = _messageText.asStateFlow()
    
    fun loadChat(contactId: String) {
        viewModelScope.launch {
            // Load contact
            _contact.value = contactRepository.getContactById(contactId)
            
            // Load messages
            messageRepository.getMessagesForContact(contactId).collect { messageList ->
                _messages.value = messageList
            }
        }
    }
    
    fun updateMessageText(text: String) {
        _messageText.value = text
    }
    
    fun sendMessage() {
        val contactId = _contact.value?.id ?: return
        val text = _messageText.value.trim()
        
        if (text.isNotEmpty()) {
            viewModelScope.launch {
                messageRepository.sendMessage(contactId, text)
                _messageText.value = ""
            }
        }
    }
}