import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, 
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
  Calendar
} from 'lucide-react';
import { StudentProfile } from '../types';

interface ITIHubProps {
  profile: StudentProfile;
  onNavigateToTab: (tabId: string) => void;
  onNavigateToStage?: (stageId: any) => void;
  activeLanguage?: 'EN' | 'ML';
}

type SubTab = 
  | 'overview' 
  | 'trades' 
  | 'lateral-entry' 
  | 'apprenticeships' 
  | 'jobs' 
  | 'ai-mentor';

export default function ITIStudentHub({ profile, onNavigateToTab, onNavigateToStage, activeLanguage = 'EN' }: ITIHubProps) {
  const [activeTab, setActiveTab] = useState<SubTab>('overview');

  // ITI Trades data
  const trades = [
    { title: '⚡ Electrician Trade', duration: '2 Years', jobs: 'KSEB Sub Engineer, Electrical Supervisor, PWD Installer', desc: 'Highly valued across Kerala power grids, construction sectors, and overseas electrical contracting.' },
    { title: '⚙ Fitter / Machinist', duration: '2 Years', jobs: 'KMRL Metro Technician, Railway Workshop Tech, Plant Maintenance Operator', desc: 'Core machine fabrication, metalwork precision and machinery maintenance in public and private heavy plants.' },
    { title: '🖥 COPA (Computer Operator)', duration: '1 Year', jobs: 'System Administrator, Data Entry Specialist, Office IT Assistant', desc: 'Focuses on database operations, office automation software, troubleshooting, and network installations.' },
    { title: '🚜 Plumber & Civil Trades', duration: '1 Year', jobs: 'Water Authority Contractor, Civil Draftsman', desc: 'Practical sanitation systems engineering, pipeline networks, and building plans.' }
  ];

  // AI Mentor state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: `👋 Hello! Welcome to your **ITI Trades & Careers Mentor**.\n\nWhether you are studying an **engineering trade (Electrician/Fitter)** or a **non-engineering trade (COPA)**, I can guide you on **Apprenticeship Schemes**, state jobs like **KSEB / Railway**, or how to use **Lateral Entry** to jump directly into the 2nd year of a Polytechnic Diploma! Ask me anything.`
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
          message: `[ITI context: Student is studying or considering ITI trades in Kerala. They are choosing between trades, trying to find apprenticeships (NAPS), or looking to use Lateral Entry to enter the 2nd year of a Polytechnic Diploma.] Student says: ${userMsg}`,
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
    title: isMalayalam ? "ഒരു തൊഴിൽ പഠിക്കൂ. കരിയറിൽ മുന്നേറൂ." : "Master a Craft. Elevate Your Career.",
    desc: isMalayalam ? "ഇൻഡസ്ട്രിയൽ ട്രെയിനിങ് ഇൻസ്റ്റിറ്റ്യൂട്ടുകൾ (ITI) അതിവേഗം ജോലി നേടാനുള്ള മികച്ച പാതയാണ്. പ്രായോഗിക കഴിവുകൾ മെച്ചപ്പെടുത്തി മികച്ച തൊഴിലുകൾ സ്വന്തമാക്കൂ." : "Industrial Training Institutes (ITI) provide the most rapid pathway to secure, specialized jobs. Turn your technical competency into direct lateral qualifications or lucrative national apprenticeships.",
    confusedBtn: isMalayalam ? "🤔 എന്റെ മികച്ച കരിയർ ഏതാണ്?" : "🤔 What's My Best Career Move?",
    analyzeBtn: isMalayalam ? "പോളിടെക്നിക് ലാറ്ററൽ എൻട്രി" : "Polytechnic Lateral Entry",
    overview: isMalayalam ? "അവലോകനം" : "Overview",
    trades: isMalayalam ? "ഉയർന്ന ഡിമാൻഡുള്ള ട്രേഡുകൾ" : "High-Demand Trades",
    lateral: isMalayalam ? "പോളിടെക്നിക് ലാറ്ററൽ എൻട്രി" : "Polytechnic Lateral Entry",
    naps: isMalayalam ? "അപ്രന്റീസ്ഷിപ്പുകൾ (NAPS)" : "NAPS Apprenticeships",
    jobs: isMalayalam ? "സർക്കാർ ജോലികൾ" : "KSEB & State Jobs",
    mentor: isMalayalam ? "AI ട്രേഡ്സ് മെന്റർ" : "AI Trades Mentor"
  };

  return (
    <div id="iti-student-hub" className="space-y-6">
      
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-700 via-amber-800 to-amber-950 text-white p-8 border border-amber-900 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl -z-10" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/20 text-xs font-bold text-amber-200 uppercase tracking-widest">
            <Wrench className="w-3.5 h-3.5 text-amber-300" />
            ITI Trades Compass
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            {l.title}
          </h1>
          <p className="text-sm md:text-base text-amber-100/90 leading-relaxed max-w-2xl font-medium">
            {l.desc}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                setActiveTab('ai-mentor');
                handleSendChat("I want to know how ITI students can get KSEB or public sector jobs and also how lateral entry to polytechnic works. Can you guide me?");
              }}
              className="bg-white text-slate-950 hover:bg-slate-50 transition-all font-black text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-amber-600 animate-spin-slow" />
              {l.confusedBtn}
            </button>
            <button 
              onClick={() => setActiveTab('lateral-entry')}
              className="bg-amber-600/50 hover:bg-amber-600/80 transition-all border border-amber-500/30 text-white font-black text-xs px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer"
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
          { id: 'trades', label: l.trades, icon: Wrench },
          { id: 'lateral-entry', label: l.lateral, icon: Layers },
          { id: 'apprenticeships', label: l.naps, icon: Calendar },
          { id: 'jobs', label: l.jobs, icon: Briefcase },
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
                  ? 'bg-amber-600 text-white border-amber-600 shadow-sm shadow-amber-500/10'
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
                <h3 className="text-lg font-black text-slate-800">The Power of Technical Competency</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  ITI courses are highly focused on actual lab handiwork, electrical installations, engineering drafts, and automation. Instead of purely reading theory, ITI graduates possess solid skills that the industrial workforce desperately requires.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-amber-600 text-lg font-black">Direct Jobs</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Early Employment</h4>
                  <p className="text-xs text-slate-500 font-medium">Join public departments like KSEB, KMRL Metro, Water Authority, or KSRTC as assistant operators at age 18-19.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-amber-600 text-lg font-black">Poly LET</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Lateral Diploma Entry</h4>
                  <p className="text-xs text-slate-500 font-medium">Skip general board classes and enter directly into the second year (3rd semester) of any technical Polytechnic Engineering Diploma.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-amber-600 text-lg font-black">NAPS Paid</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Apprenticeship Stipends</h4>
                  <p className="text-xs text-slate-500 font-medium">Undergo training in top industrial plants under national schemes with guaranteed monthly stipends.</p>
                </div>
              </div>
            </div>
          )}

          {/* HIGH-DEMAND TRADES */}
          {activeTab === 'trades' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">NCTVT Approved High-Demand Trades</h3>
                <p className="text-xs text-slate-500 font-medium">Explore standard trades with the highest recruitments inside Kerala and Gulf countries.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trades.map((tr, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-2xl bg-slate-50/30 space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-extrabold text-sm text-slate-800">{tr.title}</h4>
                      <span className="text-[10px] font-bold bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-full shrink-0">{tr.duration}</span>
                    </div>
                    <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-black uppercase tracking-wider inline-block">Jobs: {tr.jobs}</span>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">{tr.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* POLYTECHNIC LATERAL ENTRY */}
          {activeTab === 'lateral-entry' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Direct 2nd-Year Entry into Polytechnic</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  If you successfully complete a 2-year NCVT-approved ITI course, you qualify for **Lateral Entry** directly into the 2nd year of related Polytechnic Engineering Diploma programs managed by the Directorate of Technical Education (DTE) Kerala.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 border border-slate-200 rounded-2xl space-y-3">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Eligibility Criteria</h4>
                  <ul className="text-xs text-slate-600 space-y-2 font-bold">
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Must have passed SSLC + 2-year ITI Trade</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Minimum 60% average marks in trade exams</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Lateral branch must align with the ITI trade</li>
                  </ul>
                </div>

                <div className="p-5 border border-slate-200 rounded-2xl space-y-3">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Alignment Mapping</h4>
                  <div className="space-y-1.5 text-xs text-slate-500 font-bold">
                    <p>• **Electrician Trade** ➔ Diploma in Electrical & Electronics</p>
                    <p>• **Fitter / Machinist** ➔ Diploma in Mechanical Engineering</p>
                    <p>• **COPA Trade** ➔ Diploma in Computer Engineering</p>
                  </div>
                  <button
                    onClick={() => {
                      if (onNavigateToStage) onNavigateToStage('polytechnic');
                    }}
                    className="text-xs text-amber-700 hover:text-amber-900 font-extrabold flex items-center gap-1 mt-2 cursor-pointer"
                  >
                    Go to Polytechnic Hub
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* APPRENTICESHIPS */}
          {activeTab === 'apprenticeships' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">National Apprenticeship Promotion Scheme (NAPS)</h3>
                <p className="text-xs text-slate-500 font-medium">Gain valuable hands-on plant training in premier central and state firms with guaranteed stipends of INR 7,000 - 10,000/month.</p>
              </div>

              <div className="space-y-3">
                {[
                  { title: 'Kerala KMRL Metro Maintenance Apprenticeships', stipend: 'INR 9,500/month', desc: 'Work inside the metro coach yards learning traction motor and rail-switch wiring.' },
                  { title: 'Fact Kerala Industrial Trainee Programme', stipend: 'INR 8,500/month', desc: 'Heavy machinery, turbine mechanics and boiler instrumentation apprentice trades.' },
                  { title: 'Railway Workshop Apprentice (RE)', stipend: 'INR 8,050/month', desc: 'Overhaul coaches, engine blocks and heavy railway metal forgings.' }
                ].map((ap, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-black text-slate-800">{ap.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-semibold mt-0.5">{ap.desc}</p>
                    </div>
                    <span className="text-[10px] font-black bg-amber-50 text-amber-800 border border-amber-100 px-3 py-1 rounded-full shrink-0 h-max">{ap.stipend}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* KSEB & STATE JOBS */}
          {activeTab === 'jobs' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Securing State Jobs via Kerala PSC</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Public Sector Undertakings (PSUs) inside Kerala regularly release notifications specifically targeting NCTVT/NCVT certificate holders. You must register early with **Kerala PSC One Time Registration**.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                  <h4 className="text-xs font-black text-slate-800">⚡ KSEB Lineman & Sub-Engineer</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Requires Electrician Trade NCVT certificate. Involves public grid maintenance, substation layouts, and power supply networks.</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                  <h4 className="text-xs font-black text-slate-800">💧 Water Authority Operator</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Requires Plumber or Machinist NCVT trades. Manages automated water treatment pumps, valves, and flow pipelines.</p>
                </div>
              </div>
            </div>
          )}

          {/* AI TRADES MENTOR */}
          {activeTab === 'ai-mentor' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">Class 11/12 ITI Career Mentor</h3>
                <p className="text-xs text-slate-500 font-medium font-semibold">Get expert guidance on NCVT standards, apprenticeship opportunities, or trade selection.</p>
              </div>

              {/* Chat Canvas */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 scrollbar-thin">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed font-semibold whitespace-pre-line shadow-xs ${
                      msg.role === 'user' 
                        ? 'bg-amber-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="p-3.5 rounded-2xl bg-white text-slate-400 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs">
                      <Loader className="w-3.5 h-3.5 animate-spin text-amber-600" />
                      AI Mentor is assessing trade paths...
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
                  placeholder="Ask about Electrician trades, KSEB exams, or Poly lateral entry..."
                  className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white px-4.5 rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-amber-500/10"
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
