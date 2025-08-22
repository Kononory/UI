import React, { useState } from 'react';
import { 
  Home, 
  BookOpen, 
  MessageSquare, 
  Bot, 
  User, 
  ChevronDown,
  Plus,
  Image,
  Lightbulb,
  FileText,
  BarChart3,
  Languages,
  Clock
} from 'lucide-react';

const AIChatInterface = () => {
  const [selectedModel, setSelectedModel] = useState('ChatGPT-4o-mini');
  const [chatInput, setChatInput] = useState('');

  const promptCards = [
    {
      icon: <Image className="w-6 h-6 text-blue-400" />,
      title: "Create an image",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-green-400" />,
      title: "Give advice",
      bgColor: "bg-green-500/10"
    },
    {
      icon: <FileText className="w-6 h-6 text-purple-400" />,
      title: "Generate ideas",
      bgColor: "bg-purple-500/10"
    },
    {
      icon: <FileText className="w-6 h-6 text-orange-400" />,
      title: "Summarize text",
      bgColor: "bg-orange-500/10"
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-yellow-400" />,
      title: "Analyze this data",
      bgColor: "bg-yellow-500/10"
    },
    {
      icon: <Languages className="w-6 h-6 text-teal-400" />,
      title: "Translate this",
      bgColor: "bg-teal-500/10"
    }
  ];

  const recentConversations = [
    {
      icon: <FileText className="w-5 h-5 text-blue-400" />,
      title: "Help me write a blog post about AI",
      description: "I helped create an outline for a comprehensive blog post about AI applications in business...",
      timeAgo: "2 hours ago",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: <Image className="w-5 h-5 text-blue-400" />,
      title: "Generate social media content",
      description: "Created 10 engaging social media posts for a tech startup's product launch...",
      timeAgo: "1 day ago",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-yellow-400" />,
      title: "Analyze market research data",
      description: "Provided insights on customer preferences from survey data of 500 respondents...",
      timeAgo: "2 days ago",
      bgColor: "bg-yellow-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Navigation */}
      <header className="border-b border-gray-800 bg-black/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <span className="text-xl font-semibold">Re<span className="text-orange-500">*</span>skill</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <Home className="w-4 h-4" />
                <span>Home</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <BookOpen className="w-4 h-4" />
                <span>Courses</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" />
                <span>Prompts</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-white font-medium">
                <Bot className="w-4 h-4" />
                <span>AI Chat</span>
              </a>
            </nav>

            {/* Profile */}
            <div className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
              <User className="w-4 h-4" />
              <span>Profile</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-500/20 rounded-lg mb-6">
            <div className="w-6 h-6 bg-orange-500 rounded transform rotate-45"></div>
          </div>
          <h1 className="text-4xl font-bold mb-8">What can I help with?</h1>
          
          {/* Chat Input */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <div className="flex items-center bg-gray-900 rounded-2xl border border-gray-700 focus-within:border-gray-600 transition-colors">
              <button className="p-4 text-gray-400 hover:text-white transition-colors">
                <Plus className="w-5 h-5" />
              </button>
              <input
                type="text"
                placeholder="Ask anything"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-transparent px-2 py-4 text-white placeholder-gray-400 focus:outline-none"
              />
              <div className="flex items-center space-x-2 pr-4">
                <button className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors">
                  <span className="text-sm text-gray-300">{selectedModel}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>
                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Prompt Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {promptCards.map((card, index) => (
            <button
              key={index}
              className="group p-6 bg-gray-900 hover:bg-gray-800 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all duration-200 text-left"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 ${card.bgColor} rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                {card.icon}
              </div>
              <h3 className="text-lg font-medium text-white group-hover:text-gray-200">{card.title}</h3>
            </button>
          ))}
        </div>

        {/* Recent Conversations */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Recent conversations</h2>
            <button className="text-orange-500 hover:text-orange-400 transition-colors font-medium">
              See All
            </button>
          </div>

          <div className="space-y-4">
            {recentConversations.map((conversation, index) => (
              <div
                key={index}
                className="group p-6 bg-gray-900 hover:bg-gray-800 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-12 h-12 ${conversation.bgColor} rounded-xl flex items-center justify-center`}>
                    {conversation.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-medium text-white mb-2 group-hover:text-gray-200">
                      {conversation.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                      {conversation.description}
                    </p>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Clock className="w-4 h-4 mr-1" />
                      {conversation.timeAgo}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIChatInterface;