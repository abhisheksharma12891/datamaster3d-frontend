import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, User, Briefcase, Award, Settings, LogOut, 
  Cpu, Search, Shield, FileText, Video, Share2, 
  CheckCircle, Clock, DollarSign, Menu, X, Send, Paperclip,
  Activity, Star, Layout, Users
} from 'lucide-react';

// --- FIREBASE IMPORTS ---
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

// ==================================================================
// ⚠️ IMPORTANT: PASTE YOUR REAL FIREBASE CONFIG HERE
// ==================================================================


const firebaseConfig = {
  apiKey: "AIzaSyD1F-vxFJaw0KX-CQVnvWx3lGt-6N9UIk8",
  authDomain: "datamaster3d-db.firebaseapp.com",
  projectId: "datamaster3d-db",
  storageBucket: "datamaster3d-db.firebasestorage.app",
  messagingSenderId: "40297388010",
  appId: "1:40297388010:web:1bdb455f0a10c4a8314493",
  measurementId: "G-XP61Y4XQHE"
};

// --- INITIALIZE FIREBASE SAFELY ---
let app;
let auth;
let db;
let googleProvider;

try {
    // This check prevents crashing if you haven't pasted keys yet
    if (firebaseConfig.apiKey && !firebaseConfig.apiKey.includes("PASTE YOUR REAL KEY")) {
        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        db = getFirestore(app);
        googleProvider = new GoogleAuthProvider();
    } else {
        console.warn("⚠️ Firebase Config is missing! Please update the keys in App.js");
    }
} catch (error) {
    console.error("Firebase Initialization Error:", error);
}

// --- MOCK DATA FOR UI ---
const MOCK_MENTORS = [
  { id: 1, name: "Dr. Aditi Rao", role: "AI Scientist", niche: "NLP & Chatbots", rate: "₹1500/hr", rating: 4.9, image: "https://randomuser.me/api/portraits/women/44.jpg", badge: "Top Rated" },
  { id: 2, name: "Rahul Verma", role: "Full Stack Dev", niche: "MERN Stack", rate: "₹800/hr", rating: 4.7, image: "https://randomuser.me/api/portraits/men/32.jpg", badge: "Verified" },
  { id: 3, name: "Priya Sharma", role: "Data Analyst", niche: "Power BI & SQL", rate: "₹600/hr", rating: 5.0, image: "https://randomuser.me/api/portraits/women/68.jpg", badge: "Expert" },
];

const MOCK_SERVICES = [
  { id: 101, title: "Final Year Project Help", provider: "TechSolutions", price: "₹5000", delivery: "7 Days", rating: 4.8, category: "Engineering" },
  { id: 102, title: "Thesis Writing", provider: "AcademicPro", price: "₹3500", delivery: "10 Days", rating: 4.9, category: "Ph.D" },
  { id: 103, title: "1-on-1 Python Coaching", provider: "CodeMaster", price: "₹500/session", delivery: "Instant", rating: 4.7, category: "Coding" },
];

// --- 1. AUTH SCREEN (REAL GOOGLE LOGIN) ---
const AuthScreen = () => {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      if (!auth) {
        alert("🚨 Error: Please paste your Firebase Keys in App.js code first!");
        setLoading(false);
        return;
      }
      
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Save user to Firestore Database
      await setDoc(doc(db, "users", user.uid), {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
        role: "student", // Default role
        lastLogin: new Date()
      }, { merge: true });

    } catch (error) {
      console.error("Login Failed:", error);
      alert("Login Failed: " + error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="bg-slate-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700 z-10 text-center relative">
        <div className="mb-6 flex justify-center">
           <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
             <Cpu size={32} className="text-white" />
           </div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Data Master 3D</h1>
        <p className="text-slate-400 text-sm mb-8">Join the Future of Mentorship</p>

        <button 
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-white text-slate-900 font-bold py-3 rounded-lg flex items-center justify-center gap-3 hover:bg-slate-200 transition shadow-lg disabled:opacity-50"
        >
          {loading ? (
            <span>Signing in...</span>
          ) : (
            <>
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6" alt="G" />
              Continue with Google
            </>
          )}
        </button>
        
        <p className="mt-4 text-xs text-slate-500">
          {!auth ? "⚠️ Setup Required: Add keys in App.js" : "Secure Login via Firebase"}
        </p>
      </div>
    </div>
  );
};

// --- 2. AI BOT COMPONENT ---
const AIChatBot = () => {
  const [messages, setMessages] = useState([{ id: 1, sender: 'bot', text: "Hi! I'm your AI Mentor. Need a roadmap or project idea?" }]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add User Message
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: input }]);
    const userInput = input.toLowerCase();
    setInput("");

    // Simulate AI Response (The "Brain" Placeholder)
    setTimeout(() => {
      let botResponse = "That's interesting! Let me find resources for you.";
      
      if (userInput.includes('roadmap')) {
        botResponse = "Here is a quick roadmap for Data Science:\n1. Learn Python & SQL\n2. Master Pandas & Visualization\n3. Learn Machine Learning Algorithms";
      } else if (userInput.includes('project')) {
        botResponse = "For a beginner project, I suggest building a 'Stock Price Predictor' or a 'Movie Recommendation System'.";
      } else if (userInput.includes('hello')) {
        botResponse = "Hello there! Ready to learn something new today?";
      }

      setMessages(prev => [...prev, { id: Date.now()+1, sender: 'bot', text: botResponse }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[500px] bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
      <div className="bg-slate-900 p-4 border-b border-slate-700 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center"><Cpu size={16} className="text-white"/></div>
        <div>
          <h3 className="font-bold text-white text-sm">AI Mentor Bot</h3>
          <div className="text-xs text-green-400 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Online</div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-800/50">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none border border-slate-600'}`}>
              {msg.text.split('\n').map((line, i) => <div key={i}>{line}</div>)}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 bg-slate-900 border-t border-slate-700 flex gap-2">
        <input 
          type="text" 
          className="flex-1 bg-slate-800 text-white px-4 py-2 rounded-full focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm border border-slate-700" 
          placeholder="Ask for guidance..." 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          onKeyPress={e => e.key === 'Enter' && handleSend()} 
        />
        <button onClick={handleSend} className="bg-blue-600 p-2 rounded-full text-white hover:bg-blue-500 transition"><Send size={18}/></button>
      </div>
    </div>
  );
};

// --- 3. MAIN APP LAYOUT ---
const App = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Auth Listener
  useEffect(() => {
    if (!auth) {
        setLoading(false);
        return;
    }
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (auth) await signOut(auth);
    setUser(null);
  };

  // Loading State
  if (loading) return (
    <div className="h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p>Loading Data Master...</p>
    </div>
  );

  // If Not Logged In
  if (!user) return <AuthScreen />;

  // Sidebar Helper
  const SidebarItem = ({ id, label, icon: Icon }) => (
    <button onClick={() => { setActiveTab(id); setMobileMenuOpen(false); }} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === id ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
      <Icon size={20} className={activeTab === id ? 'text-white' : ''} /> <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      
      {/* MOBILE OVERLAY */}
      {mobileMenuOpen && <div className="fixed inset-0 bg-black/60 z-20 md:hidden" onClick={() => setMobileMenuOpen(false)}></div>}

      {/* SIDEBAR */}
      <aside className={`fixed md:relative z-30 w-72 h-full bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
           <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center"><Cpu size={18} className="text-white"/></div>
           <h1 className="text-xl font-bold text-white tracking-tight">Data Master</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2">Menu</div>
          <SidebarItem id="dashboard" label="Dashboard" icon={Layout} />
          <SidebarItem id="projects" label="Project Board" icon={FileText} />
          <SidebarItem id="marketplace" label="Marketplace" icon={DollarSign} />
          <SidebarItem id="mentors" label="Find Mentors" icon={Users} />
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3 mb-4 bg-slate-800 p-3 rounded-xl border border-slate-700">
             <img src={user.photoURL || "https://via.placeholder.com/40"} className="w-10 h-10 rounded-full border-2 border-green-500" alt="User"/>
             <div className="overflow-hidden">
               <div className="text-sm font-bold text-white truncate w-24">{user.displayName || "User"}</div>
               <div className="text-xs text-slate-400">Student Account</div>
             </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-red-500/10 hover:text-red-400 py-2 rounded-lg text-sm transition text-slate-400 border border-slate-700 hover:border-red-500/50">
            <LogOut size={16}/> Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-6 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-slate-400 hover:text-white"><Menu/></button>
            <h2 className="text-lg font-bold text-white capitalize flex items-center gap-2">
              {activeTab === 'dashboard' && <Layout size={18} className="text-blue-500"/>}
              {activeTab === 'projects' && <FileText size={18} className="text-purple-500"/>}
              {activeTab === 'marketplace' && <DollarSign size={18} className="text-green-500"/>}
              {activeTab}
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-900/20 transition transform hover:scale-105">
               Upgrade Pro 👑
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-slate-700">
          
          {/* DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Welcome Banner */}
              <div className="bg-gradient-to-r from-blue-900 to-slate-900 p-8 rounded-2xl border border-slate-700 relative overflow-hidden">
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold text-white mb-2">Hello, {user.displayName ? user.displayName.split(' ')[0] : 'Scholar'}! 👋</h2>
                  <p className="text-blue-200">You are on the <span className="font-bold text-white">Free Plan</span>. Upgrade to unlock unlimited mentorship.</p>
                </div>
                <div className="absolute right-0 top-0 opacity-10 transform translate-x-10 -translate-y-10">
                  <Cpu size={200} className="text-white"/>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Mentors List */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white">Top Rated Mentors</h3>
                    <button className="text-blue-400 text-sm hover:underline">View All</button>
                  </div>
                  <div className="grid gap-4">
                    {MOCK_MENTORS.map(m => (
                      <div key={m.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center justify-between hover:border-blue-500 transition group">
                        <div className="flex items-center gap-4">
                          <img src={m.image} className="w-14 h-14 rounded-full border-2 border-slate-600 group-hover:border-blue-500 transition" alt={m.name}/>
                          <div>
                            <div className="font-bold text-white text-lg">{m.name}</div>
                            <div className="text-sm text-slate-400">{m.role} • {m.niche}</div>
                            <div className="text-xs text-yellow-500 flex items-center gap-1 mt-1"><Star size={12} fill="currentColor"/> {m.rating}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-white mb-2">{m.rate}</div>
                          <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-900/20">Connect</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Chatbot */}
                <div className="lg:col-span-1">
                   <AIChatBot />
                </div>
              </div>
            </div>
          )}

          {/* MARKETPLACE VIEW */}
          {activeTab === 'marketplace' && (
             <div className="max-w-6xl mx-auto">
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-bold text-white">Services Market</h2>
                 <button className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-700 text-sm hover:bg-slate-700">Filters</button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {MOCK_SERVICES.map(s => (
                   <div key={s.id} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:border-blue-500 transition group cursor-pointer">
                     <div className="h-32 bg-slate-700/50 p-4 flex flex-col justify-between group-hover:bg-slate-700 transition">
                        <div className="flex justify-between">
                          <span className="bg-black/30 text-white text-xs px-2 py-1 rounded backdrop-blur-md">{s.category}</span>
                          <Briefcase size={16} className="text-slate-400"/>
                        </div>
                        <div className="text-yellow-400 text-xs font-bold flex items-center gap-1"><Star size={12} fill="currentColor"/> {s.rating}</div>
                     </div>
                     <div className="p-5">
                       <h3 className="font-bold text-white text-lg mb-1">{s.title}</h3>
                       <p className="text-slate-400 text-sm mb-4">by <span className="text-blue-400">{s.provider}</span></p>
                       <div className="flex justify-between items-center pt-4 border-t border-slate-700">
                         <span className="text-green-400 font-bold text-lg">{s.price}</span>
                         <button className="text-blue-400 text-sm font-bold hover:text-white transition">Details →</button>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
          )}

          {/* PROJECT BOARD VIEW */}
          {activeTab === 'projects' && (
            <div className="flex flex-col items-center justify-center h-full text-center p-10">
               <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                 <FileText size={32} className="text-purple-500"/>
               </div>
               <h3 className="text-xl font-bold text-white mb-2">Project Board</h3>
               <p className="text-slate-400 max-w-md">Your active projects and Trello-style boards will appear here. This module is connected to your database.</p>
            </div>
          )}

          {/* PLACEHOLDERS */}
          {['mentors'].includes(activeTab) && (
             <div className="flex flex-col items-center justify-center h-full text-center p-8">
                <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 animate-pulse">
                   <Settings size={40} className="text-slate-600"/>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Under Development</h2>
                <p className="text-slate-400 max-w-md">This feature will be available in the next update.</p>
             </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;