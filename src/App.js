import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, User, Briefcase, Award, Settings, LogOut, 
  Cpu, Search, Shield, FileText, Video, Mic, Share2, 
  CheckCircle, Clock, DollarSign, Menu, X, Send, Paperclip,
  Activity, Star, Layout, Users
} from 'lucide-react';

// --- MOCK DATA (Simulating Database) ---
// In a real app, this data would come from MongoDB/Firebase
const MOCK_MENTORS = [
  { id: 1, name: "Dr. Aditi Rao", role: "AI Scientist", niche: "NLP & Chatbots", rate: "₹1500/hr", rating: 4.9, image: "https://randomuser.me/api/portraits/women/44.jpg", badge: "Top Rated" },
  { id: 2, name: "Rahul Verma", role: "Full Stack Dev", niche: "MERN Stack", rate: "₹800/hr", rating: 4.7, image: "https://randomuser.me/api/portraits/men/32.jpg", badge: "Verified" },
  { id: 3, name: "Priya Sharma", role: "Data Analyst", niche: "Power BI & SQL", rate: "₹600/hr", rating: 5.0, image: "https://randomuser.me/api/portraits/women/68.jpg", badge: "Expert" },
];

const MOCK_SERVICES = [
  { id: 101, title: "Final Year Project Assistance", provider: "TechSolutions Hub", price: "₹5000", delivery: "7 Days", rating: 4.8, category: "Engineering" },
  { id: 102, title: "Thesis Writing & Research", provider: "AcademicPro", price: "₹3500", delivery: "10 Days", rating: 4.9, category: "Ph.D/Masters" },
  { id: 103, title: "1-on-1 Python Coaching", provider: "CodeMaster", price: "₹500/session", delivery: "Instant", rating: 4.7, category: "Coding" },
  { id: 104, title: "Startup Pitch Deck Design", provider: "Creative Minds", price: "₹2000", delivery: "3 Days", rating: 4.6, category: "Management" },
];

// --- COMPONENTS ---

// 1. AUTHENTICATION & ONBOARDING COMPONENT
const AuthScreen = ({ onLogin }) => {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Role
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [role, setRole] = useState("student");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1500);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if(otp === "1234") { // Mock OTP
        setLoading(false);
        setStep(3);
      } else {
        setLoading(false);
        alert("Invalid OTP! Try 1234");
      }
    }, 1000);
  };

  const handleFinalize = () => {
    onLogin({ name: "Abhishek Sharma", email, role, avatar: "https://randomuser.me/api/portraits/men/1.jpg" });
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animation Effect */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="bg-slate-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700 z-10 relative">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
             <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
               <Cpu size={32} className="text-white" />
             </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Data Master 3D</h1>
          <p className="text-slate-400 text-sm">Collaborative Platform for Future Tech Leaders</p>
        </div>

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-5">
            <div>
              <label className="block text-slate-300 text-sm mb-2 font-medium">Email or Phone Number</label>
              <input 
                type="email" 
                required
                className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2 text-xs text-green-400 bg-green-900/20 p-2 rounded border border-green-900/50">
              <Shield size={14} />
              <span>Secured by Google reCAPTCHA & 2FA</span>
            </div>
            <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition shadow-lg shadow-blue-500/20 flex justify-center items-center">
              {loading ? <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span> : "Continue Securely"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div className="text-center">
              <p className="text-slate-300 mb-2">Enter the code sent to</p>
              <p className="text-blue-400 font-mono">{email}</p>
            </div>
            <div className="flex justify-center space-x-3">
              <input 
                type="text" 
                maxLength="4"
                className="w-40 bg-slate-800 text-white text-center text-3xl tracking-[1em] font-mono rounded-lg p-3 border border-slate-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition"
                placeholder="••••"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition shadow-lg shadow-green-500/20 flex justify-center items-center">
              {loading ? <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span> : "Verify OTP"}
            </button>
            <button type="button" onClick={() => setStep(1)} className="w-full text-slate-500 text-sm hover:text-white transition">
              Change Email
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-xl text-white text-center font-bold">Choose Your Role</h3>
            <p className="text-slate-400 text-center text-sm mb-4">How will you use Data Master 3D?</p>
            
            <div className="space-y-3">
              <button onClick={() => setRole('student')} className={`w-full p-4 rounded-xl border-2 transition-all flex items-center space-x-4 ${role === 'student' ? 'border-blue-500 bg-blue-900/20' : 'border-slate-700 hover:border-slate-500 bg-slate-800'}`}>
                <div className={`p-3 rounded-full ${role === 'student' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                  <User size={24} />
                </div>
                <div className="text-left">
                  <div className="font-bold text-white">Student / Learner</div>
                  <div className="text-xs text-slate-400">I want to learn, find mentors & projects</div>
                </div>
                {role === 'student' && <CheckCircle className="text-blue-500 ml-auto" />}
              </button>

              <button onClick={() => setRole('mentor')} className={`w-full p-4 rounded-xl border-2 transition-all flex items-center space-x-4 ${role === 'mentor' ? 'border-purple-500 bg-purple-900/20' : 'border-slate-700 hover:border-slate-500 bg-slate-800'}`}>
                <div className={`p-3 rounded-full ${role === 'mentor' ? 'bg-purple-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                  <Award size={24} />
                </div>
                <div className="text-left">
                  <div className="font-bold text-white">Mentor / Guide</div>
                  <div className="text-xs text-slate-400">I want to guide students & earn</div>
                </div>
                {role === 'mentor' && <CheckCircle className="text-purple-500 ml-auto" />}
              </button>

              <button onClick={() => setRole('provider')} className={`w-full p-4 rounded-xl border-2 transition-all flex items-center space-x-4 ${role === 'provider' ? 'border-green-500 bg-green-900/20' : 'border-slate-700 hover:border-slate-500 bg-slate-800'}`}>
                <div className={`p-3 rounded-full ${role === 'provider' ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                  <Briefcase size={24} />
                </div>
                <div className="text-left">
                  <div className="font-bold text-white">Service Provider</div>
                  <div className="text-xs text-slate-400">I offer services (Thesis, Coding, etc.)</div>
                </div>
                {role === 'provider' && <CheckCircle className="text-green-500 ml-auto" />}
              </button>
            </div>

            <button onClick={handleFinalize} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition mt-4 shadow-lg shadow-blue-500/20">
              Enter Platform 🚀
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 2. AI MENTOR BOT COMPONENT
const AIChatBot = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: "Hi Abhishek! 👋 I'm your AI Career Mentor. I can help you with Learning Roadmaps, Project Ideas, or finding the right Mentor. What's on your mind?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulated AI Logic based on keywords
    setTimeout(() => {
      let botResponse = "I can definitely help with that. Could you be more specific?";
      const lowerInput = input.toLowerCase();

      if(lowerInput.includes('roadmap') || lowerInput.includes('learn')) {
        botResponse = "Here is a personalized **Data Science Roadmap** for you:\n\n1. **Month 1:** Python Basics & Statistics.\n2. **Month 2:** Data Manipulation (Pandas/NumPy).\n3. **Month 3:** Machine Learning (Scikit-Learn).\n\nWould you like me to suggest some top-rated mentors for this?";
      } else if (lowerInput.includes('project') || lowerInput.includes('idea')) {
        botResponse = "For a final year project, I recommend **'AI-Powered Traffic Management System'** or **'Fake News Detection using NLP'**. \n\nYou can use our **Project Board** to collaborate on this.";
      } else if (lowerInput.includes('mentor') || lowerInput.includes('teacher')) {
        botResponse = "Based on your interest in AI, I highly recommend connecting with **Dr. Aditi Rao**. She specializes in NLP and has a 4.9 rating.";
      }

      setMessages(prev => [...prev, { id: Date.now()+1, sender: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[500px] bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 p-4 border-b border-slate-700 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center border-2 border-slate-700">
              <Cpu size={20} className="text-white" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-800"></div>
          </div>
          <div>
            <h3 className="font-bold text-white text-sm">AI Mentor Bot</h3>
            <div className="text-xs text-blue-300">Always Active • GPT-4 Powered</div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-800/50">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none shadow-lg shadow-blue-900/20' 
                : 'bg-slate-700 text-slate-100 rounded-bl-none border border-slate-600'
            }`}>
              {msg.text.split('\n').map((line, i) => (
                <p key={i} className={line.trim() === "" ? "h-2" : ""}>{line}</p>
              ))}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-slate-700 p-3 rounded-2xl rounded-bl-none border border-slate-600 flex space-x-1 items-center">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 bg-slate-900 border-t border-slate-700">
        <div className="flex items-center space-x-2 bg-slate-800 rounded-full px-2 py-1 border border-slate-700">
          <button className="p-2 text-slate-400 hover:text-white transition"><Paperclip size={18} /></button>
          <input 
            type="text" 
            className="flex-1 bg-transparent text-white px-2 py-2 focus:outline-none text-sm"
            placeholder="Type your query..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend} 
            className={`p-2 rounded-full transition ${input.trim() ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-slate-700 text-slate-500'}`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. COLLABORATIVE PROJECT BOARD
const ProjectBoard = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h2 className="text-2xl font-bold text-white flex items-center gap-2">
             <Layout className="text-purple-400"/> Project Collaboration
           </h2>
           <p className="text-slate-400 text-sm">Real-time board for 'AI Traffic System'</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <img key={i} className="w-8 h-8 rounded-full border-2 border-slate-800" src={`https://randomuser.me/api/portraits/men/${10+i}.jpg`} alt=""/>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-700 text-white text-xs flex items-center justify-center font-bold">+2</div>
           </div>
           <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
             <Video size={16}/> Meet Team
           </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-[1000px]">
          {/* TO DO COLUMN */}
          <div className="flex-1 bg-slate-800/50 rounded-xl border border-slate-700 flex flex-col">
            <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800 rounded-t-xl">
              <h3 className="font-bold text-slate-200">To Do</h3>
              <span className="bg-slate-700 text-xs px-2 py-1 rounded-full text-slate-300 border border-slate-600">3</span>
            </div>
            <div className="p-3 space-y-3 flex-1 overflow-y-auto">
              <div className="bg-slate-700 p-4 rounded-lg border border-slate-600 shadow-sm hover:border-blue-500 cursor-pointer transition group">
                <div className="flex justify-between items-start mb-2">
                   <span className="bg-red-500/20 text-red-300 text-[10px] px-2 py-0.5 rounded uppercase font-bold">High Priority</span>
                </div>
                <h4 className="text-white text-sm font-medium mb-3">Database Schema Design</h4>
                <div className="flex justify-between items-center text-slate-400 text-xs">
                  <div className="flex items-center gap-1"><Clock size={12}/> 2 days left</div>
                  <User size={14}/>
                </div>
              </div>
              <div className="bg-slate-700 p-4 rounded-lg border border-slate-600 shadow-sm hover:border-blue-500 cursor-pointer transition">
                <h4 className="text-white text-sm font-medium mb-3">Setup React Repository</h4>
                <div className="flex justify-between items-center text-slate-400 text-xs">
                  <div className="flex items-center gap-1"><Paperclip size={12}/> 2 files</div>
                </div>
              </div>
            </div>
            <button className="m-3 p-2 border border-dashed border-slate-600 text-slate-400 rounded-lg hover:bg-slate-700 hover:text-white transition text-sm flex items-center justify-center gap-2">
              + Add Task
            </button>
          </div>

          {/* IN PROGRESS */}
          <div className="flex-1 bg-slate-800/50 rounded-xl border border-slate-700 flex flex-col">
             <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800 rounded-t-xl">
              <h3 className="font-bold text-blue-300">In Progress</h3>
              <span className="bg-blue-900/30 text-xs px-2 py-1 rounded-full text-blue-300 border border-blue-800">1</span>
            </div>
            <div className="p-3 space-y-3 flex-1 overflow-y-auto">
               <div className="bg-slate-700 p-4 rounded-lg border-l-4 border-l-blue-500 border-y border-r border-slate-600 shadow-sm cursor-pointer">
                <h4 className="text-white text-sm font-medium mb-3">API Integration with OpenAI</h4>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mb-3 overflow-hidden">
                   <div className="bg-blue-500 w-2/3 h-full rounded-full"></div>
                </div>
                <div className="flex justify-between items-center text-slate-400 text-xs">
                  <span className="text-blue-400">65% Done</span>
                  <div className="flex -space-x-1">
                     <img src="https://randomuser.me/api/portraits/men/1.jpg" className="w-5 h-5 rounded-full border border-slate-700"/>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* REVIEW */}
          <div className="flex-1 bg-slate-800/50 rounded-xl border border-slate-700 flex flex-col">
             <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800 rounded-t-xl">
              <h3 className="font-bold text-green-300">Completed</h3>
              <span className="bg-green-900/30 text-xs px-2 py-1 rounded-full text-green-300 border border-green-800">5</span>
            </div>
            <div className="p-3 space-y-3 flex-1 overflow-y-auto">
               <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600 opacity-70 hover:opacity-100 transition">
                <h4 className="text-slate-300 text-sm font-medium line-through mb-2">SRS Documentation v1.0</h4>
                <div className="flex items-center gap-1 text-green-400 text-xs font-bold">
                   <CheckCircle size={12}/> Approved
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. MAIN APP CONTAINER
const App = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If not logged in, show Auth Screen
  if (!user) {
    return <AuthScreen onLogin={setUser} />;
  }

  const SidebarItem = ({ id, label, icon: Icon }) => (
    <button 
      onClick={() => { setActiveTab(id); setMobileMenuOpen(false); }}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        activeTab === id 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={20} className={`transition-colors ${activeTab === id ? 'text-white' : 'group-hover:text-blue-400'}`} />
      <span className="font-medium">{label}</span>
      {id === 'dashboard' && <span className="ml-auto w-2 h-2 bg-red-500 rounded-full"></span>}
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      
      {/* MOBILE OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 md:hidden backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* SIDEBAR */}
      <aside className={`fixed md:relative z-30 w-72 h-full bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                <Cpu size={24} className="text-white"/>
             </div>
             <div>
               <h1 className="text-xl font-bold text-white tracking-tight">Data Master</h1>
               <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">VERSION 3D</span>
             </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-2">Main Menu</div>
          <SidebarItem id="dashboard" label="Dashboard" icon={Layout} />
          <SidebarItem id="projects" label="Project Board" icon={FileText} />
          <SidebarItem id="marketplace" label="Services Market" icon={DollarSign} />
          <SidebarItem id="mentors" label="Find Mentors" icon={Users} />
          <SidebarItem id="resources" label="Library" icon={Briefcase} />
          
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-6">System</div>
          <SidebarItem id="settings" label="Settings" icon={Settings} />
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="bg-slate-800 rounded-xl p-3 flex items-center justify-between border border-slate-700">
             <div className="flex items-center gap-3">
               <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full border-2 border-green-500" />
               <div className="overflow-hidden">
                 <div className="text-sm font-bold text-white truncate w-24">{user.name}</div>
                 <div className="text-xs text-slate-400 capitalize">{user.role} Account</div>
               </div>
             </div>
             <button onClick={() => setUser(null)} className="text-slate-400 hover:text-red-400 p-2 rounded-lg hover:bg-slate-700 transition">
               <LogOut size={18} />
             </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* HEADER */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(true)} className="md:hidden text-slate-400 hover:text-white">
              <Menu size={24} />
            </button>
            <h2 className="text-lg font-semibold text-white capitalize flex items-center gap-2">
              {activeTab === 'dashboard' && <><Layout size={18} className="text-blue-500"/> Dashboard</>}
              {activeTab === 'projects' && <><FileText size={18} className="text-purple-500"/> Projects</>}
              {activeTab === 'marketplace' && <><DollarSign size={18} className="text-green-500"/> Marketplace</>}
            </h2>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden md:flex items-center bg-slate-800 rounded-full px-4 py-1.5 border border-slate-700">
                <Search size={16} className="text-slate-500 mr-2"/>
                <input type="text" placeholder="Search mentors, services..." className="bg-transparent text-sm text-white focus:outline-none w-48"/>
             </div>
             <button className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition">
                <MessageSquare size={20}/>
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></span>
             </button>
             <button className="hidden md:block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-900/20 transition transform hover:scale-105">
               Upgrade Plan 👑
             </button>
          </div>
        </header>

        {/* CONTENT BODY */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
          
          {/* DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-1 rounded-2xl shadow-xl">
                   <div className="bg-slate-900/50 h-full rounded-xl p-5 backdrop-blur-sm relative overflow-hidden">
                      <div className="absolute right-0 top-0 p-4 opacity-10"><Award size={80} className="text-white"/></div>
                      <div className="text-blue-200 text-sm font-medium mb-1">AI Performance Score</div>
                      <div className="text-4xl font-bold text-white mb-2">850<span className="text-lg text-blue-300 font-normal">/1000</span></div>
                      <div className="inline-flex items-center gap-1 bg-blue-500/20 text-blue-300 text-xs px-2 py-1 rounded-full border border-blue-500/30">
                        <Activity size={12}/> Top 5% Learner
                      </div>
                   </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
                   <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400"><Briefcase size={24}/></div>
                      <span className="text-green-400 text-xs font-bold">+2 New</span>
                   </div>
                   <div className="text-3xl font-bold text-white">3</div>
                   <div className="text-slate-400 text-sm">Active Projects</div>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
                   <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-green-500/20 rounded-lg text-green-400"><Clock size={24}/></div>
                   </div>
                   <div className="text-3xl font-bold text-white">12.5 <span className="text-sm font-normal text-slate-500">hrs</span></div>
                   <div className="text-slate-400 text-sm">Mentorship Taken</div>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg relative overflow-hidden group cursor-pointer hover:border-yellow-500/50 transition">
                   <div className="absolute inset-0 bg-yellow-500/5 opacity-0 group-hover:opacity-100 transition"></div>
                   <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-400"><DollarSign size={24}/></div>
                      <button className="text-xs bg-slate-700 hover:bg-slate-600 text-white px-2 py-1 rounded">Add Funds</button>
                   </div>
                   <div className="text-3xl font-bold text-white">₹1,200</div>
                   <div className="text-slate-400 text-sm">Wallet Balance</div>
                </div>
              </div>

              {/* Main Section Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left: Recommended Mentors */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 shadow-lg">
                    <div className="flex justify-between items-center mb-6">
                       <h3 className="text-lg font-bold text-white">Recommended Mentors for You</h3>
                       <button className="text-blue-400 text-sm hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                      {MOCK_MENTORS.map((mentor) => (
                        <div key={mentor.id} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-slate-600 transition group">
                           <div className="flex items-center gap-4">
                              <img src={mentor.image} className="w-14 h-14 rounded-full border-2 border-slate-700 group-hover:border-blue-500 transition"/>
                              <div>
                                 <h4 className="font-bold text-white text-lg">{mentor.name}</h4>
                                 <div className="text-sm text-slate-400 flex items-center gap-2">
                                    {mentor.role} <span className="w-1 h-1 bg-slate-500 rounded-full"></span> {mentor.niche}
                                 </div>
                                 <div className="flex items-center gap-1 text-yellow-500 text-xs mt-1">
                                    <Star size={12} fill="currentColor"/> {mentor.rating}
                                    <span className="text-slate-500 ml-2 px-2 py-0.5 bg-slate-800 rounded text-[10px] uppercase border border-slate-700">{mentor.badge}</span>
                                 </div>
                              </div>
                           </div>
                           <div className="text-right">
                              <div className="text-xl font-bold text-white mb-2">{mentor.rate}</div>
                              <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-900/20">
                                Connect
                              </button>
                           </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: AI Chatbot */}
                <div className="lg:col-span-1">
                   <AIChatBot />
                </div>
              </div>
            </div>
          )}

          {/* PROJECT BOARD VIEW */}
          {activeTab === 'projects' && (
             <div className="h-full">
               <ProjectBoard />
             </div>
          )}

          {/* MARKETPLACE VIEW */}
          {activeTab === 'marketplace' && (
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                 <div>
                    <h2 className="text-2xl font-bold text-white">Service Marketplace</h2>
                    <p className="text-slate-400">Find professionals for your academic & tech needs.</p>
                 </div>
                 <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 text-sm hover:bg-slate-700">Filters</button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-900/20 hover:bg-blue-500">+ Post Request</button>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {MOCK_SERVICES.map((service) => (
                    <div key={service.id} className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden hover:border-blue-500/50 transition group shadow-lg">
                       <div className="h-32 bg-slate-700/50 relative p-4 flex flex-col justify-between group-hover:bg-slate-700 transition">
                          <div className="flex justify-between items-start">
                             <span className="bg-black/30 text-white text-[10px] px-2 py-1 rounded backdrop-blur-md border border-white/10">{service.category}</span>
                             <div className="bg-white/10 p-1.5 rounded-lg text-white"><Briefcase size={16}/></div>
                          </div>
                          <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold">
                             <Star size={12} fill="currentColor"/> {service.rating}
                          </div>
                       </div>
                       <div className="p-5">
                          <h3 className="font-bold text-white text-lg mb-1 leading-tight">{service.title}</h3>
                          <p className="text-slate-400 text-sm mb-4">by <span className="text-blue-400 hover:underline cursor-pointer">{service.provider}</span></p>
                          
                          <div className="flex items-center gap-4 text-xs text-slate-500 mb-6 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                             <div className="flex items-center gap-1"><Clock size={12}/> {service.delivery}</div>
                             <div className="w-px h-3 bg-slate-700"></div>
                             <div className="flex items-center gap-1"><Shield size={12}/> Verified</div>
                          </div>

                          <div className="flex items-center justify-between">
                             <div className="text-xl font-bold text-white">{service.price}</div>
                             <button className="text-blue-400 text-sm font-bold hover:text-white transition">View Details →</button>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
            </div>
          )}

          {/* PLACEHOLDER FOR OTHER TABS */}
          {['mentors', 'resources', 'settings'].includes(activeTab) && (
             <div className="flex flex-col items-center justify-center h-full text-center p-8">
                <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 animate-pulse">
                   <Settings size={40} className="text-slate-600"/>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Coming Soon</h2>
                <p className="text-slate-400 max-w-md">This module is under development for the MVP Phase 2. Stay tuned for updates!</p>
             </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;