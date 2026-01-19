import React, { useState } from 'react';
import { Layers, MessageSquare, Server, Brain, Database, Zap, Shield, Code, X } from 'lucide-react';

const Documentation = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState('architecture');

    const tabs = [
        { id: 'architecture', label: 'Architecture', icon: Layers },
        { id: 'frontend', label: 'Frontend', icon: MessageSquare },
        { id: 'backend', label: 'Backend', icon: Server },
        { id: 'ai', label: 'AI Engine', icon: Brain },
        { id: 'database', label: 'Database', icon: Database },
        { id: 'features', label: 'Features', icon: Zap },
        { id: 'security', label: 'Security', icon: Shield },
    ];

    const content = {
        architecture: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">System Architecture</h2>
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                    <h3 className="font-semibold text-lg mb-4 text-blue-900">High-Level Flow</h3>
                    <ul className="space-y-3">
                        {[
                            "User enters message in React frontend",
                            "Frontend sends request to Django backend via REST API",
                            "Backend validates, authenticates, and processes request",
                            "AI Engine (LLaMA/GPT) generates response",
                            "Response stored in PostgreSQL and returned to user"
                        ].map((step, idx) => (
                            <li key={idx} className="flex gap-3 items-center text-gray-700">
                                <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">{idx + 1}</span>
                                {step}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <Section title="Tech Stack Summary">
                        <ul className="text-sm space-y-1">
                            <li><strong>Frontend:</strong> React + Tailwind CSS</li>
                            <li><strong>Backend:</strong> Django + Python</li>
                            <li><strong>AI:</strong> Hugging Face / OpenAI</li>
                            <li><strong>Database:</strong> SQLite/PostgreSQL</li>
                            <li><strong>Auth:</strong> Session/JWT</li>
                        </ul>
                    </Section>
                    <Section title="Deployment Options">
                        <ul className="text-sm space-y-1">
                            <li><strong>Frontend:</strong> Vercel / Netlify</li>
                            <li><strong>Backend:</strong> Heroku / AWS</li>
                            <li><strong>Database:</strong> RDS / Supabase</li>
                        </ul>
                    </Section>
                </div>
            </div>
        ),
        frontend: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Frontend Implementation</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <Card title="ChatInterface.jsx" color="blue" description="Main chat UI with message list" />
                    <Card title="MessageInput.jsx" color="green" description="Text input with send button" />
                    <Card title="Sidebar.jsx" color="purple" description="Sidebar with past conversations" />
                    <Card title="ChatMessage.jsx" color="orange" description="Individual message bubble" />
                </div>
            </div>
        ),
        backend: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Backend API (Django)</h2>
                <Section title="API Endpoints">
                    <div className="space-y-2 font-mono text-sm">
                        <div className="bg-gray-100 p-2 rounded">GET /api/conversations/</div>
                        <div className="bg-gray-100 p-2 rounded">POST /api/conversations/chat/</div>
                        <div className="bg-gray-100 p-2 rounded">POST /api/users/</div>
                    </div>
                </Section>
            </div>
        ),
        ai: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">AI Engine</h2>
                <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
                    <h3 className="font-semibold text-purple-900 mb-2">Integration Strategy</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                        The system is designed to be model-agnostic. You can switch between local LLaMA models running via Ollama or remote APIs like OpenAI and Hugging Face by simply updating the service layer in the Django backend.
                    </p>
                </div>
            </div>
        ),
        database: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Database Schema</h2>
                <Section title="Core Models">
                    <div className="space-y-3">
                        <li className="list-none"><strong>Conversation:</strong> user_id, title, created_at</li>
                        <li className="list-none"><strong>Message:</strong> conversation_id, role, content, created_at</li>
                    </div>
                </Section>
            </div>
        ),
        features: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Advanced Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <FeatureCard title="Code Interpreter" desc="Execute Python in sandbox" />
                    <FeatureCard title="Document Upload" desc="RAG with vector storage" />
                    <FeatureCard title="Voice Input" desc="Real-time STT/TTS" />
                    <FeatureCard title="Analytics" desc="Usage & performance metrics" />
                </div>
            </div>
        ),
        security: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Security & Ethics</h2>
                <div className="bg-red-50 p-6 rounded-lg border border-red-100">
                    <h3 className="font-semibold text-red-900 mb-3">Core Protection</h3>
                    <ul className="text-sm space-y-2 text-gray-700">
                        <li>✅ Input Sanitization (Bleach/DOMPurify)</li>
                        <li>✅ Rate Limiting (Redis/DRF)</li>
                        <li>✅ CSRF & CORS protection</li>
                        <li>✅ Secure password hashing (Argon2/Bcrypt)</li>
                    </ul>
                </div>
            </div>
        ),
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-5xl h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
                <div className="flex items-center justify-between p-6 border-b">
                    <div className="flex items-center gap-3">
                        <h2 className="text-xl font-bold text-gray-800">Assistant Blueprint</h2>
                        <span className="bg-blue-100 text-blue-600 text-xs font-bold px-2 py-1 rounded">V1.0</span>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex flex-1 overflow-hidden">
                    <div className="w-64 border-r bg-gray-50 p-4 space-y-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === tab.id
                                        ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200'
                                        : 'text-gray-500 hover:text-gray-800 hover:bg-white/50'
                                    }`}
                            >
                                <tab.icon size={18} />
                                <span className="text-sm font-medium">{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 overflow-y-auto p-8 bg-white">
                        {content[activeTab]}
                    </div>
                </div>
            </div>
        </div>
    );
};

const Section = ({ title, children }) => (
    <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
        <h4 className="font-semibold mb-3 text-gray-800 border-b pb-2">{title}</h4>
        {children}
    </div>
);

const Card = ({ title, color, description }) => {
    const colors = {
        blue: "bg-blue-50 border-blue-200 text-blue-900",
        green: "bg-green-50 border-green-200 text-green-900",
        purple: "bg-purple-50 border-purple-200 text-purple-900",
        orange: "bg-orange-50 border-orange-200 text-orange-900",
    };
    return (
        <div className={`p-4 rounded-lg border-2 ${colors[color]}`}>
            <div className="font-bold mb-1">{title}</div>
            <div className="text-xs opacity-75">{description}</div>
        </div>
    );
};

const FeatureCard = ({ title, desc }) => (
    <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-lg border border-gray-200">
        <div className="font-bold text-gray-800 text-sm mb-1">{title}</div>
        <div className="text-xs text-gray-500">{desc}</div>
    </div>
);

export default Documentation;
