// src/utils/telegram.js

const ORDER_BOT_TOKEN = '8789869846:AAGW6b6E7_KgAw5Ktl7H2_5mJ0REIPImODc'; 
const ORDER_CHAT_ID = '7104319512';   

export const sendOrderToTelegram = async (orderData) => {
  let message = '';

  if (typeof orderData === 'string') {
    try {
      const parsed = JSON.parse(orderData);
      message = formatOrderMessage(parsed);
    } catch {
      message = orderData;
    }
  } else {
    message = formatOrderMessage(orderData);
  }

  return sendTelegramMessage(ORDER_BOT_TOKEN, ORDER_CHAT_ID, message);
};


const formatOrderMessage = (data) => {
  const items = Array.isArray(data) ? data : [data];

  let totalAmount = 0;
  const itemsList = items.map((item, index) => {
    const title = item.title || item.name || `${item.category || 'Product'} #${item.id || ''}`;
    const size = item.size
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    const itemTotal = price * qty;
    totalAmount += itemTotal;


    let sizeStr = '';
    if (item.size) {
      sizeStr = Array.isArray(item.size) 
        ? item.size.map(s => typeof s === 'object' ? s.label : s).join(', ')
        : (typeof item.size === 'object' ? item.size.label : item.size);
    } else if (item.selectedSize) {
      sizeStr = item.selectedSize;
    }

    const colorStr = item.selectedColor ? ` | Color: ${item.selectedColor}` : '';

    return `<b>${index + 1}. ${title}</b>\n` +
           `   • <b>Size:</b> ${sizeStr || 'N/A'}${colorStr}\n` +
           `   • <b>Price:</b> $${price.toFixed(2)} × ${qty} = <b>$${itemTotal.toFixed(2)}</b>`;
  }).join('\n\n');

  return `
🛍️ <b>NEW ORDER RECEIVED</b>
━━━━━━━━━━━━━━━━━━━

${itemsList}

━━━━━━━━━━━━━━━━━━━
💰 <b>Total Amount:</b> <b>$${totalAmount.toFixed(2)}</b>
📅 <b>Date:</b> ${new Date().toLocaleString('km-KH')}
  `.trim();
};

const sendTelegramMessage = async (token, chatId, message) => {
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
        disable_web_page_preview: false,
      }),
    });

    const data = await response.json();
    return data.ok;
  } catch (error) {
    console.error('Failed to send Telegram message:', error);
    return false;
  }
};