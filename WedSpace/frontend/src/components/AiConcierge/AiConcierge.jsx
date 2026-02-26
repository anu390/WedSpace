import React, { useState } from 'react';
import { MessageSquare, Send, X, Bot } from 'lucide-react';
import './AiConcierge.css';

const AiConcierge = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! I'm your WedSpace AI. Let's find your perfect venue. What's your estimated guest count?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [step, setStep] = useState(0);

    const handleSend = () => {
        if (!input) return;

        const newMessages = [...messages, { text: input, sender: 'user' }];
        setMessages(newMessages);
        setInput('');

        // Mock AI Logic
        setTimeout(() => {
            let botResponse = "";
            if (step === 0) {
                botResponse = "Great! And what is your budget range per plate?";
                setStep(1);
            } else if (step === 1) {
                botResponse = "Perfect. Lastly, do you prefer a Hotel, Garden, or Beach venue?";
                setStep(2);
            } else {
                botResponse = "I've found 5 halls that match your criteria! Click below to view them.";
            }
            setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
        }, 1000);
    };

    return (
        <div className="concierge-wrapper">
            {!isOpen && (
                <button className="concierge-trigger" onClick={() => setIsOpen(true)}>
                    <Bot size={24} />
                    <span>AI Concierge</span>
                </button>
            )}

            {isOpen && (
                <div className="concierge-chat glass-morphism">
                    <div className="chat-header">
                        <div className="bot-info">
                            <Bot size={20} />
                            <span>WedSpace Assistant</span>
                        </div>
                        <button onClick={() => setIsOpen(false)}><X size={20} /></button>
                    </div>

                    <div className="chat-body">
                        {messages.map((msg, i) => (
                            <div key={i} className={`msg ${msg.sender}`}>
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    <div className="chat-input">
                        <input
                            type="text"
                            placeholder="Type your message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button onClick={handleSend}><Send size={18} /></button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AiConcierge;
