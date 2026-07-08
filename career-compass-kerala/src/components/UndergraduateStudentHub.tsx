import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Award, 
  Compass, 
  Send, 
  Loader, 
  Layers, 
  Info,
  BookOpen,
  Calendar,
  User,
  Check
} from 'lucide-react';
import { StudentProfile } from '../types';

interface UndergradHubProps {
  profile: StudentProfile;
  onNavigateToTab: (tabId: string) => void;
  onNavigateToStage?: (stageId: any) => void;
  activeLanguage?: 'EN' | 'ML';
}

type SubTab = 
  | 'overview' 
  | 'placements' 
  | 'asap-kerala' 
  | 'competitive-exams' 
  | 'resume-checklist' 
  | 'ai-mentor';

export default function UndergraduateStudentHub({ profile, onNavigateToTab, onNavigateToStage, activeLanguage = 'EN' }: UndergradHubProps) {
  const [activeTab, setActiveTab] = useState<SubTab>('overview');

  // Interactive Placement Checklist state
  const [checklist, setChecklist] = useState([
    { id: '1', text: 'Build single-page PDF resume', done: true },
    { id: '2', text: 'Complete LinkedIn profile and headline optimization', done: false },
    { id: '3', text: 'Enroll in ASAP Kerala Placement Readiness Program', done: false },
    { id: '4', text: 'Construct 2 team-projects and host on GitHub', done: false },
    { id: '5', text: 'Practice 50 Aptitude & Numerical Reasoning questions', done: false }
  ]);

  // AI Mentor state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: `👋 Hello! Welcome to your **Undergraduate Placement & Career Mentor**.\n\nWhether you are pursuing a B.Tech, B.Sc, B.Com, or B.A. in Kerala, I can guide you on **ASAP Kerala bootcamps**, preparing for high-profile competitive exams like **GATE, UPSC, or KAS (Kerala Administrative Service)**, or polishing your **resume**. What is your current major?`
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
          message: `[UNDERGRADUATE context: Student is currently in college pursuing their Bachelors (UG) degree in Kerala. They are seeking career placements, competitive exam guides (UPSC, KAS, GATE, CAT), resume help, or skill workshops.] Student says: ${userMsg}`,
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

  const handleToggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const isMalayalam = activeLanguage === 'ML';
  const l = {
    title: isMalayalam ? "കോർപ്പറേറ്റ് & അഡ്മിനിസ്ട്രേറ്റീവ് കരിയറുകൾക്കായി ഒരുങ്ങൂ." : "Scale Into the Corporate & Admin Workforce.",
    desc: isMalayalam ? "വ്യവസായ ലോകത്തിന് അനുയോജ്യമായ കഴിവുകൾ നേടുക. ഉയർന്ന ശമ്പളമുള്ള കോഡിങ് ബൂട്ട്ക്യാമ്പുകൾ, മികച്ച ഡിജിറ്റൽ റെസ്യുമെ നിർമ്മാണം, KAS/UPSC സിവിൽ സർവീസ് പരീക്ഷകൾ എന്നിവയ്ക്കായുള്ള വിവരങ്ങൾ പരിശോധിക്കാം." : "Acquire industry-ready credentials. Work on high-impact coding bootcamps, construct professional digital resumes, or prepare for premier administrative cadres like KAS.",
    confusedBtn: isMalayalam ? "🤔 കരിയർ അതോ പരീക്ഷയോ?" : "🤔 I'm Confused: Career vs Exams",
    analyzeBtn: isMalayalam ? "റെസ്യുമെ ചെക്ക്‌ലിസ്റ്റ്" : "Resume Checklist",
    overview: isMalayalam ? "അവലോകനം" : "Overview",
    placements: isMalayalam ? "പ്ലേസ്‌മെന്റ് തന്ത്രങ്ങൾ" : "Placement Strategies",
    asap: isMalayalam ? "ASAP കേരള ബൂട്ട്ക്യാമ്പുകൾ" : "ASAP Kerala Bootcamps",
    exams: isMalayalam ? "മത്സര പരീക്ഷകൾ" : "Competitive Exams",
    resume: isMalayalam ? "റെസ്യുമെ & തയ്യറെടുപ്പുകൾ" : "Resume & Preparation",
    mentor: isMalayalam ? "AI പ്ലേസ്‌മെന്റ് മെന്റർ" : "AI Placement Mentor"
  };

  return (
    <div id="undergrad-student-hub" className="space-y-6">
      
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-800 to-indigo-950 text-white p-8 border border-indigo-900 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl -z-10" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/20 text-xs font-bold text-purple-200 uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5 text-purple-300" />
            Undergraduate Placement Compass
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            {l.title}
          </h1>
          <p className="text-sm md:text-base text-purple-100/90 leading-relaxed max-w-2xl font-medium">
            {l.desc}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                setActiveTab('ai-mentor');
                handleSendChat("I'm trying to decide between corporate campus placements and studying for competitive exams like UPSC/KAS or GATE. What should I focus on during my final year?");
              }}
              className="bg-white text-slate-950 hover:bg-slate-50 transition-all font-black text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-purple-600 animate-bounce" />
              {l.confusedBtn}
            </button>
            <button 
              onClick={() => setActiveTab('resume-checklist')}
              className="bg-purple-600/50 hover:bg-purple-600/80 transition-all border border-purple-500/30 text-white font-black text-xs px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer"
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
          { id: 'placements', label: l.placements, icon: Briefcase },
          { id: 'asap-kerala', label: l.asap, icon: Award },
          { id: 'competitive-exams', label: l.exams, icon: Calendar },
          { id: 'resume-checklist', label: l.resume, icon: User },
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
                  ? 'bg-purple-600 text-white border-purple-600 shadow-sm shadow-purple-500/10'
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
                <h3 className="text-lg font-black text-slate-800 font-sans">The College Graduation Milestone</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Undergraduate degrees (B.Tech, B.Sc, B.Com, B.A., BBA, BCA) open major global career sectors. Maximizing your placement preparation early ensures you skip tedious entry-level queues.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-purple-600 text-lg font-black">ASAP Skills</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">State Bootcamps</h4>
                  <p className="text-xs text-slate-500 font-medium">Kerala Government's Additional Skill Acquisition Programme (ASAP) provides high-end tech/commercial placements with direct global certifications.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-purple-600 text-lg font-black">LET B.Tech</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Technical Entry</h4>
                  <p className="text-xs text-slate-500 font-medium">For BSc/Diploma holders looking to scale into KTU colleges directly. KTU admissions are highly structured.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-purple-600 text-lg font-black">KAS Officers</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Kerala Admin cadre</h4>
                  <p className="text-xs text-slate-500 font-medium">KAS (Kerala Administrative Service) exams provide direct executive ranks under the state secretariat for UG graduates.</p>
                </div>
              </div>
            </div>
          )}

          {/* PLACEMENT STRATEGIES */}
          {activeTab === 'placements' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Campus & Off-Campus Hiring Strategies</h3>
                <p className="text-xs text-slate-500 font-medium">Master the multi-stage corporate selection pipeline comfortably.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/40 space-y-2">
                  <h4 className="text-xs font-black text-slate-800">1. Aptitude Rounds</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Quantitative, logical, verbal reasoning, and data interpretation. Crucial first filter used by TCS, Infosys, and Cognizant.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/40 space-y-2">
                  <h4 className="text-xs font-black text-slate-800">2. Technical Interviews</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Checks your understanding of core concepts: OOPs, Database schemas (SQL), network logic, or auditing laws depending on your major.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/40 space-y-2">
                  <h4 className="text-xs font-black text-slate-800">3. HR & Culture Rounds</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Checks communication, presentation confidence, teamwork ethics, and relocation flexibilities.</p>
                </div>
              </div>
            </div>
          )}

          {/* ASAP KERALA BOOTCAMPS */}
          {activeTab === 'asap-kerala' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">ASAP Kerala (Additional Skill Acquisition Programme)</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  ASAP Kerala is an initiative by the Higher Education Department of Kerala. It sets up state-of-the-art **Community Skill Parks (CSPs)** providing cutting-edge certified training courses in AI, AWS Cloud, Logistics, and Foreign Languages.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { course: 'AWS Cloud Architecture Professional', provider: 'ASAP + Amazon AWS', duration: '140 Hours', benefits: 'Guaranteed global certification exam prep; direct recruitment partner list.' },
                  { course: 'Certified Financial Analyst (CFA) Base Prep', provider: 'ASAP Kerala', duration: '120 Hours', benefits: 'Covers accounts audits, corporate finance, ledger systems. Direct merit placements.' },
                  { course: 'AI & Data Science Specialist', provider: 'ASAP + Google Cloud', duration: '160 Hours', benefits: 'Learn Python, Pandas, neural networks. Involves live project creations.' }
                ].map((as, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-2xl bg-white flex flex-col justify-between shadow-xs">
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-black bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">{as.provider} • {as.duration}</span>
                      <h4 className="text-xs font-black text-slate-800">{as.course}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">{as.benefits}</p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 mt-2 text-right">
                      <a href="https://asapkerala.gov.in" target="_blank" rel="noreferrer" className="text-xs text-purple-600 font-black hover:underline inline-flex items-center gap-0.5">
                        Enroll Official
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMPETITIVE EXAMS */}
          {activeTab === 'competitive-exams' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Post-UG Competitive Entrance Guides</h3>
                <p className="text-xs text-slate-500 font-medium">Crucial administrative, academic, and technical examinations open to college graduates.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-1.5">
                  <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-purple-600" />
                    KAS Exam (Kerala Admin)
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Conducted by Kerala PSC. Recruitment for elite officer ranks across public secretariats. Features three streams of selection.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-1.5">
                  <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-purple-600" />
                    GATE Examination
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">National-level test for B.Tech/Science graduates. Gateway to premier M.Tech programs in IITs and prestigious PSU officer salaries.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-1.5">
                  <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-purple-600" />
                    UPSC Civil Services
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Gateway to IAS, IPS, IFS ranks. Requires immense dedication, rigorous general studies, and descriptive writing skills.</p>
                </div>
              </div>
            </div>
          )}

          {/* RESUME CHECKLIST */}
          {activeTab === 'resume-checklist' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Professional Preparation Checklist</h3>
                <p className="text-xs text-slate-500 font-medium">Verify your professional portfolio is 100% complete before applying for direct placement drives.</p>
              </div>

              <div className="space-y-2">
                {checklist.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-150 rounded-xl">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleToggleCheck(item.id)}
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                          item.done ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-300 bg-white'
                        }`}
                      >
                        {item.done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </button>
                      <span className={`text-xs font-black ${item.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                        {item.text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI MENTOR CHAT */}
          {activeTab === 'ai-mentor' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">Undergraduate AI Placement Coach</h3>
                <p className="text-xs text-slate-500 font-medium">Ask our advisor about technical mock questions, ASAP Kerala courses, or exam syllabi.</p>
              </div>

              {/* Chat Canvas */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 scrollbar-thin">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed font-semibold whitespace-pre-line shadow-xs ${
                      msg.role === 'user' 
                        ? 'bg-purple-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="p-3.5 rounded-2xl bg-white text-slate-400 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs">
                      <Loader className="w-3.5 h-3.5 animate-spin text-purple-600" />
                      AI Mentor is outlining placement advice...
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
                  placeholder="Ask about resume outlines, UPSC KAS books, or ASAP Kerala fees..."
                  className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4.5 rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-purple-500/10"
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
