import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Award, 
  Compass, 
  Send, 
  Loader, 
  Info,
  BookOpen,
  Calendar,
  Layers as LayersIcon
} from 'lucide-react';
import { StudentProfile } from '../types';

interface PostgradHubProps {
  profile: StudentProfile;
  onNavigateToTab: (tabId: string) => void;
  onNavigateToStage?: (stageId: any) => void;
  activeLanguage?: 'EN' | 'ML';
}

type SubTab = 
  | 'overview' 
  | 'net-jrf' 
  | 'csir-path' 
  | 'hsst-coaching' 
  | 'academia-admissions' 
  | 'ai-mentor';

export default function PostgraduateStudentHub({ profile, onNavigateToTab, onNavigateToStage, activeLanguage = 'EN' }: PostgradHubProps) {
  const [activeTab, setActiveTab] = useState<SubTab>('overview');

  // AI Mentor state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: `👋 Hello! Welcome to your **Postgraduate Research & Academia Mentor**.\n\nPursuing an M.Sc, M.Tech, M.Com, or M.A. is the gateway to deep research or university lectureships. I can guide you on **UGC & CSIR NET JRF fellowships (stipends ~INR 37,000/month)**, **Kerala State Eligibility Test (SET) for HSST**, or **doctoral admissions**. What is your field of research?`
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
          message: `[POSTGRADUATE context: Student has completed or is in college pursuing their Masters (PG) degree in Kerala. They are seeking academic fellowships, UGC/CSIR NET, PhD admissions, HSST / SET lecturer exams.] Student says: ${userMsg}`,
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
    title: isMalayalam ? "അറിവ് വർദ്ധിപ്പിക്കൂ. പുതിയ കണ്ടെത്തലുകൾക്ക് നേതൃത്വം നൽകൂ." : "Deepen Knowledge. Lead Innovation.",
    desc: isMalayalam ? "ഗവേഷണ മേഖലയിലേക്കും അക്കാദമിക തലത്തിലേക്കും കടക്കുക. JRF സ്കോളർഷിപ്പുകൾ നേടാനും കേരളത്തിലെ ഉന്നത കോളേജുകളിൽ ലക്ചറർഷിപ്പ് നേടാനുമുള്ള വിവരങ്ങൾ പരിശോധിക്കാം." : "Step into research and academia. Learn the pathways to qualify for JRF stipends, earn prestigious lectureships in Kerala, or target premier research laboratories.",
    confusedBtn: isMalayalam ? "🤔 അക്കാദമിക പാതകൾ?" : "🤔 I'm Confused: Academic Paths",
    analyzeBtn: isMalayalam ? "NET & JRF ഗൈഡ്" : "NET & JRF Guide",
    overview: isMalayalam ? "അവലോകനം" : "Overview",
    net: isMalayalam ? "UGC NET & JRF" : "UGC NET & JRF",
    csir: isMalayalam ? "CSIR സയൻസ് ഫെലോഷിപ്പ്" : "CSIR Science Fellowship",
    hsst: isMalayalam ? "HSST & SET പരീക്ഷകൾ" : "HSST & SET Lectureships",
    phd: isMalayalam ? "പി.എച്ച്.ഡി അഡ്മിഷനുകൾ" : "PhD Admissions",
    mentor: isMalayalam ? "AI റിസർച്ച് അഡ്വൈസർ" : "AI Research Advisor"
  };

  return (
    <div id="postgrad-student-hub" className="space-y-6">
      
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-700 via-pink-800 to-indigo-950 text-white p-8 border border-rose-900 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/20 rounded-full blur-3xl -z-10" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/20 text-xs font-bold text-rose-200 uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5 text-rose-300" />
            Postgraduate & Research Compass
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            {l.title}
          </h1>
          <p className="text-sm md:text-base text-rose-100/90 leading-relaxed max-w-2xl font-medium">
            {l.desc}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                setActiveTab('ai-mentor');
                handleSendChat("I want to know the difference between the UGC NET and CSIR NET JRF exams, and how to prepare for assistant professor lectureships in Kerala. Can you guide me?");
              }}
              className="bg-white text-slate-950 hover:bg-slate-50 transition-all font-black text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-rose-600 animate-bounce" />
              {l.confusedBtn}
            </button>
            <button 
              onClick={() => setActiveTab('net-jrf')}
              className="bg-rose-600/50 hover:bg-rose-600/80 transition-all border border-rose-500/30 text-white font-black text-xs px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer"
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
          { id: 'net-jrf', label: l.net, icon: Award },
          { id: 'csir-path', label: l.csir, icon: LayersIcon },
          { id: 'hsst-coaching', label: l.hsst, icon: Info },
          { id: 'academia-admissions', label: l.phd, icon: Calendar },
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
                  ? 'bg-rose-600 text-white border-rose-600 shadow-sm shadow-rose-500/10'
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
                <h3 className="text-lg font-black text-slate-800 font-sans">The Research & Academic Landscape</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Postgraduate studies enable students to deep-dive into specialized fields (humanities, mathematics, commerce, engineering). Completing a Master's degree opens avenues to conduct doctoral research, command national lab grants, or educate future scholars.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-rose-600 text-lg font-black">INR 37,000/m</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">JRF Fellowship Grants</h4>
                  <p className="text-xs text-slate-500 font-medium">Junior Research Fellowships provide massive monthly stipends allowing you to focus entirely on write-ups without financial limits.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-rose-600 text-lg font-black">SET Exam</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">State lectureships</h4>
                  <p className="text-xs text-slate-500 font-medium">Qualifying in the Kerala State Eligibility Test (SET) combined with B.Ed validates your candidacy for government high school lectureships.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-rose-600 text-lg font-black">Ph.D. Tracks</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Doctoral Admissions</h4>
                  <p className="text-xs text-slate-500 font-medium">Gain entry into premier central or state research centers by defending conceptual synopses during faculty interviews.</p>
                </div>
              </div>
            </div>
          )}

          {/* UGC NET & JRF */}
          {activeTab === 'net-jrf' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">UGC National Eligibility Test (NET) & JRF</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  The UGC NET is conducted bi-annually by NTA (National Testing Agency). It validates eligibility for assistant professorships and Junior Research Fellowships (JRF) across Indian colleges.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 border border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Exam Structure</h4>
                  <ul className="text-xs text-slate-600 space-y-2 font-bold">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>**Paper I** (General Teaching & Research Aptitude - 100 marks)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>**Paper II** (Subject specific - 200 marks based on your PG core)</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 border border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Key Fellowship Benefits</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    • **JRF Stipend**: INR 37,000/month for first 2 years (as JRF).\n• **SRF Promotion**: Scales up to INR 42,000/month for remaining 3 years (as Senior Fellow) based on panel reviews.\n• House Rent Allowance (HRA) and contingency funds are also covered.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* CSIR SCIENCE PATH */}
          {activeTab === 'csir-path' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Joint CSIR-UGC NET for Science Candidates</h3>
                <p className="text-xs text-slate-500 font-medium">Dedicated to Life Sciences, Chemical Sciences, Mathematical Sciences, Physical Sciences, and Earth Sciences.</p>
              </div>

              <div className="space-y-3">
                {[
                  { title: '🔬 Life Sciences', subjects: 'Biochemistry, Molecular Biology, Genetics, Botany, Zoology, Immunology.' },
                  { title: '⚗ Chemical Sciences', subjects: 'Organic Chemistry, Physical Chemistry, Polymer Sciences, Inorganic synthesis.' },
                  { title: '📐 Mathematical Sciences', subjects: 'Real Analysis, Linear Algebra, Topology, Complex variables, Fluid dynamics.' }
                ].map((cs, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h4 className="text-xs font-black text-slate-800">{cs.title}</h4>
                    <p className="text-xs text-slate-500 font-semibold">{cs.subjects}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HSST & SET COACHING */}
          {activeTab === 'hsst-coaching' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Higher Secondary School Teacher (HSST) eligibility</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  To teach Class 11 and 12 (Plus One and Plus Two) classes inside Kerala Government schools, candidates must satisfy the following three-tier qualification standards managed by the LBS Centre.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/40 space-y-2">
                  <h4 className="text-xs font-black text-slate-800">1. Master's Degree (PG)</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Must have earned your postgraduation in your core subject with at least 50% aggregate marks.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/40 space-y-2">
                  <h4 className="text-xs font-black text-slate-800">2. B.Ed Degree</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">A professional Bachelor of Education (B.Ed) degree in related disciplines. Validates teaching pedagogy.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/40 space-y-2">
                  <h4 className="text-xs font-black text-slate-800">3. Qualifying SET</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Passed the Kerala State Eligibility Test (SET) conducted centrally by the LBS Centre on behalf of general education.</p>
                </div>
              </div>
            </div>
          )}

          {/* ACADEMIA & PhD ADMISSIONS */}
          {activeTab === 'academia-admissions' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Doctoral Ph.D. Admissions & Defenses</h3>
                <p className="text-xs text-slate-500 font-medium font-semibold">How to translate your postgrad thesis into research admissions.</p>
              </div>

              <div className="space-y-3 text-xs text-slate-600 leading-relaxed font-medium">
                <p>• **Formulate a Research Proposal**: Select a specific research domain, write down your hypothesis, list methodologies, and outline reference articles.</p>
                <p>• **Contact Research Advisors (Guides)**: Look for professors in university departments whose publications align with your research domain and draft a professional introductory email.</p>
                <p>• **Defend in Interviews**: Present your research plan to university doctoral committees to defend your scope, relevance, and contribution.</p>
              </div>
            </div>
          )}

          {/* AI MENTOR CHAT */}
          {activeTab === 'ai-mentor' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">Postgraduate AI Research Counselor</h3>
                <p className="text-xs text-slate-500 font-medium">Ask our advisor about UGC NET topics, JRF stipends, SET coaching timelines, or writing research theses.</p>
              </div>

              {/* Chat Canvas */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 scrollbar-thin">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed font-semibold whitespace-pre-line shadow-xs ${
                      msg.role === 'user' 
                        ? 'bg-rose-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="p-3.5 rounded-2xl bg-white text-slate-400 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs">
                      <Loader className="w-3.5 h-3.5 animate-spin text-rose-600" />
                      AI Mentor is mapping academic tracks...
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
                  placeholder="Ask about UGC NET Paper 1 books, CSIR JRF syllabus, or SET eligibility..."
                  className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white px-4.5 rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-rose-500/10"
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
