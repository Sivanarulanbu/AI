import React, { useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import MessageInput from './MessageInput';
import { Sparkles } from 'lucide-react';

const ChatInterface = ({ messages, onSendMessage, loading }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    return (
        <div className="flex-1 flex flex-col h-screen bg-white">
            {/* Header */}
            <header className="h-16 border-b flex items-center px-6 justify-between bg-white sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="bg-blue-600 p-1.5 rounded-lg text-white">
                        <Sparkles size={20} />
                    </div>
                    <h1 className="font-bold text-gray-800 text-lg">AI Assistant</h1>
                </div>
            </header>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto">
                {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                        <Sparkles size={48} className="mb-4 text-blue-100" />
                        <h2 className="text-xl font-semibold text-gray-600 mb-2">How can I help you today?</h2>
                        <p className="max-w-md">Start a new conversation to explore the power of your AI Assistant blueprint.</p>
                    </div>
                ) : (
                    <>
                        {messages.map((msg, index) => (
                            <ChatMessage key={index} role={msg.role} content={msg.content} />
                        ))}
                        {loading && (
                            <div className="flex gap-4 p-6 bg-gray-50 border-y border-gray-100">
                                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                                    <Sparkles size={20} className="animate-pulse" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </>
                )}
            </div>

            {/* Input */}
            <MessageInput onSendMessage={onSendMessage} disabled={loading} />
        </div>
    );
};

export default ChatInterface;
