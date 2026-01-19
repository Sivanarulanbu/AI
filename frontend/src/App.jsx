import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import Documentation from './components/Documentation';
import Login from './components/Login';
import Signup from './components/Signup';
import { getAccessToken, logout } from './auth';

const API_URL = 'http://localhost:8000/api';

function App() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(!!getAccessToken());
  const [showDocs, setShowDocs] = useState(false);

  useEffect(() => {
    if (authenticated) {
      fetchConversations();
    }
  }, [authenticated]);

  useEffect(() => {
    if (activeId) {
      fetchMessages(activeId);
    } else {
      setMessages([]);
    }
  }, [activeId]);

  const fetchConversations = async () => {
    try {
      const token = getAccessToken();
      const response = await axios.get(`${API_URL}/conversations/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setConversations(response.data);
    } catch (error) {
      console.error('Error fetching conversations', error);
      if (error.response?.status === 401) {
        setAuthenticated(false);
        logout();
      }
    }
  };

  const fetchMessages = async (id) => {
    try {
      const token = getAccessToken();
      const response = await axios.get(`${API_URL}/conversations/${id}/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(response.data.messages);
    } catch (error) {
      console.error('Error fetching messages', error);
    }
  };

  const handleSendMessage = async (content) => {
    setLoading(true);
    const token = getAccessToken();

    // Optimistically add user message 
    const newUserMessage = { role: 'user', content };
    setMessages(prev => [...prev, newUserMessage]);

    try {
      const response = await axios.post(`${API_URL}/chat/`, {
        content: content,
        conversation_id: activeId
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const { ai_response, conversation_id } = response.data;

      const aiMessage = { role: 'assistant', content: ai_response };
      setMessages(prev => [...prev, aiMessage]);

      if (!activeId) {
        setActiveId(conversation_id);
        fetchConversations();
      }
    } catch (error) {
      console.error('Error sending message', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setActiveId(null);
    setMessages([]);
  };

  const handleDeleteChat = async (id) => {
    try {
      const token = getAccessToken();
      await axios.delete(`${API_URL}/conversations/${id}/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (activeId === id) {
        handleNewChat();
      }
      fetchConversations();
    } catch (error) {
      console.error('Error deleting conversation', error);
    }
  };

  const handleLogout = () => {
    logout();
    setAuthenticated(false);
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!authenticated ? <Login setAuth={setAuthenticated} /> : <Navigate to="/" />} />
        <Route path="/signup" element={!authenticated ? <Signup /> : <Navigate to="/" />} />
        <Route path="/" element={
          authenticated ? (
            <div className="flex h-screen bg-gray-100 overflow-hidden relative">
              <div className="flex flex-col h-full w-64 bg-gray-900">
                <Sidebar
                  conversations={conversations}
                  activeId={activeId}
                  onSelect={setActiveId}
                  onNew={handleNewChat}
                  onDelete={handleDeleteChat}
                  onLogout={handleLogout}
                />
                <button
                  onClick={() => setShowDocs(true)}
                  className="m-4 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  View Blueprint
                </button>
              </div>
              <ChatInterface
                messages={messages}
                onSendMessage={handleSendMessage}
                loading={loading}
              />
              {showDocs && <Documentation onClose={() => setShowDocs(false)} />}
            </div>
          ) : (
            <Navigate to="/login" />
          )
        } />
      </Routes>
    </Router>
  );
}

export default App;
