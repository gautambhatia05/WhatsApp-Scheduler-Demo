package com.scheduledmessenger.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.scheduledmessenger.data.database.entity.Contact
import com.scheduledmessenger.data.database.entity.ScheduledMessage
import com.scheduledmessenger.data.model.SendMethod
import com.scheduledmessenger.data.repository.ContactRepository
import com.scheduledmessenger.data.repository.ScheduledMessageRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import java.util.UUID
import javax.inject.Inject

@HiltViewModel
class ScheduleMessageViewModel @Inject constructor(
    private val scheduledMessageRepository: ScheduledMessageRepository,
    private val contactRepository: ContactRepository
) : ViewModel() {
    
    private val _contacts = MutableStateFlow<List<Contact>>(emptyList())
    val contacts: StateFlow<List<Contact>> = _contacts.asStateFlow()
    
    private val _selectedContact = MutableStateFlow<Contact?>(null)
    val selectedContact: StateFlow<Contact?> = _selectedContact.asStateFlow()
    
    private val _messageText = MutableStateFlow("")
    val messageText: StateFlow<String> = _messageText.asStateFlow()
    
    private val _selectedDateTime = MutableStateFlow<Long?>(null)
    val selectedDateTime: StateFlow<Long?> = _selectedDateTime.asStateFlow()
    
    private val _sendMethod = MutableStateFlow(SendMethod.REMINDER_ONLY)
    val sendMethod: StateFlow<SendMethod> = _sendMethod.asStateFlow()
    
    private val _isScheduling = MutableStateFlow(false)
    val isScheduling: StateFlow<Boolean> = _isScheduling.asStateFlow()
    
    private val _scheduleResult = MutableStateFlow<Result<String>?>(null)
    val scheduleResult: StateFlow<Result<String>?> = _scheduleResult.asStateFlow()
    
    init {
        loadContacts()
    }
    
    private fun loadContacts() {
        viewModelScope.launch {
            contactRepository.getAllContacts().collect { contactList ->
                _contacts.value = contactList
            }
        }
    }
    
    fun selectContact(contact: Contact) {
        _selectedContact.value = contact
    }
    
    fun updateMessageText(text: String) {
        _messageText.value = text
    }
    
    fun updateDateTime(epochMs: Long) {
        _selectedDateTime.value = epochMs
    }
    
    fun updateSendMethod(method: SendMethod) {
        _sendMethod.value = method
    }
    
    fun scheduleMessage() {
        val contact = _selectedContact.value
        val message = _messageText.value.trim()
        val dateTime = _selectedDateTime.value
        
        if (contact == null || message.isEmpty() || dateTime == null) {
            _scheduleResult.value = Result.failure(IllegalArgumentException("Please fill all fields"))
            return
        }
        
        if (dateTime <= System.currentTimeMillis()) {
            _scheduleResult.value = Result.failure(IllegalArgumentException("Please select a future date and time"))
            return
        }
        
        viewModelScope.launch {
            _isScheduling.value = true
            try {
                val scheduledMessage = ScheduledMessage(
                    id = UUID.randomUUID().toString(),
                    recipientId = contact.id,
                    messageText = message,
                    scheduledEpochMs = dateTime,
                    sendMethod = _sendMethod.value
                )
                
                val messageId = scheduledMessageRepository.scheduleMessage(scheduledMessage)
                _scheduleResult.value = Result.success(messageId)
                
                // Reset form
                resetForm()
                
            } catch (e: Exception) {
                _scheduleResult.value = Result.failure(e)
            } finally {
                _isScheduling.value = false
            }
        }
    }
    
    fun clearResult() {
        _scheduleResult.value = null
    }
    
    private fun resetForm() {
        _selectedContact.value = null
        _messageText.value = ""
        _selectedDateTime.value = null
        _sendMethod.value = SendMethod.REMINDER_ONLY
    }
}