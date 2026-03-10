// 1. INITIAL DATA (Used only if no history is saved)
const initialChats = [
    {
        id: 1,
        name: "Fatima Ali",
        avatar: "https://ui-avatars.com/api/?name=Fatima+Ali&background=e91e63&color=fff",
        lastMsg: "I will arrive in 10 minutes.",
        time: "10:00 AM",
        messages: [
            { text: "Hello! Is the cleaning confirmed?", from: "me", time: "09:55 AM" },
            { text: "Yes ma'am, I am on my way.", from: "them", time: "09:58 AM" },
            { text: "I will arrive in 10 minutes.", from: "them", time: "10:00 AM" }
        ]
    },
    {
        id: 2,
        name: "Support Team",
        avatar: "https://ui-avatars.com/api/?name=Support&background=333&color=fff",
        lastMsg: "Thank you for your feedback!",
        time: "Yesterday",
        messages: [
            { text: "My last booking was great!", from: "me", time: "Yesterday" },
            { text: "Thank you for your feedback!", from: "them", time: "Yesterday" }
        ]
    }
];

let activeChatId = null;
let allChats = [];

// 2. LOAD & RENDER CHATS
document.addEventListener('DOMContentLoaded', () => {
    // Load from memory or use initial data
    const saved = localStorage.getItem('bareera_chats');
    if (saved) {
        allChats = JSON.parse(saved);
    } else {
        allChats = initialChats;
        saveChats(); // Save initial data to start
    }
    
    renderChatList();
});

function renderChatList() {
    const list = document.getElementById('chat-list');
    list.innerHTML = '';
    
    allChats.forEach(chat => {
        const item = document.createElement('div');
        item.className = 'chat-item';
        item.onclick = () => openChat(chat.id);
        
        item.innerHTML = `
            <img src="${chat.avatar}" class="chat-avatar">
            <div class="chat-details">
                <h4>${chat.name}</h4>
                <p>${chat.lastMsg}</p>
            </div>
            <span class="chat-time">${chat.time}</span>
        `;
        list.appendChild(item);
    });
}

// 3. OPEN CONVERSATION
function openChat(id) {
    activeChatId = id;
    const chat = allChats.find(c => c.id === id);
    
    document.getElementById('chat-name').innerText = chat.name;
    const container = document.getElementById('messages-container');
    container.innerHTML = ''; 
    
    // Render History
    chat.messages.forEach(msg => {
        const div = document.createElement('div');
        div.className = `msg ${msg.from === 'me' ? 'sent' : 'received'}`;
        div.innerHTML = `${msg.text}<span class="msg-time">${msg.time}</span>`;
        container.appendChild(div);
    });

    document.getElementById('conversation-screen').classList.remove('hidden');
    scrollToBottom();
}

function closeChat() {
    document.getElementById('conversation-screen').classList.add('hidden');
    renderChatList(); // Refresh list to show new "last message"
}

// 4. SEND MESSAGE LOGIC
function sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();
    if(!text) return;

    // Get current time
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Add to UI
    addMessageToUI(text, 'me', timeString);

    // 2. Save to Data
    const chat = allChats.find(c => c.id === activeChatId);
    chat.messages.push({ text: text, from: 'me', time: timeString });
    chat.lastMsg = text;
    chat.time = timeString;
    saveChats();

    // Clear input
    input.value = '';

    // 3. Simulate Reply
    setTimeout(() => {
        const replyText = "Ok, I have noted that!";
        addMessageToUI(replyText, 'them', timeString);
        
        chat.messages.push({ text: replyText, from: 'them', time: timeString });
        chat.lastMsg = replyText;
        saveChats();
        
    }, 1500);
}

function addMessageToUI(text, from, time) {
    const container = document.getElementById('messages-container');
    const div = document.createElement('div');
    div.className = `msg ${from === 'me' ? 'sent' : 'received'}`;
    div.innerHTML = `${text}<span class="msg-time">${time}</span>`;
    container.appendChild(div);
    scrollToBottom();
}

function saveChats() {
    localStorage.setItem('bareera_chats', JSON.stringify(allChats));
}

function scrollToBottom() {
    const container = document.getElementById('messages-container');
    container.scrollTop = container.scrollHeight;
}

function callCleaner() {
    alert("Calling Cleaner...");
}