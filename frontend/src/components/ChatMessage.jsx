import React from 'react';
import { User, Bot } from 'lucide-react';

const ChatMessage = ({ role, content }) => {
    const isUser = role === 'user';

    return (
        <div className={`flex gap-4 p-6 ${isUser ? 'bg-white' : 'bg-gray-50 border-y border-gray-100'}`}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isUser ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                {isUser ? <User size={20} /> : <Bot size={20} />}
            </div>
            <div className="flex-1 space-y-2">
                <p className="font-semibold text-sm text-gray-900">
                    {isUser ? 'You' : 'AI Assistant'}
                </p>
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {content}
                </div>
            </div>
        </div>
    );
};

export default ChatMessage;
