import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Award, 
  Send, 
  Loader, 
  BookOpen, 
  Calendar,
  FileText,
  BarChart2,
  Download,
  Info
} from 'lucide-react';
import { StudentProfile } from '../types';

interface CounselorPortalProps {
  profile: StudentProfile;
  activeLanguage?: 'EN' | 'ML';
}

type SubTab = 
  | 'overview' 
  | 'assessment' 
  | 'guidance-materials' 
  | 'downloadable' 
  | 'analytics' 
  | 'ai-mentor';

export default function CounselorPortal({ profile, activeLanguage = 'EN' }: CounselorPortalProps) {
  const [activeTab, setActiveTab] = useState<SubTab>('overview');

  // Printable materials list
  const materials = [
    { title: 'Plus One Science Stream Allocation Sheet', size: '1.2 MB', downloads: '450 downloads', type: 'PDF' },
    { title: 'Kerala Polytechnic Lateral Entry LET Syllabus Handbook', size: '2.5 MB', downloads: '320 downloads', type: 'PDF' },
    { title: 'Vocational Higher Secondary Course VHSE Options Guide', size: '840 KB', downloads: '180 downloads', type: 'PDF' }
  ];

  // AI Mentor state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: `👋 Hello Educator! Welcome to your **Career Counsellor & Teacher Assistant**.\n\nI can help you prepare **counseling slide outlines**, write **mock letters to parents**, generate **stream selection worksheets**, or answer **student psych questions**. What can I assist you with today?`
    }
  ]);
  const [chatLoading, setChatLoading] = useState(false);

  const handleSendChat = async (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim() || chatLoading) return;

    const userMsg = textToSend;
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setChatInput('');
    setChatLoading(true);

    try {
      const response = await fetch('/api/ai/general-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `[COUNSELOR context: Educator or Counselor is seeking guidance to help students in Kerala. Focus on standard career options, Kerala admissions, educational psychology, or printable resources.] Student says: ${userMsg}`,
          history: chatMessages.slice(-6).map(m => ({ role: m.role, content: m.content })),
          profile
        })
      });
      const data = await response.json();
      setChatMessages(prev => [...prev, { role: 'model', content: data.text || 'Sorry, I couldn\'t fetch a response.' }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { role: 'model', content: 'Connection issue. Please try again later.' }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div id="counselor-portal-hub" className="space-y-6">
      
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-800 via-indigo-900 to-slate-950 text-white p-8 border border-indigo-900 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl -z-10" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/20 text-xs font-bold text-blue-200 uppercase tracking-widest">
            <Users className="w-3.5 h-3.5 text-blue-300" />
            Counsellor Desk • അധ്യാപക സഹായി
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            Empower the Next Generation.
          </h1>
          <p className="text-sm md:text-base text-blue-100/90 leading-relaxed max-w-2xl font-medium">
            Access printable resources, student analytics, structured guidance slides, and direct assistance to help you lead your students towards their dream careers with confidence.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                setActiveTab('ai-mentor');
                handleSendChat("Generate an outline for a 30-minute seminar on 'Choosing streams after Class 10' for my students.");
              }}
              className="bg-white text-slate-950 hover:bg-slate-50 transition-all font-black text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-indigo-600 animate-bounce" />
              Generate Seminar Outline
            </button>
          </div>
        </div>
      </div>

      {/* 2. SUB-TABS NAVIGATION */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none select-none">
        {[
          { id: 'overview', label: 'Overview', icon: BookOpen },
          { id: 'assessment', label: 'Student Assessment', icon: FileText },
          { id: 'guidance-materials', label: 'Guidance Material', icon: Calendar },
          { id: 'downloadable', label: 'Worksheets & Downloads', icon: Download },
          { id: 'analytics', label: 'Progress Analytics', icon: BarChart2 },
          { id: 'ai-mentor', label: 'AI Counselor Assistant', icon: Sparkles }
        ].map(t => {
          const Icon = t.icon;
          const isSelected = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as SubTab)}
              className={`flex items-center gap-2.5 px-4.5 py-3 rounded-2xl text-xs font-black tracking-tight shrink-0 transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-500/10'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* 3. ACTIVE TAB CONTENT RENDER */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.15 }}
          className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs"
        >
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800 font-sans">Educator Supporting Platforms</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Educators, mentors, and counselors serve as pivotal guidance beacons in a student's high school life. This portal hosts pre-designed guidelines, worksheets, and analytical trackers to simplify counseling pipelines.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-indigo-600 text-lg font-black">Pre-designed</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Printable Handbooks</h4>
                  <p className="text-xs text-slate-500 font-medium">Download stream selection workbooks or single-window admission brochures ready to distribute in classrooms.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-indigo-600 text-lg font-black">Psych Guides</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Counselling Outlines</h4>
                  <p className="text-xs text-slate-500 font-medium">Access counseling templates, career matching slide files, and strategies for parent seminars.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-indigo-600 text-lg font-black">AI Helper</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">24/7 AI Assistant</h4>
                  <p className="text-xs text-slate-500 font-medium">Use our customized AI companion to draft letters, evaluate student options, or format study planners.</p>
                </div>
              </div>
            </div>
          )}

          {/* STUDENT ASSESSMENT */}
          {activeTab === 'assessment' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Student Counselling Profile Outlines</h3>
                <p className="text-xs text-slate-500 font-medium">Use this template checklist during individual student counseling sessions.</p>
              </div>

              <div className="space-y-3">
                {[
                  { title: 'Academic Performance History', desc: 'Verify comfortable score trends across 9th and 10th standard board preps.' },
                  { title: 'Natural Passion/Aptitude Mapping', desc: 'Identify if the candidate leans towards active mechanics, theoretical logic, group management, or visual arts.' },
                  { title: 'Economic & Relocation Limits', desc: 'Check family annual income profiles to match government quotas and scholarships early.' }
                ].map((as, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 flex gap-3">
                    <div className="w-5 h-5 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center font-bold text-xs shrink-0">{i+1}</div>
                    <div>
                      <h4 className="text-xs font-black text-slate-800">{as.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-medium mt-0.5">{as.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GUIDANCE MATERIAL */}
          {activeTab === 'guidance-materials' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Structuring Classroom Guidance Seminars</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  We recommend that high school counselors host at least 2 central career seminars before terminal board exams begin. Use these structure parameters.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                  <h4 className="text-xs font-black text-slate-800">💡 Plus One Stream Seminar</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Introduce Science, Commerce, Humanities, and VHSE streams objectively without personal bias. Break the myth that only science guarantees income.</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                  <h4 className="text-xs font-black text-slate-800">📋 Scholarship & Allotment Seminar</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Focus heavily on securing income and community certificates early. Walk parents through the Single-Window HSCAP/poly admission trials.</p>
                </div>
              </div>
            </div>
          )}

          {/* WORKSHEETS & DOWNLOADS */}
          {activeTab === 'downloadable' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Printable Outlines & Handbooks</h3>
                <p className="text-xs text-slate-500 font-medium">Ready to download and print in PDF format.</p>
              </div>

              <div className="space-y-3">
                {materials.map((mat, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-black text-slate-800">{mat.title}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-bold uppercase">{mat.size} • {mat.downloads}</p>
                    </div>
                    <button
                      onClick={() => alert(`Beginning download of "${mat.title}"...`)}
                      className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shrink-0 self-start sm:self-auto cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download {mat.type}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROGRESS ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Counselling Progress Statistics</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Track general performance levels and counselor actions across the class.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl text-center">
                  <span className="text-[10px] font-black uppercase text-slate-400">Total Students</span>
                  <h4 className="text-lg font-black text-indigo-600 mt-1">120</h4>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl text-center">
                  <span className="text-[10px] font-black uppercase text-slate-400">Quiz Completed</span>
                  <h4 className="text-lg font-black text-indigo-600 mt-1">94</h4>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl text-center">
                  <span className="text-[10px] font-black uppercase text-slate-400">Stream Allocated</span>
                  <h4 className="text-lg font-black text-indigo-600 mt-1">82</h4>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl text-center">
                  <span className="text-[10px] font-black uppercase text-slate-400">Scholarships verified</span>
                  <h4 className="text-lg font-black text-indigo-600 mt-1">45</h4>
                </div>
              </div>
            </div>
          )}

          {/* AI COUNSELOR CHAT */}
          {activeTab === 'ai-mentor' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">Teacher & Counselor AI Assistant</h3>
                <p className="text-xs text-slate-500 font-medium">Bilingual tool to help format educational worksheets, letters, and counseling notes.</p>
              </div>

              {/* Chat Canvas */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 scrollbar-thin">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed font-semibold whitespace-pre-line shadow-xs ${
                      msg.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="p-3.5 rounded-2xl bg-white text-slate-400 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs">
                      <Loader className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                      AI Mentor is outlining counselor notes...
                    </div>
                  </div>
                )}
              </div>

              {/* Input row */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  placeholder="Ask for slide ideas, letter drafts to parents, or counseling tips..."
                  className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4.5 rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-indigo-500/10"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

    </div>
  );
}
