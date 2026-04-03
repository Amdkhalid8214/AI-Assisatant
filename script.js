document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');
    const voiceButton = document.getElementById('voiceButton');

    let typingIndicator = null;

    function createAvatar(src, alt = 'Avatar') {
        const avatar = document.createElement('img');
        avatar.src = src;
        avatar.alt = alt;
        avatar.classList.add('message-avatar');
        return avatar;
    }

    function createMessageBubble(message, className) {
        const bubble = document.createElement('div');
        bubble.classList.add('message-bubble', className);
        bubble.textContent = message;
        return bubble;
    }

    function addMessage(sender, message) {
        const messageWrapper = document.createElement('div');
        const isBot = sender === 'bot';

        messageWrapper.classList.add('message-wrapper', isBot ? 'bot-wrapper' : 'user-wrapper');

        const avatar = createAvatar(isBot ? 'c.jpg' : 'user.jpg', isBot ? 'Bot Avatar' : 'User Avatar');
        const bubble = createMessageBubble(message, isBot ? 'bot' : 'user');

        if (isBot) {
            messageWrapper.append(avatar, bubble);
        } else {
            messageWrapper.append(bubble, avatar);
        }

        chatMessages.appendChild(messageWrapper);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTypingIndicator() {
        if (typingIndicator) return;

        typingIndicator = document.createElement('div');
        typingIndicator.classList.add('typing-indicator');

        const avatar = createAvatar('c.jpg', 'Bot Avatar');
        const bubble = document.createElement('div');
        bubble.classList.add('message-bubble');
        bubble.innerHTML = '<span>.</span><span>.</span><span>.</span>';

        typingIndicator.append(avatar, bubble);
        chatMessages.appendChild(typingIndicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function hideTypingIndicator() {
        if (typingIndicator) {
            typingIndicator.remove();
            typingIndicator = null;
        }
    }

    async function sendMessage() {
        const message = userInput.value.trim();
        if (!message) return;

        addMessage('user', message);
        userInput.value = '';
        showTypingIndicator();

        try {
            const response = await fetch('http://127.0.0.1:5000/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message })
            });

            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const data = await response.json();
            hideTypingIndicator();
            addMessage('bot', data.reply);
            speakBotText(data.reply); // auto-speak the response

        } catch (err) {
            console.error('Error fetching bot response:', err);
            hideTypingIndicator();
            addMessage('bot', `Error: Could not get a response. (${err.message})`);
        }
    }

    async function speakBotText(text) {
        try {
            const response = await fetch('http://127.0.0.1:5000/speak', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            if (!response.ok) {
                console.error('Failed to speak:', response.statusText);
            }
        } catch (err) {
            console.error('Speech error:', err);
        }
    }

    // Microphone-based voice input
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;

    voiceButton.addEventListener('click', () => {
        recognition.start();
    });

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        userInput.value = transcript;
        sendMessage();
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        addMessage('bot', `Voice recognition error: ${event.error}`);
    };

    // UI Event Listeners
    sendButton.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    addMessage('bot', 'Hello! How can I assist you today?');
});
