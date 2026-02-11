import React, { useState, useRef, useEffect } from 'react';
import { 
    MessageSquare, 
    Image as ImageIcon, 
    Box, 
    Settings, 
    LogOut, 
    Send, 
    Plus,
    History,
    ChevronLeft,
    ChevronRight,
    Loader2,
    Command,
    MoreHorizontal,
    X,
    Square,
    Monitor,
    Download,
    Trash2,
    Save,
    Palette,
    Wand2
} from 'lucide-react';
import { generateResponse } from '../services/geminiService';
import { ChatMessage, MessageRole, MessageType, Project } from '../types';

interface DashboardProps {
    user: { name: string };
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
    // Current Project State
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
    const [currentProjectName, setCurrentProjectName] = useState<string>("Untitled Design");
    
    // Application State
    const [projects, setProjects] = useState<Project[]>([]);
    const [input, setInput] = useState('');
    const [attachment, setAttachment] = useState<string | null>(null);
    const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9'>('16:9'); // Default to 16:9 for Thumbnails
    const [isLoading, setIsLoading] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Auto-save logic
    useEffect(() => {
        if (messages.length > 0) {
            saveCurrentProject(false);
        }
    }, [messages]);

    const saveCurrentProject = (forceNew: boolean = false) => {
        if (messages.length === 0) return;

        const timestamp = Date.now();
        
        // Determine name if it's untitled
        let name = currentProjectName;
        if (name === "Untitled Design" || !currentProjectId) {
            const firstUserMsg = messages.find(m => m.role === MessageRole.USER);
            if (firstUserMsg) {
                name = firstUserMsg.content.slice(0, 20) + (firstUserMsg.content.length > 20 ? "..." : "");
                setCurrentProjectName(name);
            }
        }

        if (currentProjectId && !forceNew) {
            // Update existing
            setProjects(prev => prev.map(p => 
                p.id === currentProjectId 
                ? { ...p, messages: [...messages], updatedAt: timestamp, name, type: 'thumbnail' }
                : p
            ));
        } else {
            // Create new
            const newId = crypto.randomUUID();
            const newProject: Project = {
                id: newId,
                name: name,
                updatedAt: timestamp,
                type: 'thumbnail',
                messages: [...messages]
            };
            setProjects(prev => [newProject, ...prev]);
            setCurrentProjectId(newId);
        }
    };

    const handleSend = async () => {
        if (!input.trim() && !attachment) return;

        const userMsg: ChatMessage = {
            id: crypto.randomUUID(),
            role: MessageRole.USER,
            content: input,
            type: attachment ? MessageType.IMAGE : MessageType.TEXT,
            timestamp: Date.now(),
            metadata: attachment ? { imageUrl: attachment } : undefined
        };

        const updatedMessages = [...messages, userMsg];
        setMessages(updatedMessages);
        setInput('');
        setAttachment(null);
        setIsLoading(true);

        // Generate response with aspect ratio
        const response = await generateResponse(
            userMsg.content, 
            updatedMessages, 
            userMsg.metadata?.imageUrl, 
            aspectRatio
        );
        
        setMessages(prev => [...prev, response]);
        setIsLoading(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleNewProject = () => {
        if (messages.length > 0) {
            saveCurrentProject(false);
        }
        setMessages([]);
        setCurrentProjectId(null);
        setCurrentProjectName("Untitled Design");
        setInput('');
        setAttachment(null);
    };

    const handleLoadProject = (project: Project) => {
        if (currentProjectId !== project.id && messages.length > 0) {
             saveCurrentProject();
        }

        setCurrentProjectId(project.id);
        setCurrentProjectName(project.name);
        setMessages(project.messages);
    };

    const handleDeleteProject = (e: React.MouseEvent, projectId: string) => {
        e.stopPropagation();
        setProjects(prev => prev.filter(p => p.id !== projectId));
        if (currentProjectId === projectId) {
            handleNewProject();
        }
    };

    const handleImageUploadTrigger = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const base64 = event.target?.result as string;
            setAttachment(base64);
        };
        reader.readAsDataURL(file);
        e.target.value = '';
    };

    const handleDownloadImage = (url: string, prefix: string) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = `${prefix}-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const toggleAspectRatio = () => {
        setAspectRatio(prev => prev === '1:1' ? '16:9' : '1:1');
    };

    const formatTime = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };

    const renderContent = (msg: ChatMessage) => {
        if (msg.type === MessageType.IMAGE) {
            return (
                <div className="mt-1">
                    {msg.content && <p className="mb-3 text-gray-300 text-sm whitespace-pre-wrap">{msg.content}</p>}
                    <div className="relative group rounded-2xl overflow-hidden border border-white/10 max-w-sm shadow-2xl">
                        <img src={msg.metadata?.imageUrl} alt="Asset" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-sm">
                            <button 
                                onClick={() => msg.metadata?.imageUrl && handleDownloadImage(msg.metadata.imageUrl, 'roflex-gfx')}
                                className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:scale-105 transition-transform shadow-xl flex items-center gap-2"
                            >
                                <Download size={16} />
                                Download GFX
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return (
             <div className="whitespace-pre-wrap leading-7 text-gray-300 font-light tracking-wide">
                {msg.content}
             </div>
        );
    };

    return (
        <div className="flex h-screen bg-[#030303] text-white overflow-hidden p-3 gap-3">
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />

            {/* Floating Sidebar */}
            <div className={`${sidebarCollapsed ? 'w-20' : 'w-[280px]'} bg-[#0A0A0A] rounded-3xl border border-white/5 flex flex-col transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] relative z-20 shadow-2xl overflow-hidden group/sidebar`}>
                {/* Sidebar Header */}
                <div className="p-6 flex items-center justify-between h-20 shrink-0">
                     {!sidebarCollapsed && (
                         <div className="flex items-center gap-3">
                             <div className="w-8 h-8 flex items-center justify-center">
                                 <svg 
                                    width="100%" 
                                    height="100%" 
                                    viewBox="0 0 256 256" 
                                    fill="none" 
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="rounded-lg shadow-lg"
                                >
                                    <rect x="16" y="16" width="224" height="224" rx="48" fill="white"/>
                                    <rect x="48" y="48" width="160" height="160" rx="32" stroke="black" strokeWidth="20"/>
                                    <path d="M108 88L168 128L108 168V88Z" fill="black"/>
                                    <circle cx="176" cy="80" r="8" fill="black"/>
                                    <circle cx="196" cy="104" r="6" fill="black"/>
                                    <circle cx="176" cy="176" r="6" fill="black"/>
                                </svg>
                             </div>
                             <span className="text-lg font-bold tracking-tight text-white">RoFlex</span>
                         </div>
                     )}
                     <button 
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        className={`p-2 rounded-xl hover:bg-white/5 text-gray-500 hover:text-white transition-colors ${sidebarCollapsed ? 'mx-auto' : ''}`}
                     >
                        {sidebarCollapsed ? <ChevronRight size={16}/> : <ChevronLeft size={16}/>}
                     </button>
                </div>

                {/* New Project Button */}
                <div className="px-4 mb-6 shrink-0">
                    <button 
                        onClick={handleNewProject}
                        className={`w-full group relative bg-white hover:bg-gray-200 text-black rounded-xl p-3.5 flex items-center justify-center gap-3 transition-all shadow-lg shadow-white/5 hover:shadow-white/10 ${sidebarCollapsed ? 'px-0' : ''}`}
                    >
                        <Plus size={20} className="transition-transform group-hover:rotate-90" />
                        {!sidebarCollapsed && <span className="font-semibold text-sm">New Design</span>}
                    </button>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto px-4 space-y-1 custom-scrollbar">
                    <div className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-3 px-3 mt-2">
                        {!sidebarCollapsed && "Gallery"}
                    </div>
                    
                    {!sidebarCollapsed && projects.length === 0 && (
                        <div className="mb-8 px-3">
                             <div className="text-sm text-gray-600 italic font-light">No drafts yet</div>
                        </div>
                    )}

                    {!sidebarCollapsed && projects.map(project => (
                        <div 
                            key={project.id}
                            onClick={() => handleLoadProject(project)}
                            className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 ${currentProjectId === project.id ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-gray-400 hover:text-white'}`}
                        >
                             <div className="flex items-center gap-3 overflow-hidden">
                                <ImageIcon size={16} className={currentProjectId === project.id ? "text-white" : "text-gray-500"} />
                                <div className="flex flex-col overflow-hidden">
                                    <span className="text-sm font-medium truncate w-32">{project.name}</span>
                                    <span className="text-[10px] text-gray-600">{formatTime(project.updatedAt)}</span>
                                </div>
                             </div>
                             <button 
                                onClick={(e) => handleDeleteProject(e, project.id)}
                                className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white/10 rounded-lg text-gray-500 hover:text-red-400 transition-all"
                             >
                                <Trash2 size={12} />
                             </button>
                        </div>
                    ))}
                    
                    <div className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mt-8 mb-3 px-3">
                        {!sidebarCollapsed && "Collections"}
                    </div>
                     <div className="group flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer text-gray-400 hover:text-white transition-all duration-300">
                        <Box size={18} className="group-hover:text-blue-400 transition-colors" />
                        {!sidebarCollapsed && <span className="text-sm font-medium">Game Icons</span>}
                    </div>
                     <div className="group flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer text-gray-400 hover:text-white transition-all duration-300">
                        <ImageIcon size={18} className="group-hover:text-purple-400 transition-colors" />
                        {!sidebarCollapsed && <span className="text-sm font-medium">Thumbnails</span>}
                    </div>
                </div>

                {/* User Footer */}
                <div className="p-4 border-t border-white/5 shrink-0 bg-[#0A0A0A]">
                    <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer text-gray-400 hover:text-white group" onClick={onLogout}>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-800 to-gray-700 flex items-center justify-center text-xs font-bold text-white border border-white/10 group-hover:ring-2 group-hover:ring-white/20 transition-all">
                            {user.name[0]}
                        </div>
                        {!sidebarCollapsed && (
                            <div className="flex-1 overflow-hidden">
                                <div className="text-sm font-medium text-white truncate">{user.name}</div>
                                <div className="text-xs text-gray-600 truncate">Pro Designer</div>
                            </div>
                        )}
                        {!sidebarCollapsed && <LogOut size={16} className="text-gray-600 group-hover:text-white" />}
                    </div>
                </div>
            </div>

            {/* Main Content Area (Floating Island) */}
            <div className="flex-1 flex flex-col relative bg-[#0A0A0A] rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
                
                {/* Floating Header */}
                <header className="absolute top-0 left-0 right-0 h-20 z-10 flex items-center justify-between px-8 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/95 to-transparent pointer-events-none">
                    <div className="pointer-events-auto flex items-center gap-3 text-sm">
                         <span className="text-gray-500 font-medium">Studio</span>
                         <span className="text-gray-700">/</span>
                         <span className="text-white font-medium flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${messages.length > 0 ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-gray-600'}`}></span>
                            {currentProjectName}
                         </span>
                    </div>
                    <div className="pointer-events-auto flex items-center gap-4">
                        <div className="flex items-center bg-black/50 rounded-lg p-1 border border-white/5">
                             <div className="px-3 py-1 text-xs text-gray-400 font-mono border-r border-white/5">
                                 {aspectRatio}
                             </div>
                             <div className="px-3 py-1 text-xs text-gray-400 font-mono">
                                 GFX Mode
                             </div>
                        </div>
                    </div>
                </header>

                {/* Chat Scroll Area */}
                <div className="flex-1 overflow-y-auto pt-28 pb-40 px-6 md:px-0 custom-scrollbar scroll-smooth">
                    <div className="max-w-3xl mx-auto space-y-10">
                        {messages.length === 0 ? (
                            <div className="flex flex-col items-center justify-center min-h-[400px] animate-slide-up">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center mb-6 shadow-2xl shadow-purple-500/10">
                                    <Palette size={32} className="text-white" />
                                </div>
                                <h2 className="text-4xl font-semibold text-white mb-3 text-center tracking-tight">
                                    Design Lab
                                </h2>
                                <p className="text-gray-500 mb-12 text-center max-w-md font-light">
                                    What are we designing today? Icons, thumbnails, or game passes?
                                </p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                                    {[
                                        { label: "Simulator Game Icon", icon: Square, desc: "High fidelity, 4k render" },
                                        { label: "Tycoon Thumbnail", icon: Monitor, desc: "Cinematic lighting, wide shot" },
                                        { label: "Anime Battle GFX", icon: Wand2, desc: "Action pose, particle effects" },
                                        { label: "Game Pass Badge", icon: Box, desc: "Clean background, centered" },
                                    ].map((suggestion, idx) => (
                                        <button 
                                            key={idx}
                                            onClick={() => setInput(suggestion.label)}
                                            className="group p-4 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10 transition-all text-left flex items-start gap-4"
                                        >
                                            <div className="p-2.5 rounded-xl bg-[#111] border border-white/5 text-gray-400 group-hover:text-white group-hover:border-white/20 transition-all">
                                                <suggestion.icon size={18} />
                                            </div>
                                            <div>
                                                <span className="block text-sm text-gray-200 font-medium group-hover:text-white mb-0.5">{suggestion.label}</span>
                                                <span className="text-xs text-gray-600">{suggestion.desc}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            messages.map((msg) => (
                                <div key={msg.id} className={`flex gap-6 ${msg.role === MessageRole.USER ? 'flex-row-reverse' : 'flex-row'} animate-slide-up`}>
                                    <div className={`w-10 h-10 rounded-full border border-white/10 flex-shrink-0 flex items-center justify-center shadow-lg ${msg.role === MessageRole.USER ? 'bg-white text-black' : 'bg-black text-white'}`}>
                                        {msg.role === MessageRole.USER ? (
                                            <span className="text-xs font-bold">{user.name[0]}</span>
                                        ) : (
                                            <Wand2 size={16} className="text-white" />
                                        )}
                                    </div>
                                    
                                    <div className={`max-w-[80%] ${msg.role === MessageRole.USER ? 'items-end' : 'items-start'} flex flex-col`}>
                                        <div className={`
                                            rounded-3xl p-5 shadow-sm
                                            ${msg.role === MessageRole.USER 
                                                ? 'bg-white text-black rounded-tr-sm' 
                                                : 'bg-[#111] border border-white/5 text-gray-200 rounded-tl-sm'}
                                        `}>
                                            {renderContent(msg)}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                        {isLoading && (
                            <div className="flex gap-6 animate-pulse">
                                <div className="w-10 h-10 rounded-full border border-white/10 bg-black flex-shrink-0 flex items-center justify-center">
                                    <Wand2 size={16} className="text-white" />
                                </div>
                                <div className="space-y-2 py-3">
                                    <div className="h-2 w-32 bg-white/10 rounded-full"></div>
                                    <div className="h-2 w-48 bg-white/5 rounded-full"></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Floating Omnibox Area */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-30 pointer-events-none bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent">
                    <div className="max-w-3xl mx-auto pointer-events-auto">
                        <div className="relative group">
                            {/* Glow Effect */}
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-400 rounded-3xl blur opacity-0 group-focus-within:opacity-20 transition duration-1000"></div>
                            
                            <div className="relative bg-[#0F0F0F]/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-all group-focus-within:border-white/20 group-focus-within:bg-[#0F0F0F]">
                                {attachment && (
                                    <div className="px-5 pt-4 pb-0 animate-slide-up">
                                        <div className="relative inline-block group/img">
                                            <img src={attachment} alt="Attachment" className="h-20 w-20 object-cover rounded-xl border border-white/10 shadow-lg" />
                                            <button 
                                                onClick={() => setAttachment(null)}
                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600 transition-colors opacity-0 group-hover/img:opacity-100"
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                                <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Describe your thumbnail idea..."
                                    className="w-full bg-transparent border-none outline-none text-white placeholder-gray-500 p-5 text-lg resize-none h-16 font-light leading-relaxed"
                                />
                                <div className="flex items-center justify-between px-4 pb-4">
                                    <div className="flex items-center gap-1">
                                        <button 
                                            onClick={handleImageUploadTrigger}
                                            className={`p-2.5 rounded-xl transition-all ${attachment ? 'text-blue-400 bg-blue-500/10' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
                                            title="Upload Reference Image"
                                        >
                                            <ImageIcon size={20} />
                                        </button>
                                        
                                        <button 
                                            onClick={toggleAspectRatio}
                                            className={`p-2.5 rounded-xl transition-all flex items-center gap-2 ${aspectRatio === '16:9' ? 'text-blue-400 bg-blue-500/10' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
                                            title={`Aspect Ratio: ${aspectRatio}`}
                                        >
                                            {aspectRatio === '1:1' ? <Square size={20} /> : <Monitor size={20} />}
                                            <span className="text-xs font-mono hidden md:inline-block">{aspectRatio}</span>
                                        </button>
                                    </div>
                                    
                                    <button 
                                        onClick={handleSend}
                                        disabled={(!input.trim() && !attachment) || isLoading}
                                        className="fly-button"
                                    >
                                        <div className="svg-wrapper-1">
                                            <div className="svg-wrapper">
                                                {isLoading ? (
                                                    <Loader2 className="animate-spin w-5 h-5 text-white" />
                                                ) : (
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        viewBox="0 0 24 24"
                                                        width="24"
                                                        height="24"
                                                    >
                                                        <path fill="none" d="M0 0h24v24H0z"></path>
                                                        <path
                                                        fill="currentColor"
                                                        d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                                                        ></path>
                                                    </svg>
                                                )}
                                            </div>
                                        </div>
                                        <span>Generate</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <p className="text-center text-[10px] text-gray-600 mt-4 font-mono tracking-wide opacity-60">
                            RoFlex Graphic Engine 2.0 • 4K Renders
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;