package com.scheduledmessenger.data.repository

import com.scheduledmessenger.data.database.dao.ContactDao
import com.scheduledmessenger.data.database.entity.Contact
import kotlinx.coroutines.flow.Flow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class ContactRepository @Inject constructor(
    private val contactDao: ContactDao
) {
    
    fun getAllContacts(): Flow<List<Contact>> = contactDao.getAllContacts()
    
    suspend fun getContactById(id: String): Contact? = contactDao.getContactById(id)
    
    suspend fun insertContact(contact: Contact) = contactDao.insertContact(contact)
    
    suspend fun insertMockContacts() {
        val mockContacts = listOf(
            Contact("1", "Alice Johnson", "+1234567890"),
            Contact("2", "Bob Smith", "+1234567891"),
            Contact("3", "Charlie Brown", "+1234567892"),
            Contact("4", "Diana Prince", "+1234567893"),
            Contact("5", "Eve Wilson", "+1234567894")
        )
        contactDao.insertContacts(mockContacts)
    }
    
    suspend fun deleteContact(contact: Contact) = contactDao.deleteContact(contact)
}