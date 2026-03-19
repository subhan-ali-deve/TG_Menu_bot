import { MenuData } from "../types";

// This is your menu tree structure - dummy data for now
export const MENUS: MenuData = {
  
  // Main menu - first screen users see
  main: {
    message: "🏠 *Main Menu*\n\nWelcome! Please choose an option:",
    buttons: [
      [{ text: "📊 Analytics", callback_data: "analytics" }],
      [{ text: "⚙️ Settings", callback_data: "settings" }],
      [{ text: "📢 Join Channel", callback_data: "channel" }], // NEW BUTTON
      [{ text: "ℹ️ Help", callback_data: "help" }],
    ],
    parseMode: "Markdown",
  },

    // Add new menu for channel
  channel: {
    message:
      "📢 *Our Channel*\n\nJoin our channel for:\n✅ Latest updates\n✅ Exclusive content\n✅ Tips & tricks\n\nClick below to join!",
    buttons: [
      // This button will open your channel (external link - not callback)
      // Note: We need to modify menu handler to support URL buttons
    ],
    parseMode: "Markdown",
  },


  // Analytics submenu
  analytics: {
    message: "📊 *Analytics Menu*\n\nSelect analytics type:",
    buttons: [
      [
        { text: "📅 Daily Stats", callback_data: "analytics_daily" },
        { text: "📆 Weekly Stats", callback_data: "analytics_weekly" },
      ],
      [{ text: "📈 Monthly Stats", callback_data: "analytics_monthly" }],
      [{ text: "← Back to Main", callback_data: "main" }],
    ],
    parseMode: "Markdown",
  },

  // Settings submenu
  settings: {
    message: "⚙️ *Settings Menu*\n\nConfigure your preferences:",
    buttons: [
      [{ text: "🔔 Notifications", callback_data: "settings_notifications" }],
      [{ text: "🌐 Language", callback_data: "settings_language" }],
      [{ text: "👤 Profile", callback_data: "settings_profile" }],
      [{ text: "← Back to Main", callback_data: "main" }],
    ],
    parseMode: "Markdown",
  },

  // Help menu
  help: {
    message: "ℹ️ *Help & Support*\n\nHow can we help you?",
    buttons: [
      [{ text: "📖 Documentation", callback_data: "help_docs" }],
      [{ text: "💬 Contact Support", callback_data: "help_support" }],
      [{ text: "← Back to Main", callback_data: "main" }],
    ],
    parseMode: "Markdown",
  },

  // Result screens (end of menu tree - show info instead of more menus)
  analytics_daily: {
    message: "📅 *Daily Statistics*\n\n👥 Users: 1,234\n📈 Growth: +5.2%\n⏰ Updated: Just now",
    buttons: [[{ text: "← Back to Analytics", callback_data: "analytics" }]],
    parseMode: "Markdown",
  },

  analytics_weekly: {
    message: "📆 *Weekly Statistics*\n\n👥 Users: 8,567\n📈 Growth: +12.8%\n⏰ Updated: 2 hours ago",
    buttons: [[{ text: "← Back to Analytics", callback_data: "analytics" }]],
    parseMode: "Markdown",
  },

  analytics_monthly: {
    message: "📈 *Monthly Statistics*\n\n👥 Users: 34,521\n📈 Growth: +23.4%\n⏰ Updated: Today",
    buttons: [[{ text: "← Back to Analytics", callback_data: "analytics" }]],
    parseMode: "Markdown",
  },

  settings_notifications: {
    message: "🔔 *Notification Settings*\n\n✅ Email notifications: ON\n✅ Push notifications: ON\n❌ SMS alerts: OFF",
    buttons: [[{ text: "← Back to Settings", callback_data: "settings" }]],
    parseMode: "Markdown",
  },

  settings_language: {
    message: "🌐 *Language Settings*\n\nCurrent: English 🇬🇧\n\nAvailable: English, Spanish, French, German",
    buttons: [[{ text: "← Back to Settings", callback_data: "settings" }]],
    parseMode: "Markdown",
  },

  settings_profile: {
    message: "👤 *Profile Settings*\n\n📧 Email: user@example.com\n👤 Username: @johndoe\n📅 Joined: Jan 2024",
    buttons: [[{ text: "← Back to Settings", callback_data: "settings" }]],
    parseMode: "Markdown",
  },

  help_docs: {
    message: "📖 *Documentation*\n\nVisit our docs at:\nhttps://docs.example.com\n\nFind guides, tutorials, and API reference.",
    buttons: [[{ text: "← Back to Help", callback_data: "help" }]],
    parseMode: "Markdown",
  },

  help_support: {
    message: "💬 *Contact Support*\n\nEmail: support@example.com\nChat: Available 24/7\nResponse time: < 2 hours",
    buttons: [[{ text: "← Back to Help", callback_data: "help" }]],
    parseMode: "Markdown",
  },
};