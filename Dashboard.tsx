
import React, { useState, useEffect } from 'react';
import { Folder, Plus, ArrowLeft, Clock, MoreHorizontal, FileText } from './icons/IconComponents';

// Types
interface Project {
    id: string;
    name: string;
    description: string;
    status: 'Active' | 'Completed' | 'On Hold';
    lastUpdated: string;
    content: string; // Simulated doc content
}

const fakeUsers = [
    { name: 'Alice', color: 'bg-red-500' },
    { name: 'Bob', color: 'bg-green-500' },
    { name: 'Charlie', color: 'bg-yellow-500' },
];

const simulatedTyping = [
    "Okay, let's get this document started.",
    "\n\nI think the main goal for Q3 should be user retention.",
    "\nHow about we add a gamification feature?",
    "\nGood idea. We could add badges and a leaderboard.",
    "\n\nLet's outline the spec for that here:\n1. User profiles need a 'points' field.\n2. Create a 'badges' table in the DB.\n3. Build a leaderboard component for the dashboard.",
    "\n\nPerfect. I'll start mocking up the UI for the badges.",
];

const Dashboard: React.FC = () => {
    // State
    const [projects, setProjects] = useState<Project[]>([
        { 
            id: '1', 
            name: 'Project Zeta', 
            description: 'Q3 Planning and Architecture Review',
            status: 'Active', 
            lastUpdated: '2 mins ago',
            content: "## Project Zeta - Q3 Planning\n\n" 
        },
        { 
            id: '2', 
            name: 'Marketing Automations', 
            description: 'Zapier workflows and Email Sequences',
            status: 'On Hold', 
            lastUpdated: '3 days ago',
            content: "## Marketing Ops\n\n- [ ] Setup SendGrid\n- [ ] Connect CRM\n" 
        },
        { 
            id: '3', 
            name: 'Customer Portal MVP', 
            description: 'Core features for the client dashboard',
            status: 'Completed', 
            lastUpdated: '1 week ago',
            content: "## MVP Specs\n\nAll features delivered and tested." 
        }
    ]);

    const [activeProject, setActiveProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Editor State
    const [editorContent, setEditorContent] = useState("");
    const [typingIndex, setTypingIndex] = useState(0);

    // Form State
    const [newProjectName, setNewProjectName] = useState("");
    const [newProjectDesc, setNewProjectDesc] = useState("");

    // Effect to sync content when opening a project
    useEffect(() => {
        if (activeProject) {
            setEditorContent(activeProject.content);
            // Only trigger simulation for Project Zeta for demo purposes
            if (activeProject.id === '1') {
                setTypingIndex(0); 
            } else {
                setTypingIndex(simulatedTyping.length); // Skip simulation
            }
        }
    }, [activeProject]);

    // Simulate real-time collaboration (only if active project is Zeta)
    useEffect(() => {
        if (!activeProject || activeProject.id !== '1' || typingIndex >= simulatedTyping.length) return;

        const timer = setTimeout(() => {
            setEditorContent(prev => prev + simulatedTyping[typingIndex]);
            setTypingIndex(prev => prev + 1);
        }, 2000 + Math.random() * 2000);

        return () => clearTimeout(timer);
    }, [typingIndex, activeProject]);

    // Handlers
    const handleCreateProject = (e: React.FormEvent) => {
        e.preventDefault();
        
        const newProject: Project = {
            id: Math.random().toString(36).substr(2, 9),
            name: newProjectName || "New Project",
            description: newProjectDesc || "No description provided",
            status: 'Active',
            lastUpdated: 'Just now',
            content: `# ${newProjectName || "New Project"}\n\nStart typing here...`
        };
        
        // Use functional update to ensure we have the latest state
        setProjects(prevProjects => [newProject, ...prevProjects]);
        
        setNewProjectName("");
        setNewProjectDesc("");
        setIsModalOpen(false);
        setActiveProject(newProject);
    };

    const handleCloseProject = () => {
        if (activeProject) {
            // Update the project content in the list using functional state update
            setProjects(prevProjects => 
                prevProjects.map(p => 
                    p.id === activeProject.id ? { ...p, content: editorContent } : p
                )
            );
        }
        setActiveProject(null);
    };

    const getStatusColor = (status: Project['status']) => {
        switch(status) {
            case 'Active': return 'bg-green-500/10 text-green-400 border-green-500/20';
            case 'Completed': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'On Hold': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
            default: return 'bg-slate-800 text-slate-400';
        }
    };

    return (
        <section className="py-12 md:py-16 min-h-[80vh]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                            {activeProject ? (
                                <span className="flex items-center gap-2">
                                    <span className="text-slate-500 cursor-pointer hover:text-slate-300 transition-colors" onClick={handleCloseProject}>Projects</span>
                                    <span className="text-slate-600">/</span>
                                    <span>{activeProject.name}</span>
                                </span>
                            ) : "My Projects"}
                        </h1>
                        {!activeProject && (
                            <p className="text-slate-400">Manage your MVP builds, automations, and documentation.</p>
                        )}
                    </div>

                    {!activeProject && (
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-5 rounded-lg transition-all duration-300 shadow-lg shadow-blue-600/20"
                        >
                            <Plus className="w-5 h-5" />
                            <span>New Project</span>
                        </button>
                    )}
                    
                    {activeProject && (
                        <button 
                            onClick={handleCloseProject}
                            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium py-2.5 px-5 rounded-lg transition-colors border border-slate-700"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back to Dashboard</span>
                        </button>
                    )}
                </div>

                {/* MAIN CONTENT AREA */}
                {activeProject ? (
                    // --- EDITOR VIEW ---
                    <div className="bg-slate-900/50 border border-slate-800 rounded-xl shadow-2xl overflow-hidden fade-in-up animate-fade-in-up">
                        {/* Editor Toolbar */}
                        <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/80 backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-500/10 rounded-lg">
                                    <FileText className="w-5 h-5 text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">Project Document</p>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${activeProject.status === 'Active' ? 'bg-green-500 animate-pulse' : 'bg-slate-500'}`}></div>
                                        <p className="text-xs text-slate-400">
                                            {activeProject.status === 'Active' ? 'Live Collaboration' : 'Read Only Mode'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            {/* Presence Indicators */}
                            <div className="flex items-center space-x-2">
                                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold hidden sm:inline">Editing:</span>
                                <div className="flex -space-x-2">
                                    {fakeUsers.map(user => (
                                        <div key={user.name} title={user.name} className={`w-8 h-8 rounded-full ${user.color} border-2 border-slate-900 flex items-center justify-center text-white font-bold text-xs shadow-sm transform hover:-translate-y-1 transition-transform cursor-help`}>
                                            {user.name.charAt(0)}
                                        </div>
                                    ))}
                                    <div title="You" className="w-8 h-8 rounded-full bg-blue-600 border-2 border-slate-900 flex items-center justify-center text-white font-bold text-xs ring-2 ring-slate-800 z-10">
                                        You
                                    </div>
                                </div>
                                <button className="ml-4 p-2 hover:bg-slate-800 rounded-full transition-colors">
                                    <MoreHorizontal className="w-5 h-5 text-slate-400" />
                                </button>
                            </div>
                        </div>
                        
                        {/* Text Area */}
                        <div className="p-4 md:p-6 bg-[#0F172A] min-h-[60vh]">
                            <textarea
                                value={editorContent}
                                onChange={(e) => setEditorContent(e.target.value)}
                                className="w-full h-[60vh] bg-transparent text-slate-300 p-2 focus:outline-none font-mono text-sm leading-relaxed resize-none selection:bg-blue-500/30"
                                placeholder="Start typing..."
                            />
                        </div>
                    </div>
                ) : (
                    // --- LIST VIEW ---
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in-up">
                        {projects.map((project, index) => (
                            <div 
                                key={project.id}
                                onClick={() => setActiveProject(project)}
                                className="group bg-slate-900/40 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900/80 p-6 rounded-xl transition-all duration-300 cursor-pointer flex flex-col h-full hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-blue-600/20 transition-colors">
                                        <Folder className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />
                                    </div>
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                                        {project.status}
                                    </span>
                                </div>
                                
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{project.name}</h3>
                                <p className="text-slate-400 text-sm mb-6 line-clamp-2 flex-grow">
                                    {project.description}
                                </p>
                                
                                <div className="border-t border-slate-800 pt-4 mt-auto flex items-center justify-between text-xs text-slate-500">
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-3.5 h-3.5" />
                                        <span>{project.lastUpdated}</span>
                                    </div>
                                    <div className="flex -space-x-2">
                                        <div className="w-6 h-6 rounded-full bg-slate-700 border border-slate-800 flex items-center justify-center text-[9px] text-white">A</div>
                                        <div className="w-6 h-6 rounded-full bg-slate-700 border border-slate-800 flex items-center justify-center text-[9px] text-white">B</div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Add New Project Card */}
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="border-2 border-dashed border-slate-800 hover:border-blue-500/50 hover:bg-blue-900/5 rounded-xl p-6 flex flex-col items-center justify-center gap-4 transition-all duration-300 group min-h-[240px]"
                        >
                            <div className="w-12 h-12 rounded-full bg-slate-800 group-hover:bg-blue-600/20 flex items-center justify-center transition-colors">
                                <Plus className="w-6 h-6 text-slate-400 group-hover:text-blue-400" />
                            </div>
                            <p className="font-medium text-slate-400 group-hover:text-blue-400">Create New Project</p>
                        </button>
                    </div>
                )}
            </div>

            {/* Create Project Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-8 max-w-md w-full shadow-2xl animate-fade-in-up">
                        <h2 className="text-2xl font-bold text-white mb-6">Create New Project</h2>
                        <form onSubmit={handleCreateProject} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Project Name</label>
                                <input 
                                    type="text" 
                                    required
                                    value={newProjectName}
                                    onChange={(e) => setNewProjectName(e.target.value)}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                    placeholder="e.g. SaaS Dashboard MVP"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Description</label>
                                <textarea 
                                    value={newProjectDesc}
                                    onChange={(e) => setNewProjectDesc(e.target.value)}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none h-24"
                                    placeholder="Briefly describe the project goals..."
                                />
                            </div>
                            <div className="flex items-center gap-3 pt-2">
                                <button 
                                    type="button" 
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg transition-colors shadow-lg shadow-blue-600/20"
                                >
                                    Create Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Dashboard;
