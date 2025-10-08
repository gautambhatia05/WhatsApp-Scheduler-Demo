package com.scheduledmessenger.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.scheduledmessenger.data.database.entity.Contact
import com.scheduledmessenger.data.repository.ContactRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class ContactsViewModel @Inject constructor(
    private val contactRepository: ContactRepository
) : ViewModel() {
    
    private val _contacts = MutableStateFlow<List<Contact>>(emptyList())
    val contacts: StateFlow<List<Contact>> = _contacts.asStateFlow()
    
    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()
    
    init {
        loadContacts()
        initializeMockContacts()
    }
    
    private fun loadContacts() {
        viewModelScope.launch {
            contactRepository.getAllContacts().collect { contactList ->
                _contacts.value = contactList
            }
        }
    }
    
    private fun initializeMockContacts() {
        viewModelScope.launch {
            _isLoading.value = true
            try {
                contactRepository.insertMockContacts()
            } finally {
                _isLoading.value = false
            }
        }
    }
    
    fun addContact(name: String, phoneNumber: String) {
        viewModelScope.launch {
            val contact = Contact(
                id = System.currentTimeMillis().toString(),
                name = name,
                phoneNumber = phoneNumber
            )
            contactRepository.insertContact(contact)
        }
    }
}