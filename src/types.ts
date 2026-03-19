// Define TypeScript interfaces for type safety

export interface MenuButton {
  text: string;           // Text shown on button (e.g., "📊 View Stats")
  callback_data: string;  // Unique ID for this button (e.g., "stats")
}

export interface Menu {
  message: string;        // Message text above buttons
  buttons: MenuButton[][]; // 2D array: each inner array is a row of buttons
  parseMode?: "Markdown" | "HTML"; // Optional text formatting
}

export interface MenuData {
  [key: string]: Menu;    // Object with menu IDs as keys
}