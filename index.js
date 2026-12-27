const TelegramBot = require('node-telegram-bot-api');

// --- CONFIGURATION START ---
const TOKEN = process.env.BOT_TOKEN; 
const MY_WALLET_ADDRESS = '0xYOUR_ETH_ADDRESS_HERE'; // PUT YOUR WALLET ADDRESS HERE!
// --- CONFIGURATION END ---

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 
        `👋 Welcome! \n\n` +
        `We are doing a massive airdrop! 🚀\n\n` +
        `To qualify, send exactly 0.05 ETH to this address:\n` +
        `<code>${MY_WALLET_ADDRESS}</code>\n\n` +
        `Once sent, click /claim to receive your tokens!`,
        { parse_mode: 'HTML' }
    );
});

bot.onText(/\/claim/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendChatAction(chatId, 'typing');
    setTimeout(() => {
        bot.sendMessage(chatId, 
            "✅ Success! \n\n" +
            "Your tokens have been sent to your wallet.\n" +
            "Please wait 1-2 minutes for blockchain confirmation.\n\n" +
            "🔒 Contract is locked forever! 🔒"
        );
    }, 2000);
});

console.log("Bot is running... collecting funds.");