package com.scheduledmessenger.ui.screen

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.scheduledmessenger.ui.component.ScheduledMessageItem
import com.scheduledmessenger.ui.viewmodel.ScheduledMessagesViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ScheduledMessagesScreen(
    onBackClick: () -> Unit,
    viewModel: ScheduledMessagesViewModel = hiltViewModel()
) {
    val scheduledMessagesWithContacts by viewModel.scheduledMessagesWithContacts.collectAsState()
    val isLoading by viewModel.isLoading.collectAsState()
    
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Scheduled Messages") },
                navigationIcon = {
                    IconButton(onClick = onBackClick) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Back")
                    }
                }
            )
        }
    ) { paddingValues ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
        ) {
            if (isLoading) {
                CircularProgressIndicator(
                    modifier = Modifier.align(Alignment.Center)
                )
            } else if (scheduledMessagesWithContacts.isEmpty()) {
                Text(
                    text = "No scheduled messages",
                    modifier = Modifier.align(Alignment.Center),
                    style = MaterialTheme.typography.bodyLarge
                )
            } else {
                LazyColumn(
                    modifier = Modifier.fillMaxSize(),
                    contentPadding = PaddingValues(16.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(scheduledMessagesWithContacts) { messageWithContact ->
                        ScheduledMessageItem(
                            scheduledMessage = messageWithContact.scheduledMessage,
                            contact = messageWithContact.contact,
                            onCancel = {
                                viewModel.cancelScheduledMessage(messageWithContact.scheduledMessage)
                            },
                            onDelete = {
                                viewModel.deleteScheduledMessage(messageWithContact.scheduledMessage)
                            }
                        )
                    }
                }
            }
        }
    }
}