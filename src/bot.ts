import { Bot } from "grammy";
import { config } from "./config";
import { buildMenuKeyboard, getMenu, menuExists } from "./handlers/menuHandler";

// Create bot instance with your token
const bot = new Bot(config.BOT_TOKEN);

/**
 * Handle /start command
 * This runs when user first starts the bot or types /start
 */
bot.command("start", async (ctx) => {
  const mainMenu = getMenu("main");
  const keyboard = buildMenuKeyboard("main");

  await ctx.reply(mainMenu!.message, {
    reply_markup: keyboard,
    parse_mode: mainMenu!.parseMode,
  });
});

/**
 * Handle all button clicks (callback queries)
 * This runs whenever user clicks any inline button
 */
bot.on("callback_query:data", async (ctx) => {
  // Get the callback_data from clicked button
  const callbackData = ctx.callbackQuery.data;

  // Check if this menu exists
  if (!menuExists(callbackData)) {
    // If menu doesn't exist, show error
    await ctx.answerCallbackQuery({
      text: "❌ Invalid option. Please try again.",
      show_alert: true, // Shows popup alert
    });
    return;
  }

  // Get menu data and build keyboard
  const menu = getMenu(callbackData);
  const keyboard = buildMenuKeyboard(callbackData);

  // Answer the callback query (removes loading animation from button)
  await ctx.answerCallbackQuery();

  // Edit the message to show new menu
  // This updates existing message instead of sending new one (cleaner UI)
  await ctx.editMessageText(menu!.message, {
    reply_markup: keyboard,
    parse_mode: menu!.parseMode,
  });
});

/**
 * Error handler - catches any errors
 */
bot.catch((err) => {
  console.error("Error occurred:", err);
});

/**
 * Start the bot
 */
console.log("🤖 Bot is starting...");
bot.start();
console.log("✅ Bot is running!");