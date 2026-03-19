import { InlineKeyboard } from "grammy";
import { MENUS } from "../data/menus";
import { Menu } from "../types";

/**
 * Builds an InlineKeyboard from menu data
 * 
 * @param menuKey - The menu ID (e.g., "main", "analytics")
 * @returns InlineKeyboard object that Grammy can send
 */
export function buildMenuKeyboard(menuKey: string): InlineKeyboard {
  const menu = MENUS[menuKey];
  
  // If menu doesn't exist, return empty keyboard
  if (!menu) {
    return new InlineKeyboard();
  }

  // Create new keyboard
  const keyboard = new InlineKeyboard();

  // Special case for channel menu
  if (menuKey === "channel") {
    keyboard
      .url("📢 Open Channel", "https://t.me/og_channel_1") // Replace with your channel
      .row()
      .text("← Back to Main", "main");
    return keyboard;
  }

  // Add each row of buttons
  menu.buttons.forEach((row, rowIndex) => {
    row.forEach((button, btnIndex) => {
      // Add button with text and callback_data
      keyboard.text(button.text, button.callback_data);
      
      // If not last button in row, move to next column
      if (btnIndex < row.length - 1) {
        // Buttons stay in same row
      }
    });
    
    // After each row, start new row (except last row)
    if (rowIndex < menu.buttons.length - 1) {
      keyboard.row();
    }
  });

  return keyboard;
}

/**
 * Gets menu data by key
 * 
 * @param menuKey - The menu ID
 * @returns Menu object or undefined
 */
export function getMenu(menuKey: string): Menu | undefined {
  return MENUS[menuKey];
}

/**
 * Checks if a menu exists
 * 
 * @param menuKey - The menu ID
 * @returns true if menu exists
 */
export function menuExists(menuKey: string): boolean {
  return menuKey in MENUS;
}