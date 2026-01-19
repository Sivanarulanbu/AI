import React from 'react';
import { MessageSquare, Plus, Trash2, LogOut } from 'lucide-react';

const Sidebar = ({ conversations, activeId, onSelect, onNew, onDelete, onLogout }) => {
    return (
        <div className="w-64 bg-gray-900 h-screen flex flex-col text-gray-300">
            <div className="p-4">
                <button
                    onClick={onNew}
                    className="w-full flex items-center gap-2 p-3 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors"
                >
                    <Plus size={18} />
                    <span>New Chat</span>
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-2 space-y-1">
                {conversations.map((conv) => (
                    <div
                        key={conv.id}
                        onClick={() => onSelect(conv.id)}
                        className={`group flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${activeId === conv.id ? 'bg-gray-800 text-white' : 'hover:bg-gray-800'
                            }`}
                    >
                        <MessageSquare size={18} className="shrink-0" />
                        <span className="flex-1 truncate text-sm">{conv.title || 'New Conversation'}</span>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete(conv.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-opacity"
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t border-gray-800 flex flex-col gap-2">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-2 p-3 text-sm hover:bg-gray-800 rounded-lg transition-colors text-red-400"
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
                <div className="text-xs text-center text-gray-500">
                    AI Assistant Blueprint v1.0
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
