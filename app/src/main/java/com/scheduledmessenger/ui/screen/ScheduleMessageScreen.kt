package com.scheduledmessenger.ui.screen

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.scheduledmessenger.data.model.SendMethod
import com.scheduledmessenger.ui.component.ContactSelectionItem
import com.scheduledmessenger.ui.component.DateTimePickerDialog
import com.scheduledmessenger.ui.viewmodel.ScheduleMessageViewModel
import java.text.SimpleDateFormat
import java.util.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ScheduleMessageScreen(
    onBackClick: () -> Unit,
    onMessageScheduled: () -> Unit,
    viewModel: ScheduleMessageViewModel = hiltViewModel()
) {
    val contacts by viewModel.contacts.collectAsState()
    val selectedContact by viewModel.selectedContact.collectAsState()
    val messageText by viewModel.messageText.collectAsState()
    val selectedDateTime by viewModel.selectedDateTime.collectAsState()
    val sendMethod by viewModel.sendMethod.collectAsState()
    val isScheduling by viewModel.isScheduling.collectAsState()
    val scheduleResult by viewModel.scheduleResult.collectAsState()
    
    var showContactPicker by remember { mutableStateOf(false) }
    var showDateTimePicker by remember { mutableStateOf(false) }
    
    val dateTimeFormat = SimpleDateFormat("MMM dd, yyyy 'at' HH:mm", Locale.getDefault())
    
    // Handle schedule result
    LaunchedEffect(scheduleResult) {
        scheduleResult?.let { result ->
            if (result.isSuccess) {
                onMessageScheduled()
            }
            viewModel.clearResult()
        }
    }
    
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Schedule Message") },
                navigationIcon = {
                    IconButton(onClick = onBackClick) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Back")
                    }
                }
            )
        }
    ) { paddingValues ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Contact selection
            OutlinedTextField(
                value = selectedContact?.name ?: "",
                onValueChange = { },
                label = { Text("Select Contact") },
                readOnly = true,
                modifier = Modifier.fillMaxWidth(),
                trailingIcon = {
                    TextButton(onClick = { showContactPicker = true }) {
                        Text("Choose")
                    }
                }
            )
            
            // Message text
            OutlinedTextField(
                value = messageText,
                onValueChange = viewModel::updateMessageText,
                label = { Text("Message") },
                modifier = Modifier.fillMaxWidth(),
                minLines = 3,
                maxLines = 5
            )
            
            // Date and time selection
            OutlinedTextField(
                value = selectedDateTime?.let { dateTimeFormat.format(Date(it)) } ?: "",
                onValueChange = { },
                label = { Text("Schedule Date & Time") },
                readOnly = true,
                modifier = Modifier.fillMaxWidth(),
                trailingIcon = {
                    IconButton(onClick = { showDateTimePicker = true }) {
                        Icon(Icons.Default.DateRange, contentDescription = "Pick Date & Time")
                    }
                }
            )
            
            // Send method selection
            Text(
                text = "Send Method",
                style = MaterialTheme.typography.titleMedium
            )
            
            Column {
                Row(
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    RadioButton(
                        selected = sendMethod == SendMethod.REMINDER_ONLY,
                        onClick = { viewModel.updateSendMethod(SendMethod.REMINDER_ONLY) }
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Column {
                        Text("Reminder Only")
                        Text(
                            "Show notification to remind you to send",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
                
                Row(
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    RadioButton(
                        selected = sendMethod == SendMethod.AUTO_SEND,
                        onClick = { viewModel.updateSendMethod(SendMethod.AUTO_SEND) }
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Column {
                        Text("Auto-Send")
                        Text(
                            "Automatically send message (requires accessibility permission)",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
            
            Spacer(modifier = Modifier.weight(1f))
            
            // Schedule button
            Button(
                onClick = viewModel::scheduleMessage,
                modifier = Modifier.fillMaxWidth(),
                enabled = !isScheduling && selectedContact != null && 
                         messageText.isNotBlank() && selectedDateTime != null
            ) {
                if (isScheduling) {
                    CircularProgressIndicator(
                        modifier = Modifier.size(16.dp),
                        strokeWidth = 2.dp
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                }
                Text("Schedule Message")
            }
        }
    }
    
    // Contact picker dialog
    if (showContactPicker) {
        AlertDialog(
            onDismissRequest = { showContactPicker = false },
            title = { Text("Select Contact") },
            text = {
                LazyColumn {
                    items(contacts) { contact ->
                        ContactSelectionItem(
                            contact = contact,
                            onClick = {
                                viewModel.selectContact(contact)
                                showContactPicker = false
                            }
                        )
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { showContactPicker = false }) {
                    Text("Cancel")
                }
            }
        )
    }
    
    // Date time picker
    if (showDateTimePicker) {
        DateTimePickerDialog(
            onDateTimeSelected = { epochMs ->
                viewModel.updateDateTime(epochMs)
                showDateTimePicker = false
            },
            onDismiss = { showDateTimePicker = false }
        )
    }
}