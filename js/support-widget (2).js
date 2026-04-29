document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.innerHTML = `
        #glowing-ai-widget { position: fixed; bottom: 24px; right: 24px; z-index: 999999; font-family: 'Inter', system-ui, sans-serif; display: flex; flex-direction: column; align-items: flex-end; }
        .floating-ai-button { position: relative; width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.5s ease; cursor: pointer; border: 2px solid rgba(255, 255, 255, 0.2); background: linear-gradient(135deg, rgba(99,102,241,0.8) 0%, rgba(168,85,247,0.8) 100%); box-shadow: 0 0 20px rgba(139, 92, 246, 0.7), 0 0 40px rgba(124, 58, 237, 0.5), 0 0 60px rgba(109, 40, 217, 0.3); margin-top: 16px; }
        .floating-ai-button:hover { transform: scale(1.1) rotate(5deg); box-shadow: 0 0 30px rgba(139, 92, 246, 0.9), 0 0 50px rgba(124, 58, 237, 0.7), 0 0 70px rgba(109, 40, 217, 0.5); }
        .floating-ai-button.open { transform: rotate(90deg); }
        .floating-ai-button .inner-glow { position: absolute; inset: 0; border-radius: 50%; border: 2px solid rgba(255,255,255,0.1); }
        .floating-ai-button .shimmer { position: absolute; inset: 0; border-radius: 50%; background: linear-gradient(to bottom, rgba(255,255,255,0.2), transparent); opacity: 0.3; }
        .floating-ai-button .ping-anim { position: absolute; inset: 0; border-radius: 50%; background-color: #6366f1; animation: ai-ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; opacity: 0.2; }
        @keyframes ai-ping { 75%, 100% { transform: scale(1.5); opacity: 0; } }
        .chat-ui-window { width: 400px; max-width: calc(100vw - 48px); display: none; flex-direction: column; border-radius: 24px; background: linear-gradient(to bottom right, rgba(39,39,42,0.9), rgba(24,24,27,0.95)); border: 1px solid rgba(113,113,122,0.5); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); backdrop-filter: blur(16px); overflow: hidden; animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; position: relative; }
        @keyframes popIn { 0% { opacity: 0; transform: scale(0.8) translateY(20px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
        .chat-ui-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 24px 8px; }
        .chat-ui-title { display: flex; align-items: center; gap: 6px; }
        .chat-ui-dot { width: 8px; height: 8px; border-radius: 50%; background-color: #22c55e; animation: ai-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes ai-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        .chat-ui-badges { display: flex; align-items: center; gap: 8px; }
        .badge-gray { padding: 4px 8px; font-size: 10px; font-weight: 600; background: rgba(39,39,42,0.6); color: #d4d4d8; border-radius: 12px; }
        .badge-blue { padding: 4px 8px; font-size: 10px; font-weight: 600; background: rgba(37,99,235,0.1); color: #60a5fa; border: 1px solid rgba(37,99,235,0.2); border-radius: 12px; }
        .chat-ui-body { position: relative; flex: 1; max-height: 40vh; min-height: 15vh; overflow-y: auto; padding: 16px 24px; display: flex; flex-direction: column; gap: 12px; scrollbar-width: none; }
        .chat-ui-body::-webkit-scrollbar { display: none; }
        .ai-msg { max-width: 85%; padding: 12px 16px; border-radius: 16px; font-size: 14px; line-height: 1.5; color: #f4f4f5; }
        .ai-msg.bot { background: rgba(63, 63, 70, 0.5); align-self: flex-start; border-bottom-left-radius: 4px; border: 1px solid rgba(255,255,255,0.05); }
        .ai-msg.user { background: linear-gradient(135deg, rgba(99,102,241,0.8), rgba(168,85,247,0.8)); align-self: flex-end; border-bottom-right-radius: 4px; box-shadow: 0 4px 12px rgba(139, 92, 246, 0.2); }
        .chat-ui-input-area { position: relative; overflow: hidden; display: flex; flex-direction: column; }
        .chat-ui-textarea { width: calc(100% - 48px); margin: 0 24px; padding: 16px 0; background: transparent; border: none; outline: none; resize: none; font-size: 15px; line-height: 1.6; color: #f4f4f5; height: 60px; scrollbar-width: none; }
        .chat-ui-textarea::placeholder { color: #71717a; }
        .chat-ui-controls { padding: 0 24px 16px; display: flex; align-items: center; justify-content: space-between; }
        .chat-send-btn { position: relative; padding: 12px; background: linear-gradient(to right, #2563eb, #3b82f6); border: none; border-radius: 12px; color: white; cursor: pointer; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 0 0 0 rgba(37,99,235,0.4); transition: all 0.3s; display: flex; align-items: center; justify-content: center; }
        .chat-send-btn:hover { transform: scale(1.1) rotate(-2deg); box-shadow: 0 10px 25px rgba(37,99,235,0.4); background: linear-gradient(to right, #3b82f6, #60a5fa); }
        .icon-svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    `;
    document.head.appendChild(style);

    const widget = document.createElement('div');
    widget.id = 'glowing-ai-widget';
    widget.innerHTML = `
        <div class="chat-ui-window" id="glowing-ai-window">
            <div class="chat-ui-header">
                <div class="chat-ui-title">
                    <div class="chat-ui-dot"></div>
                    <span style="font-size:12px; color:#a1a1aa; font-weight:500;">AI Assistant</span>
                </div>
                <div class="chat-ui-badges">
                    <span class="badge-gray">TMP-AI</span>
                    <span class="badge-blue">Pro</span>
                    <button id="glowing-ai-close" style="background:none; border:none; color:#a1a1aa; cursor:pointer;">
                        <svg class="icon-svg" style="width:16px; height:16px;" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
            </div>
            <div class="chat-ui-body" id="glowing-ai-body">
                <div class="ai-msg bot">Hi! I am the Texas Master Plumber AI Assistant. How can I help you today?</div>
            </div>
            <div class="chat-ui-input-area">
                <textarea class="chat-ui-textarea" id="glowing-ai-input" placeholder="What would you like to explore today? Ask anything..."></textarea>
            </div>
            <div class="chat-ui-controls">
                <div style="font-size:11px; color:#52525b; font-weight:500;"><span id="glowing-ai-char">0</span>/2000</div>
                <button class="chat-send-btn" id="glowing-ai-send"><svg class="icon-svg" viewBox="0 0 24 24" style="width:18px;height:18px;"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></button>
            </div>
            <div style="position:absolute; inset:0; pointer-events:none; border-radius:24px; background: linear-gradient(135deg, rgba(37,99,235,0.05), transparent, rgba(147,51,234,0.05)); z-index:0;"></div>
        </div>
        <button class="floating-ai-button" id="glowing-ai-btn">
            <div class="shimmer"></div><div class="inner-glow"></div><div class="ping-anim"></div>
            <div style="position:relative; z-index:10; color:white; display:flex; align-items:center; justify-content:center;" id="glowing-ai-icon">
                <svg class="icon-svg" style="width:32px; height:32px;" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>
            </div>
        </button>
    `;
    document.body.appendChild(widget);

    const btnOpen = document.getElementById('glowing-ai-btn');
    const iconContainer = document.getElementById('glowing-ai-icon');
    const btnClose = document.getElementById('glowing-ai-close');
    const chatWindow = document.getElementById('glowing-ai-window');
    const chatBody = document.getElementById('glowing-ai-body');
    const chatInput = document.getElementById('glowing-ai-input');
    const chatSend = document.getElementById('glowing-ai-send');
    const charCount = document.getElementById('glowing-ai-char');

    let isOpen = false;

    function toggleChat() {
        isOpen = !isOpen;
        if (isOpen) {
            chatWindow.style.display = 'flex';
            btnOpen.classList.add('open');
            iconContainer.innerHTML = `<svg class="icon-svg" style="width:32px; height:32px;" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
            chatInput.focus();
        } else {
            chatWindow.style.display = 'none';
            btnOpen.classList.remove('open');
            iconContainer.innerHTML = `<svg class="icon-svg" style="width:32px; height:32px;" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>`;
        }
    }

    btnOpen.addEventListener('click', toggleChat);
    btnClose.addEventListener('click', () => { if(isOpen) toggleChat(); });

    chatInput.addEventListener('input', () => {
        charCount.innerText = chatInput.value.length;
    });

    // --- Chat history (kept in memory for context) ---
    const chatHistory = [];
    let isSending = false;

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `ai-msg ${sender === 'user' ? 'user' : 'bot'}`;
        msgDiv.innerHTML = String(text)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
        return msgDiv;
    }

    function showTypingIndicator() {
        const dots = document.createElement('div');
        dots.className = 'ai-msg bot';
        dots.id = 'glowing-ai-typing';
        dots.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        chatBody.appendChild(dots);
        chatBody.scrollTop = chatBody.scrollHeight;
        return dots;
    }

    // Inject typing-dot animation styles once
    const tStyle = document.createElement('style');
    tStyle.innerHTML = `
        .typing-dot { display:inline-block; width:6px; height:6px; margin:0 2px; background:#a1a1aa; border-radius:50%; opacity:0.4; animation: tmp-typing 1.2s infinite ease-in-out; }
        .typing-dot:nth-child(2){ animation-delay:0.2s; }
        .typing-dot:nth-child(3){ animation-delay:0.4s; }
        @keyframes tmp-typing { 0%,80%,100% { transform: scale(0.7); opacity:0.3; } 40% { transform: scale(1); opacity:1; } }
    `;
    document.head.appendChild(tStyle);

    async function sendToAI(userInput) {
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userInput,
                    history: chatHistory.slice(-12)
                })
            });
            const data = await res.json().catch(() => ({}));
            return (data && (data.reply || data.error)) ||
                "Sorry, I had trouble responding. Please call us at (832) 736-9561.";
        } catch (e) {
            return "I can't reach my brain right now. Please call (832) 736-9561 and our team will help right away.";
        }
    }

    async function processInput() {
        if (isSending) return;
        const userInput = chatInput.value.trim();
        if (!userInput) return;

        isSending = true;
        chatSend.disabled = true;
        chatSend.style.opacity = '0.6';

        addMessage(userInput, 'user');
        chatHistory.push({ role: 'user', text: userInput });
        chatInput.value = '';
        charCount.innerText = '0';

        const typingEl = showTypingIndicator();
        const reply = await sendToAI(userInput);
        typingEl.remove();

        addMessage(reply, 'bot');
        chatHistory.push({ role: 'model', text: reply });

        isSending = false;
        chatSend.disabled = false;
        chatSend.style.opacity = '1';
        chatInput.focus();
    }

    chatSend.addEventListener('click', processInput);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            processInput();
        }
    });
});
