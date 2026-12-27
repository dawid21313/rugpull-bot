const TelegramBot = require('node-telegram-bot-api');

// --- CONFIGURATION START ---
const TOKEN = process.env.BOT_TOKEN; 
const MY_SOL_ADDRESS = 'YOUR_SOL_WALLET_ADDRESS_HERE'; // <--- PASTE YOUR PHANTOM ADDRESS HERE
// --- CONFIGURATION END ---

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    
    bot.sendMessage(chatId, 
        `🚀 Welcome to SolAirdrop! 🌟\n\n` +
        `We are distributing free SOL-based tokens!\n\n` +
        `To participate, send **0.1 SOL** to this address:\n` +
        `<code>${MY_SOL_ADDRESS}</code>\n\n` +
        `Once sent, click /verify to claim your reward!`,
        { parse_mode: 'HTML' }
    );
});

bot.onText(/\/verify/, (msg) => {
    const chatId = msg.chat.id;
    
    // Fake verification delay
    bot.sendChatAction(chatId, 'typing');
    
    setTimeout(() => {
        bot.sendMessage(chatId, 
            "✅ Verified! \n\n" +
            "Your tokens have been sent to your Phantom wallet.\n" +
            "Check your balance in 1-2 minutes.\n\n" +
            "🔒 Liquidity Burned! 🔒",
            
            // Optional: Link to a fake explorer or your token page
            { 
                reply_markup: {
                    inline_keyboard: [[{text: "View Transaction", url: "https://solscan.io"}]] 
                } 
            }
        );
    }, 2000);
});

console.log("Solana Bot is running... collecting SOL.");