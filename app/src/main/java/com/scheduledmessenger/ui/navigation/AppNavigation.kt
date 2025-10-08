package com.scheduledmessenger.ui.navigation

import androidx.compose.runtime.Composable
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import com.scheduledmessenger.ui.screen.ChatScreen
import com.scheduledmessenger.ui.screen.ContactsScreen
import com.scheduledmessenger.ui.screen.ScheduleMessageScreen
import com.scheduledmessenger.ui.screen.ScheduledMessagesScreen
import com.scheduledmessenger.ui.screen.SettingsScreen

@Composable
fun AppNavigation(navController: NavHostController) {
    NavHost(
        navController = navController,
        startDestination = "contacts"
    ) {
        composable("contacts") {
            ContactsScreen(
                onContactClick = { contactId ->
                    navController.navigate("chat/$contactId")
                },
                onScheduleMessageClick = {
                    navController.navigate("schedule_message")
                },
                onScheduledMessagesClick = {
                    navController.navigate("scheduled_messages")
                },
                onSettingsClick = {
                    navController.navigate("settings")
                }
            )
        }
        
        composable("chat/{contactId}") { backStackEntry ->
            val contactId = backStackEntry.arguments?.getString("contactId") ?: ""
            ChatScreen(
                contactId = contactId,
                onBackClick = {
                    navController.popBackStack()
                },
                onScheduleMessageClick = {
                    navController.navigate("schedule_message")
                }
            )
        }
        
        composable("schedule_message") {
            ScheduleMessageScreen(
                onBackClick = {
                    navController.popBackStack()
                },
                onMessageScheduled = {
                    navController.popBackStack()
                }
            )
        }
        
        composable("scheduled_messages") {
            ScheduledMessagesScreen(
                onBackClick = {
                    navController.popBackStack()
                }
            )
        }
        
        composable("settings") {
            SettingsScreen(
                onBackClick = {
                    navController.popBackStack()
                }
            )
        }
    }
}