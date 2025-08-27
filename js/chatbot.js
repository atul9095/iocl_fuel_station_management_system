document.addEventListener('DOMContentLoaded', () => {
    const chatbotIcon = document.getElementById('chatbotIcon');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const closeChatbotBtn = document.getElementById('closeChatbot');
    const chatbotInput = document.getElementById('chatbotInput');
    const sendChatbotMessageBtn = document.getElementById('sendChatbotMessage');
    const chatbotMessages = document.getElementById('chatbotMessagesPage'); // Changed ID for dedicated page

    // Simple rule-based responses
    const responses = {
        "hello": "Hi there! I am IOCL Bot, your virtual assistant. I can answer questions about our fuel station services. Try asking about fuel types, prices, or how to use the system.",
        "hi": "Hello! I am IOCL Bot, your virtual assistant. I can answer questions about our fuel station services. Try asking about fuel types, prices, or how to use the system.",
        "how are you": "I'm a bot, so I don't have feelings, but I'm ready to help you!",
        "what can you do": "I can provide information about our fuel types and their prices, guide you on how to use the transaction history and dashboard, and give you our contact details.",
        "fuel types": "We offer Petrol and Diesel. Petrol is ₹100/liter and Diesel is ₹90/liter.",
        "price of petrol": "Petrol is ₹100 per liter.",
        "price of diesel": "Diesel is ₹90 per liter.",
        "transaction history": "You can view all your past transactions on the 'Transaction History' page. You can also search and sort them there.",
        "dashboard": "Our dashboard provides summary statistics like total transactions, total liters sold (Petrol & Diesel), and total revenue. It also has charts for fuel sales share and daily sales.",
        "contact": "You can find our contact details on the 'Contact' page, including our address, phone number, and email.",
        "about": "You can learn more about IOCL and this project on the 'About' page.",
        "regular customers": "The 'Regular Customers' page lists customers who have been marked as regular, along with their total visits.",
        "export data": "You can export your transaction history to an Excel-compatible CSV file from the 'Transaction History' page.",
        "dark mode": "You can toggle between dark and light mode using the moon/sun icon in the navigation bar.",
        "thank you": "You're most welcome! Is there anything else I can assist you with?",
        "bye": "Goodbye! Drive safe and have a great day.",
        "default": "I'm sorry, I don't understand that query. Please try rephrasing or ask about fuel types, prices, transaction history, dashboard, contact, or regular customers."
    };

    function addMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        messageDiv.textContent = message;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight; // Scroll to bottom
    }

    function getBotResponse(userMessage) {
        const lowerCaseMessage = userMessage.toLowerCase();

        // Check for specific keywords/phrases
        if (lowerCaseMessage.includes("hello") || lowerCaseMessage.includes("hi")) {
            return responses["hello"];
        } else if (lowerCaseMessage.includes("how are you")) {
            return responses["how are you"];
        } else if (lowerCaseMessage.includes("what can you do") || lowerCaseMessage.includes("help")) {
            return responses["what can you do"];
        } else if (lowerCaseMessage.includes("fuel types") || lowerCaseMessage.includes("types of fuel")) {
            return responses["fuel types"];
        } else if (lowerCaseMessage.includes("price") && lowerCaseMessage.includes("petrol")) {
            return responses["price of petrol"];
        } else if (lowerCaseMessage.includes("price") && lowerCaseMessage.includes("diesel")) {
            return responses["price of diesel"];
        } else if (lowerCaseMessage.includes("transaction history") || lowerCaseMessage.includes("past transactions")) {
            return responses["transaction history"];
        } else if (lowerCaseMessage.includes("dashboard") || lowerCaseMessage.includes("reports")) {
            return responses["dashboard"];
        } else if (lowerCaseMessage.includes("contact")) {
            return responses["contact"];
        } else if (lowerCaseMessage.includes("about")) {
            return responses["about"];
        } else if (lowerCaseMessage.includes("regular customers") || lowerCaseMessage.includes("favorite customers")) {
            return responses["regular customers"];
        } else if (lowerCaseMessage.includes("export") && lowerCaseMessage.includes("data")) {
            return responses["export data"];
        } else if (lowerCaseMessage.includes("dark mode") || lowerCaseMessage.includes("light mode") || lowerCaseMessage.includes("theme")) {
            return responses["dark mode"];
        } else if (lowerCaseMessage.includes("thank you") || lowerCaseMessage.includes("thanks")) {
            return responses["thank you"];
        } else if (lowerCaseMessage.includes("bye") || lowerCaseMessage.includes("goodbye")) {
            return responses["bye"];
        }
        return responses["default"];
    }

    function sendMessage() {
        const userMessage = chatbotInput.value.trim();
        if (userMessage === '') return;

        addMessage(userMessage, 'user');
        chatbotInput.value = '';

        setTimeout(() => {
            const botResponse = getBotResponse(userMessage);
            addMessage(botResponse, 'bot');
        }, 500);
    }

    // Event listeners for the dedicated chatbot page
    if (sendChatbotMessageBtn) {
        sendChatbotMessageBtn.addEventListener('click', sendMessage);
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Initial message for the dedicated chatbot page
    if (chatbotMessages && chatbotMessages.children.length === 0) {
        addMessage(responses["hello"], 'bot');
    }
});