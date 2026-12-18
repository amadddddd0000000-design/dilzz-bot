const TOKEN = process.env.BOT_TOKEN;
let offset = 0;

async function send(chatId, text, replyMarkup) {
  await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, reply_markup: replyMarkup })
  });
}

async function poll() {
  while (true) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${TOKEN}/getUpdates?offset=${offset}&timeout=30`);
      const data = await res.json();
      for (const u of data.result || []) {
        offset = u.update_id + 1;
        const msg = u.message;
        if (!msg || !msg.text) continue;
        const chatId = msg.chat.id;
        const name = msg.from.first_name || 'Bro';
        if (msg.text === '/start') {
          await send(chatId, `Halo ${name}! 👋\nSelamat datang di Bot Dilzz!\n\nKetik /menu untuk lihat menu.`, {
            inline_keyboard: [[{ text: '📋 Menu', callback_data: 'menu' }]]
          });
        } else if (msg.text === '/menu') {
          await send(chatId, '📋 MENU DILZZ\n\n1. /start - Mulai bot\n2. /menu - Lihat menu\n\nOwner: @DilzzOficiall');
        }
      }
    } catch (e) { console.log('retry...'); }
  }
}
poll();
console.log('Bot Dilzz Jalan!');
