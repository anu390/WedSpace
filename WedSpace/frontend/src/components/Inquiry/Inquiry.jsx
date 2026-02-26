import React, { useState } from 'react';
import './Inquiry.css';
import { Send, User } from 'lucide-react';

const Inquiry = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi, I'm interested in booking for Dec 15th. Is it available?", sender: 'user', time: '10:00 AM' },
        { id: 2, text: "Yes, it is! Would you like a site visit?", sender: 'owner', time: '10:15 AM' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input) return;
        setMessages([...messages, { id: Date.now(), text: input, sender: 'user', time: 'Now' }]);
        setInput('');
    };

    return (
        <div className="inquiry-system glass-morphism">
            <div className="chat-list">
                <div className="chat-item active">
                    <div className="avatar"><User /></div>
                    <div className="chat-info">
                        <strong>The Grand Heritage</strong>
                        <p>Manager: Rajesh</p>
                    </div>
                </div>
            </div>

            <div className="chat-window">
                <div className="chat-messages">
                    {messages.map(msg => (
                        <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
                            <p>{msg.text}</p>
                            <span>{msg.time}</span>
                        </div>
                    ))}
                </div>
                <div className="chat-footer">
                    <input
                        type="text"
                        placeholder="Ask the manager..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button onClick={handleSend}><Send size={18} /></button>
                </div>
            </div>
        </div>
    );
};

export default Inquiry;
