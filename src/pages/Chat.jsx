import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Phone, ArrowLeft, MoreVertical, Image as ImageIcon, Smile, Clock, ShieldCheck } from 'lucide-react';

const Chat = () => {
    const navigate = useNavigate();
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I've accepted your request. I'm on my way.", sender: 'mechanic', time: '10:05 AM' },
        { id: 2, text: "Great, thank you. I'm right by the red landmark.", sender: 'customer', time: '10:06 AM' },
        { id: 3, text: "Understood. ETA is about 5 minutes. Please stay safe.", sender: 'mechanic', time: '10:07 AM' },
    ]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        setMessages([...messages, { id: Date.now(), text: message, sender: 'customer', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        setMessage('');
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col animate-in fade-in duration-700 bg-surface-container/30 border-x border-surface-container-high relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 blur-[200px] pointer-events-none opacity-20"></div>
            
            {/* Chat Header */}
            <header className="bg-white/70 backdrop-blur-xl p-8 flex justify-between items-center shadow-lg border-b border-surface-container-high relative z-30">
                <div className="flex items-center gap-6">
                    <button onClick={() => navigate(-1)} className="p-3 bg-surface-container-low rounded-xl text-on-surface-variant hover:bg-primary-container hover:text-white transition-all shadow-sm">
                        <ArrowLeft size={24} />
                    </button>
                    <div className="flex items-center gap-4 group">
                        <div className="w-14 h-14 bg-primary-container rounded-2.5xl flex items-center justify-center text-white text-2xl font-display font-black shadow-lg border-2 border-white transition-transform group-hover:scale-105">
                            S
                        </div>
                        <div className="space-y-0.5">
                            <h2 className="text-2xl font-display font-black leading-none italic">Suresh Kumar</h2>
                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary font-medium opacity-60">
                                <ShieldCheck size={12} className="text-green-500" /> Guardian Certified Expert
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-green-500 hover:text-white transition-all shadow-sm">
                        <Phone size={20} />
                    </button>
                    <button className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-all shadow-sm">
                        <MoreVertical size={20} />
                    </button>
                </div>
            </header>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-12 space-y-10 scrollbar-hide relative z-10">
                <div className="flex justify-center mb-16">
                    <div className="bg-surface-container-low/50 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 border border-surface-container-high">
                        Secure Channel Established
                    </div>
                </div>

                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'customer' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-${msg.sender === 'customer' ? 'right' : 'left'} duration-500`}>
                        <div className={`max-w-[80%] space-y-2 group ${msg.sender === 'customer' ? 'items-end' : 'items-start'}`}>
                            <div className={`p-6 rounded-[2rem] text-lg font-medium shadow-2xl transition-transform hover:scale-[1.01] ${msg.sender === 'customer' ? 'bg-primary text-white rounded-tr-sm shadow-primary/20' : 'bg-white text-on-surface rounded-tl-sm shadow-surface-container/50 border border-surface-container-high'}`}>
                                {msg.text}
                            </div>
                            <div className={`flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest opacity-40 px-2 ${msg.sender === 'customer' ? 'flex-row-reverse' : ''}`}>
                                <Clock size={10} /> {msg.time}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSend} className="p-10 bg-white/70 backdrop-blur-xl border-t border-surface-container-high relative z-30 flex items-center gap-6">
                <div className="flex gap-2">
                    <button type="button" className="p-4 bg-surface-container-low rounded-xl text-on-surface-variant hover:bg-surface-highest transition-all shadow-sm">
                        <ImageIcon size={22} />
                    </button>
                    <button type="button" className="p-4 bg-surface-container-low rounded-xl text-on-surface-variant hover:bg-surface-highest transition-all shadow-sm">
                        <Smile size={22} />
                    </button>
                </div>
                <div className="flex-1 relative flex items-center">
                    <input 
                        type="text" 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message here..." 
                        className="w-full h-16 bg-surface-container-highest border-none rounded-2xl px-8 outline-none focus:ring-4 focus:ring-primary/10 transition-all text-lg font-medium placeholder:text-on-surface-variant/40 shadow-inner"
                    />
                    <button 
                        type="submit" 
                        className={`absolute right-3 w-12 h-12 rounded-xl flex items-center justify-center transition-all ${message.trim() ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105' : 'bg-surface-container-high text-on-surface-variant/40'}`}
                        disabled={!message.trim()}
                    >
                        <Send size={18} className={message.trim() ? "translate-x-0.5" : ""} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Chat;
