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

    // --- Knowledge Base (Sourced from site content) ---
    const knowledgeBase = {
        services: {
            drains: {
                title: "Drain Cleaning & Professional Hydro-jetting",
                details: "We handle everything from sink lines and bathtub drains to mainline backups. We specialize in professional hydro-jetting and electric snaking to clear grease, sludge, and roots.",
                keywords: ["drain", "clog", "hydro-jet", "hydrojet", "snake", "snaking", "backup", "sewer line"]
            },
            water_heaters: {
                title: "Water Heater Repairs & Installation",
                details: "We service all major brands (Bradford White, Rheem, State) for both traditional tank and tankless systems. Traditional units typically last 8-12 years. We specialize in troubleshooting thermocouples and dip tubes to save you money.",
                keywords: ["heater", "hot water", "tankless", "tank", "rheems", "bradford", "white", "cold shower"]
            },
            gas_lines: {
                title: "Certified Gas Line Services",
                details: "As licensed plumbers, we are certified to install and repair gas lines for water heaters, fireplaces, dryers, stoves, outdoor grills, and lighting accents. Safety is our priority.",
                keywords: ["gas", "methane", "propane", "leak", "fire", "grill", "stove", "fireplace"]
            },
            sewer: {
                title: "Sewer Line Replacement",
                details: "We provide comprehensive sewer replacements using high-quality materials to ensure long-term reliability for your home's waste system.",
                keywords: ["sewer", "replacement", "pipe", "line", "waste"]
            },
            fixtures: {
                title: "Faucets, Sinks, Toilets, Showers & Baths",
                details: "We repair and install all major bathroom and kitchen fixtures. Whether it's a running toilet, a dripping faucet, or a full shower valve replacement, we've got you covered.",
                keywords: ["toilet", "faucet", "sink", "shower", "bath", "tap", "flush", "running"]
            },
            garbage_disposals: {
                title: "Garbage Disposal Specials",
                details: "We offer specialized installation and repair for high-quality garbage disposal units. Check out our specials page for the latest deals!",
                keywords: ["disposal", "garbage", "kitchen", "grinding"]
            }
        },
        business: {
            service_area: "League City, Houston, Clear Lake, Pearland, Galveston, Alvin, Baytown, Bellaire, and many other surrounding communities in the Greater Houston Metro area.",
            hours: "We are available 24/7 for emergency plumbing services. Plumbing disasters don't follow a 9-to-5 schedule, and neither do we.",
            licensing: "We are 100% Licensed & Insured. Our Responsible Master Plumber is Stephen Sanders (MPL # 36502), regulated by the Texas State Board of Plumbing Examiners.",
            contact: "You can reach us at (832) 736-9561 or via email at service@texasmasterplumber.net.",
            location: "203 W. League City Parkway, League City, TX 77573"
        }
    };

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `ai-msg ${sender}`;
        msgDiv.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    const fallbacks = [
        "I'm here specifically to help with your plumbing needs. Could you rephrase your question so I can assist you better with our services?",
        "As a plumbing specialist AI, I'm focused on pipes, drains, and water systems. How can I help you with those today?",
        "I'm not quite sure how to answer that in the context of plumbing. Are you experiencing a leak, or do you need a service appointment?"
    ];

    const offTopicMessage = "I apologize, but I cannot reply to this question as it falls outside my designated boundary. I am here specifically to assist you with our plumbing services and provide information related to your home's water and gas systems. If you have any plumbing-related questions, I'm more than happy to help!";

    const offTopicKeywords = [
        "war", "russia", "ukraine", "politics", "president", "election", "biden", "trump", "putin",
        "movie", "film", "music", "song", "celebrity", "sports", "football", "basketball", "soccer",
        "weather", "news", "finance", "stock", "crypto", "bitcoin", "recipe", "cooking", "food",
        "game", "video game", "travel", "vacation"
    ];

    function findKnowledgeMatch(input) {
        const lowerInput = input.toLowerCase();
        
        // Check for off-topic first
        if (offTopicKeywords.some(keyword => lowerInput.includes(keyword))) {
            return offTopicMessage;
        }

        // Check business details - License/Master Plumber
        if (/license|insure|master|stephen|sanders|mpl|who.*plumber/i.test(lowerInput)) {
            return `Yes, we are highly regulated professionals. **${knowledgeBase.business.licensing}**. Our technical team is lead by a Master Plumber with decades of experience.`;
        }
        
        // Service area
        if (/area|location|city|where|serve|town/i.test(lowerInput)) {
            return `We proudly serve **${knowledgeBase.business.service_area}**. Our physical location is ${knowledgeBase.business.location} and we dispatch experts throughout the region.`;
        }
        
        // Hours / Emergency
        if (/hour|open|time|emergency|24|night|morning/i.test(lowerInput)) {
            return knowledgeBase.business.hours + " For immediate assistance, specifically at odd hours, please call us at (832) 736-9561.";
        }
        
        // Contact
        if (/phone|number|call|contact|email|reach/i.test(lowerInput)) {
            return `Our dispatch team is standing by to take your call! **${knowledgeBase.business.contact}**.`;
        }

        // Check specific services
        for (const key in knowledgeBase.services) {
            const service = knowledgeBase.services[key];
            if (service.keywords.some(keyword => lowerInput.includes(keyword))) {
                return `**Expert Insight on ${service.title}:**\n\n${service.details}\n\nOur team is equipped with specialized tools to handle exactly this type of situation. Do you need a technician to visit you? Call us at (832) 736-9561!`;
            }
        }

        return null;
    }

    // --- Intent Engine ---
    const intents = [
        {
            test: (input) => /(how are you|how do you do|how are things|how's it going|how are ya)/i.test(input),
            reply: () => {
                const replies = [
                    "I'm doing great, thanks for asking! Yeah, I am fully working and ready to help you with any plumbing needs. How can I assist you today?",
                    "I'm doing well and fully operational! It's a busy day for plumbing inquiries, but I have plenty of time for you. What's on your mind?",
                    "I'm functioning perfectly! Thank you for the friendly greeting. I'm here to provide expert guidance on any plumbing challenges you might be facing."
                ];
                return replies[Math.floor(Math.random() * replies.length)];
            }
        },
        {
            test: (input) => /are you working|you working|are you there|you there|awake/i.test(input),
            reply: () => "Yeah, I am fully working and ready to assist you! What can I help you with today?"
        },
        {
            test: (input) => /joke|funny|make me laugh|tell me a joke/i.test(input),
            reply: () => "Why did the plumber fall asleep on the job? Because his work was too draining! 😄 But seriously, I'm here to help with any real plumbing issues you might have. What do you need?"
        },
        {
            test: (input) => /who are you|what are you|your name|are you real/i.test(input),
            reply: () => "I am the **Texas Master Plumber AI Assistant**, a specialized intelligence designed to provide immediate, expert support for plumbing-related inquiries. While I am an AI, I am powered by decades of industry knowledge from the Texas Master Plumber team."
        },
        {
            test: (input) => /what service|do you offer|what do you do|offerings/i.test(input),
            reply: () => {
                let list = "";
                for (const key in knowledgeBase.services) {
                    list += `• ${knowledgeBase.services[key].title}\n`;
                }
                return `As the Texas Master Plumber AI, I can confirm we offer a full range of expert solutions:\n\n${list}\nWe also provide 24/7 emergency support. What specific plumbing issue can I help with?`;
            }
        },
        {
            test: (input) => /price|cost|how much|fee|quote|estimate|charge/i.test(input),
            reply: () => "Providing an accurate quote without seeing the specific situation is tricky for an AI, as plumbing variables vary widely. However, we offer **free local inspections** and estimates! To get a precise figure, I recommend calling our dispatch team at **(832) 736-9561**."
        },
        {
            test: (input) => /^(hello|hi|hey|greetings|howdy)(!|\.)?$/i.test(input) || /hello|hi |hey |greetings|howdy/i.test(input),
            reply: () => {
                const greetings = [
                    "Hello there! I am your AI Plumbing Assistant. It's great to connect with you. How can I help you with your home systems today?",
                    "Hi! Welcome to Texas Master Plumber. I'm here and ready to help. What kind of plumbing situation are you dealing with?",
                    "Greetings! I'm having a great day, and I hope you are too. What can I assist you with today?"
                ];
                return greetings[Math.floor(Math.random() * greetings.length)];
            }
        },
        {
            test: (input) => /thank|thanks|appreciate/i.test(input),
            reply: () => "You're very welcome! Providing clear, technical support is what I was built for. If any other questions arise, don't hesitate to ask."
        }
    ];

    let messageHistory = [
        { role: 'assistant', content: "Hi! I am the Texas Master Plumber AI Assistant. How can I help you today?" }
    ];

    async function processInput() {
        const userInput = chatInput.value;
        if (!userInput.trim()) return;
        
        addMessage(userInput, 'user');
        messageHistory.push({ role: 'user', content: userInput });
        
        chatInput.value = '';
        charCount.innerText = '0';

        // Add a placeholder message for the bot response
        const botMsgDiv = document.createElement('div');
        botMsgDiv.className = 'ai-msg bot';
        botMsgDiv.innerHTML = '<span class="typing-dots">...</span>';
        chatBody.appendChild(botMsgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;

        try {
            // Robust URL detection
            let apiUrl = '/api/chat';
            const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.hostname === '';
            
            if (isLocal) {
                apiUrl = 'http://localhost:3000/api/chat';
            }
            
            console.log('AI Assistant: Connecting to', apiUrl);

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000);

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    messages: messageHistory
                }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                console.error('AI Assistant: API response not OK', response.status);
                throw new Error('API server unreachable');
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let botText = '';
            botMsgDiv.innerHTML = ''; // Clear typing indicator

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                const lines = chunk.split('\n');

                for (const line of lines) {
                    if (line.trim().startsWith('data:')) {
                        try {
                            const data = JSON.parse(line.replace('data:', '').trim());
                            if (data.content) {
                                botText += data.content;
                                botMsgDiv.innerHTML = botText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
                                chatBody.scrollTop = chatBody.scrollHeight;
                            }
                            if (data.done) break;
                        } catch (e) {}
                    }
                }
            }

            // Save the complete assistant message to history
            messageHistory.push({ role: 'assistant', content: botText });

        } catch (error) {
            console.error('AI Error:', error);
            // Fallback to local logic if backend is down
            const knowledgeMatch = findKnowledgeMatch(userInput);
            let fallbackResponse = '';
            
            if (knowledgeMatch) {
                fallbackResponse = knowledgeMatch;
            } else {
                let intentMatch = false;
                for (const intent of intents) {
                    if (intent.test(userInput)) {
                        fallbackResponse = intent.reply();
                        intentMatch = true;
                        break;
                    }
                }
                if (!intentMatch) {
                    fallbackResponse = fallbacks[Math.floor(Math.random() * fallbacks.length)];
                }
            }
            
            botMsgDiv.innerHTML = fallbackResponse.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
            messageHistory.push({ role: 'assistant', content: fallbackResponse });
        }
    }

    chatSend.addEventListener('click', processInput);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            processInput();
        }
    });
});
