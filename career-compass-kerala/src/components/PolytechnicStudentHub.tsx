import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Award, 
  Briefcase, 
  Compass, 
  Send, 
  Loader, 
  Layers, 
  Info,
  BookOpen,
  Calendar,
  School
} from 'lucide-react';
import { StudentProfile } from '../types';

interface PolyHubProps {
  profile: StudentProfile;
  onNavigateToTab: (tabId: string) => void;
  onNavigateToStage?: (stageId: any) => void;
  activeLanguage?: 'EN' | 'ML';
}

type SubTab = 
  | 'overview' 
  | 'curriculum' 
  | 'lateral-entry' 
  | 'career-vs-studies' 
  | 'dte-portals' 
  | 'ai-mentor';

export default function PolytechnicStudentHub({ profile, onNavigateToTab, onNavigateToStage, activeLanguage = 'EN' }: PolyHubProps) {
  const [activeTab, setActiveTab] = useState<SubTab>('overview');

  // AI Mentor state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: `👋 Hello! Welcome to your **Polytechnic Diploma Mentor**.\n\nStudying an engineering diploma in Kerala is highly rewarding. I can help you with **curriculum tips**, **Kerala B.Tech Lateral Entry (LET Exam)** preparation, or compare your options: **getting a direct job (PWD/Overseer) vs entering engineering colleges (B.Tech)**. Ask me any question!`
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
          message: `[POLYTECHNIC context: Student is studying or has completed a Polytechnic Diploma in Kerala. They are preparing for B.Tech Lateral Entry (LET), checking PWD Overseer exams, or assessing jobs.] Student says: ${userMsg}`,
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

  const isMalayalam = activeLanguage === 'ML';
  const l = {
    title: isMalayalam ? "സാങ്കേതിക മികവ്. അനന്തമായ കരിയർ സാധ്യതകൾ." : "Technical Precision. Unlimited Pathways.",
    desc: isMalayalam ? "നേരിട്ടുള്ള വ്യാവസായിക പരിചയം നേടുക. ഡിപ്ലോമ കോഴ്സുകൾ വിജയകരമായി പൂർത്തിയാക്കി ബി.ടെക് രണ്ടാം വർഷത്തിലേക്ക് നേരിട്ട് പ്രവേശനം നേടുകയോ സർക്കാർ ജോലി സ്വന്തമാക്കുകയോ ചെയ്യാം." : "Gain direct industrial competence. Leverage your diploma credentials to step directly into the second year of a professional B.Tech program (LET Exam) or secure immediate public sector recruitments.",
    confusedBtn: isMalayalam ? "🤔 ആശയക്കുഴപ്പം: LET പരീക്ഷയോ ജോലിയോ?" : "🤔 I'm Confused: LET vs Job",
    analyzeBtn: isMalayalam ? "LET പരീക്ഷാ ഗൈഡ്" : "LET Exam Guide",
    overview: isMalayalam ? "അവലോകനം" : "Overview",
    curriculum: isMalayalam ? "ഡി.ടി.ഇ സിലബസ്സ്" : "DTE Curriculum",
    lateral: isMalayalam ? "ബി.ടെക് ലാറ്ററൽ എൻട്രി" : "B.Tech Lateral Entry (LET)",
    careers: isMalayalam ? "ജോലി vs തുടർപഠനം" : "Careers vs B.Tech Studies",
    portals: isMalayalam ? "ഔദ്യോഗിക പോർട്ടലുകൾ" : "Official DTE Portals",
    mentor: isMalayalam ? "AI ഡിപ്ലോമ മെന്റർ" : "AI Diploma Mentor"
  };

  return (
    <div id="polytechnic-student-hub" className="space-y-6">
      
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 via-amber-700 to-amber-950 text-white p-8 border border-amber-900 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl -z-10" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/20 text-xs font-bold text-orange-200 uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5 text-orange-300" />
            Polytechnic Diploma Compass
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            {l.title}
          </h1>
          <p className="text-sm md:text-base text-orange-100/90 leading-relaxed max-w-2xl font-medium">
            {l.desc}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                setActiveTab('ai-mentor');
                handleSendChat("I'm confused whether to prepare for the B.Tech Lateral Entry (LET Exam) or go straight for direct jobs like PWD Overseer. What would you suggest?");
              }}
              className="bg-white text-slate-950 hover:bg-slate-50 transition-all font-black text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-orange-600 animate-bounce" />
              {l.confusedBtn}
            </button>
            <button 
              onClick={() => setActiveTab('lateral-entry')}
              className="bg-orange-600/50 hover:bg-orange-600/80 transition-all border border-orange-500/30 text-white font-black text-xs px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer"
            >
              {l.analyzeBtn}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. SUB-TABS NAVIGATION */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none select-none">
        {[
          { id: 'overview', label: l.overview, icon: BookOpen },
          { id: 'curriculum', label: l.curriculum, icon: School },
          { id: 'lateral-entry', label: l.lateral, icon: Layers },
          { id: 'career-vs-studies', label: l.careers, icon: Briefcase },
          { id: 'dte-portals', label: l.portals, icon: Calendar },
          { id: 'ai-mentor', label: l.mentor, icon: Sparkles }
        ].map(t => {
          const Icon = t.icon;
          const isSelected = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as SubTab)}
              className={`flex items-center gap-2.5 px-4.5 py-3 rounded-2xl text-xs font-black tracking-tight shrink-0 transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-orange-600 text-white border-orange-600 shadow-sm shadow-orange-500/10'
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
                <h3 className="text-lg font-black text-slate-800 font-sans">Engineering Diplomas in Kerala</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  A Polytechnic Engineering Diploma bridges pure school studies with heavy industrial machinery, drafting, and computing. It is an extremely stable option that awards technical degrees by age 20-21.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-orange-600 text-lg font-black">B.Tech LET</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Direct 2nd-Year B.Tech</h4>
                  <p className="text-xs text-slate-500 font-medium">Qualify in the Kerala LET Exam to skip 1st year B.Tech entirely and study alongside standard engineering candidates.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-orange-600 text-lg font-black">Overseer Jobs</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Public Sector Exams</h4>
                  <p className="text-xs text-slate-500 font-medium">Excellent recruitment scope as PWD Overseer Grade I/II/III, Junior Draftsmen, or assistant project operators.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-orange-600 text-lg font-black">Syllabus-Rev</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">State DTE Curriculum</h4>
                  <p className="text-xs text-slate-500 font-medium">Kerala technical schools feature industry-aligned syllabus revisions focusing heavily on modern industrial automation.</p>
                </div>
              </div>
            </div>
          )}

          {/* CURRICULUM */}
          {activeTab === 'curriculum' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">DTE Kerala Revision Curriculum</h3>
                <p className="text-xs text-slate-500 font-medium">Standard engineering branches offered across government and aided polytechnics in Kerala.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: '💻 Computer Engineering', modules: ['Data Structures', 'Microprocessors', 'Web Development Lab', 'Linux OS Admin'], desc: 'Excellent scope for immediate IT system admin or tech support careers.' },
                  { name: '🔌 Electrical & Electronics', modules: ['AC/DC Machinery', 'Power Systems Engineering', 'Electric Circuits Lab', 'Industrial Automation'], desc: 'Essential for power generation plants, grids, and KSEB sub-engineer licenses.' },
                  { name: '🏗 Civil Engineering', modules: ['Surveying & Levelling', 'Building Drafting (AutoCAD)', 'Concrete Technology', 'Geotechnical Engineering'], desc: 'Crucial for construction supervision, municipality draftsmen, and PWD Overseer exams.' },
                  { name: '⚙ Mechanical Engineering', modules: ['Fluid Mechanics', 'Thermal Engineering', 'CNC Machining Lab', 'Automobile Engineering'], desc: 'Prepares for railways, automotive firms, shipyards, and heavy machinery plants.' }
                ].map((br, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-2xl bg-slate-50/40 space-y-2">
                    <h4 className="font-extrabold text-sm text-slate-800">{br.name}</h4>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed">{br.desc}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {br.modules.map((m, idx) => (
                        <span key={idx} className="bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-black">{m}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* B.TECH LATERAL ENTRY */}
          {activeTab === 'lateral-entry' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Kerala B.Tech Lateral Entry Test (LET)</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  The LET exam is managed by the Directorate of Technical Education (DTE) Kerala. Qualifying candidates are admitted directly into the second year (3rd semester) of professional engineering colleges (Government, Aided, and Self-Financing).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 border border-slate-200 rounded-2xl space-y-3 bg-gradient-to-br from-slate-50 to-white">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-orange-500" />
                    LET Syllabus Outline
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-2 font-bold">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>**Mathematics** (Calculus, Matrices, Vectors, Differential Equations)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>**Basic Electrical & Electronics Engineering** (AC/DC logic, semiconductors)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>**Engineering Mechanics & IT Foundations** (Forces, friction, basic IT protocols)</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 border border-slate-200 rounded-2xl space-y-3 bg-gradient-to-br from-slate-50 to-white">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Key Timeline & Dates</h4>
                  <ul className="text-xs text-slate-600 space-y-2 font-bold leading-relaxed">
                    <li>• **Notification Release**: March/April</li>
                    <li>• **Exam Date**: May or June</li>
                    <li>• **Application Link**: Available on official DTE websites</li>
                    <li>• **College Admissions**: Set up during central single-window trials in June-July</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* CAREER VS HIGHER STUDIES */}
          {activeTab === 'career-vs-studies' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Job Recruitments vs Higher Studies</h3>
                <p className="text-xs text-slate-500 font-medium">Understand your choices after earning your polytechnic engineering diploma.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <span className="text-[9px] font-black bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full uppercase">Option A: Direct Careers</span>
                  <h4 className="text-xs font-black text-slate-800">PWD / Irrigation / Metro Operator</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    Highly lucrative. Grade II and Grade III Overseer positions in Kerala Government departments are reserved for diploma holders. Earn immediate pensionable government salaries by age 20-21.
                  </p>
                </div>
                <div className="p-4 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <span className="text-[9px] font-black bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full uppercase">Option B: B.Tech Degree</span>
                  <h4 className="text-xs font-black text-slate-800">B.Tech Engineering Graduation</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    Unlocks executive managerial postings, research designations, or qualifications to write PG entrance tests like GATE to study in IITs or clear PSU leadership tracks.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* DTE PORTALS */}
          {activeTab === 'dte-portals' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Official Directorate of Technical Education Portals</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Use these portals to submit admission forms, track rank lists, view LET trial allotments, or download syllabus regulations.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'DTE Kerala Official Web Portal', link: 'dtekerala.gov.in', desc: 'Syllabus, circulars, state policies, and engineering notifications.' },
                  { name: 'Kerala Polytechnic Single Window Portal', link: 'polyadmission.org', desc: 'Centralized admissions, trial allotments, and option registers.' },
                  { name: 'Kerala Technical University (KTU) Portal', link: 'ktu.edu.in', desc: 'Affiliation standards, curriculum syllabi, and B.Tech board notifications.' }
                ].map((pt, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl bg-slate-50/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-black text-slate-800">{pt.name}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-bold uppercase">{pt.desc}</p>
                    </div>
                    <a href={`https://${pt.link}`} target="_blank" rel="noreferrer" className="text-xs text-orange-600 font-black hover:underline shrink-0">
                      Visit Portal
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI DIPLOMA MENTOR */}
          {activeTab === 'ai-mentor' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">Class 11/12 Polytechnic AI Counselor</h3>
                <p className="text-xs text-slate-500 font-medium">Expert technical guidance on KTU semesters, Kerala LET exam syllabus, or branch selections.</p>
              </div>

              {/* Chat Canvas */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 scrollbar-thin">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed font-semibold whitespace-pre-line shadow-xs ${
                      msg.role === 'user' 
                        ? 'bg-orange-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="p-3.5 rounded-2xl bg-white text-slate-400 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs">
                      <Loader className="w-3.5 h-3.5 animate-spin text-orange-600" />
                      AI Mentor is assessing engineering branches...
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
                  placeholder="Ask about LET exam topics, mechanical workshops, or DTE Kerala circulars..."
                  className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white px-4.5 rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-orange-500/10"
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
