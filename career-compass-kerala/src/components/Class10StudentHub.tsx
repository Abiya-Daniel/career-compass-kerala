import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Sparkles, 
  BookOpen, 
  Briefcase, 
  MapPin, 
  Calendar, 
  HelpCircle, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  ChevronRight, 
  Info, 
  School, 
  Flame, 
  User, 
  Layers, 
  Lightbulb, 
  Users, 
  Wrench, 
  Zap, 
  Video, 
  Play, 
  Check, 
  MessageSquare,
  Award,
  Send,
  Loader
} from 'lucide-react';
import { StudentProfile, StreamType } from '../types';

interface Class10HubProps {
  profile: StudentProfile;
  recommendedStream: StreamType | null;
  onNavigateToTab: (tabId: string) => void;
  onNavigateToStage?: (stageId: any) => void;
  activeLanguage?: 'EN' | 'ML';
}

type SubTab = 
  | 'overview' 
  | 'stream-selection' 
  | 'career-explorer' 
  | 'schools' 
  | 'scholarships' 
  | 'skills' 
  | 'parent-guide' 
  | 'ai-mentor';

export default function Class10StudentHub({ profile, recommendedStream, onNavigateToTab, onNavigateToStage, activeLanguage = 'EN' }: Class10HubProps) {
  const [activeTab, setActiveTab] = useState<SubTab>('overview');
  const [streamQuizAnswers, setStreamQuizAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<string | null>(null);
  
  // Custom SSLC specific scholarships database
  const sslcScholarships = [
    { name: 'State Merit Scholarship (SMS)', benefit: 'INR 1,250/year', eligibility: 'Passed SSLC with 90%+ marks; family income under 8 Lakhs.', website: 'dcescholarship.kerala.gov.in' },
    { name: 'C.H. Muhammed Koya Scholarship', benefit: 'INR 5,000/year', eligibility: 'Girls from Muslim/Latin/Christian minority with 50%+ marks in SSLC.', website: 'dcescholarship.kerala.gov.in' },
    { name: 'Post-Matric Scholarship for Minorities', benefit: 'Admission + Tuition fees waiver', eligibility: 'Family income under 2 Lakhs, 50%+ in SSLC.', website: 'scholarships.gov.in' },
    { name: 'Sanskrit Scholarship (SSE)', benefit: 'INR 100/month', eligibility: 'Studying Sanskrit as a language with 80%+ marks.', website: 'dcescholarship.kerala.gov.in' }
  ];

  // SSLC Career Videos
  const careerVideos = [
    { title: 'The Ultimate Guide to Plus One Streams', duration: '12:45', author: 'Directorate of General Education', views: '25K views' },
    { title: 'Polytechnic Diploma vs HSE: Which is better?', duration: '15:20', author: 'Kerala Technical Council', views: '18K views' },
    { title: 'Choosing ITI Trades after 10th - Direct Skills', duration: '9:30', author: 'Kerala Industrial Board', views: '12K views' }
  ];

  // AI Mentor Chat State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    { 
      role: 'model', 
      content: `👋 Hello ${profile.name || 'friend'}! Welcome to your **Class 10 AI Mentor**. Choosing your stream after SSLC is your very first massive career crossroad!\n\nI can help you compare **Science vs Commerce vs Humanities vs Vocational (VHSE)** or explain **Polytechnic & ITI trades**. Ask me any question!` 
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
          message: `[CLASS 10 context: Student is trying to choose their academic stream after 10th (SSLC) in Kerala. They are choosing between Science, Commerce, Humanities, VHSE, Polytechnic, or ITI.] Student says: ${userMsg}`,
          history: chatMessages.slice(-6).map(m => ({ role: m.role, content: m.content })),
          profile
        })
      });
      const data = await response.json();
      setChatMessages(prev => [...prev, { role: 'model', content: data.text || 'Sorry, I couldn\'t fetch a response.' }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { role: 'model', content: 'Connecting error. Please try again later.' }]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleQuizAnswer = (qKey: number, answerVal: string) => {
    setStreamQuizAnswers(prev => ({ ...prev, [qKey]: answerVal }));
  };

  const evaluateQuizResult = () => {
    const counts: Record<string, number> = { Science: 0, Commerce: 0, Humanities: 0, Vocational: 0 };
    Object.values(streamQuizAnswers).forEach(v => {
      const val = v as string;
      if (counts[val] !== undefined) counts[val]++;
    });
    let best = 'Science';
    let max = -1;
    Object.keys(counts).forEach(k => {
      if (counts[k] > max) {
        max = counts[k];
        best = k;
      }
    });
    setQuizResult(best);
  };

  const isMalayalam = activeLanguage === 'ML';
  const l = {
    title: isMalayalam ? "നിങ്ങളുടെ ഭാവി ഇവിടെ ആരംഭിക്കുന്നു" : "Your Future Starts Here.",
    desc: isMalayalam ? "SSLC-ക്ക് ശേഷം മികച്ച ഹയർ സെക്കൻഡറി കോഴ്സ് തിരഞ്ഞെടുക്കൂ. സയൻസ്, കൊമേഴ്സ്, ഹ്യുമാനിറ്റീസ്, വൊക്കേഷണൽ കോഴ്സുകൾ താരതമ്യം ചെയ്യാനും കരിയർ നിർണ്ണയിക്കാനും ഞങ്ങളുടെ സ്മാർട്ട് ടൂളുകൾ സഹായിക്കും." : "Make the leap from SSLC to Higher Secondary with absolute certainty. Explore stream comparisons, vocational trades, or take our interactive stream matcher to unlock your natural talent.",
    confusedBtn: isMalayalam ? "🤔 എനിക്ക് ആശയക്കുഴപ്പമുണ്ട്..." : "🤔 I'm Confused About My Future",
    analyzeBtn: isMalayalam ? "സ്ട്രീമുകൾ പരിശോധിക്കുക" : "Analyze Streams",
    overview: isMalayalam ? "അവലോകനം" : "Overview",
    matcher: isMalayalam ? "സ്ട്രീം മാച്ചർ" : "Stream Matcher",
    explorer: isMalayalam ? "കരിയർ എക്സ്പ്ലോറർ" : "Career Explorer",
    schools: isMalayalam ? "സ്കൂളുകൾ" : "Schools Directory",
    scholarships: isMalayalam ? "സ്കോളർഷിപ്പുകൾ" : "SSLC Scholarships",
    skills: isMalayalam ? "സ്കിൽ വികസനം" : "Skill Discovery",
    parent: isMalayalam ? "രക്ഷിതാക്കൾക്കുള്ള ഗൈഡ്" : "Parent Guidance",
    mentor: isMalayalam ? "AI ഉപദേശകൻ" : "AI Stream Mentor",
  };

  return (
    <div id="class10-student-hub" className="space-y-6">
      
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-800 to-indigo-950 text-white p-8 border border-indigo-900 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-15 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl -z-10" />
        
        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/20 text-xs font-bold text-blue-200 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-blue-300" />
            Class 10 Compass
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            {l.title}
          </h1>
          <p className="text-sm md:text-base text-blue-100/90 leading-relaxed max-w-2xl font-medium">
            {l.desc}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                setActiveTab('ai-mentor');
                handleSendChat("I'm confused about which stream to choose after my Class 10 SSLC. Can you help me analyze my options?");
              }}
              className="bg-white text-indigo-950 hover:bg-slate-50 transition-all font-black text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-indigo-600 animate-bounce" />
              {l.confusedBtn}
            </button>
            <button 
              onClick={() => setActiveTab('stream-selection')}
              className="bg-indigo-600/50 hover:bg-indigo-600/80 transition-all border border-indigo-500/30 text-white font-black text-xs px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer"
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
          { id: 'stream-selection', label: l.matcher, icon: Layers },
          { id: 'career-explorer', label: l.explorer, icon: Briefcase },
          { id: 'schools', label: l.schools, icon: School },
          { id: 'scholarships', label: l.scholarships, icon: Award },
          { id: 'skills', label: l.skills, icon: Lightbulb },
          { id: 'parent-guide', label: l.parent, icon: Users },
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
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/10'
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
                <h3 className="text-lg font-black text-slate-800">What After SSLC in Kerala?</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  The primary pathways open to you immediately after passing your 10th Standard Board Exams. Understanding these options early ensures you do not waste years in a stream that does not align with your true interests.
                </p>
              </div>

              {/* PATHWAYS CARDS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-slate-150 overflow-hidden hover:border-blue-400 hover:shadow-lg transition-all bg-white group flex flex-col">
                  <div className="h-32 relative overflow-hidden bg-slate-50 shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=400&q=80" 
                      alt="HSC"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <span className="absolute bottom-2.5 left-3 px-2 py-0.5 bg-blue-600 rounded-md text-[9px] font-black uppercase tracking-wider text-white">
                      Academic Route
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                    <div className="space-y-1.5">
                      <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">Higher Secondary Course (HSC)</h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                        2-year general academic boards. Standard groups: Science (Biology/Computer Science), Commerce (with Maths or Computer), and Humanities. Standard gateway to universities, B.Tech, MBBS.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-150 overflow-hidden hover:border-emerald-400 hover:shadow-lg transition-all bg-white group flex flex-col">
                  <div className="h-32 relative overflow-hidden bg-slate-50 shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=400&q=80" 
                      alt="VHSE"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <span className="absolute bottom-2.5 left-3 px-2 py-0.5 bg-emerald-600 rounded-md text-[9px] font-black uppercase tracking-wider text-white">
                      Vocational Route
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                    <div className="space-y-1.5">
                      <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-600 transition-colors">Vocational HSE (VHSE)</h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                        Combines general HSE subjects with dedicated practical vocational training (such as Medical Lab, Agriculture, IT, Tourism). Earn immediate trade credentials alongside school boards.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-150 overflow-hidden hover:border-amber-400 hover:shadow-lg transition-all bg-white group flex flex-col">
                  <div className="h-32 relative overflow-hidden bg-slate-50 shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80" 
                      alt="Polytechnic"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <span className="absolute bottom-2.5 left-3 px-2 py-0.5 bg-amber-600 rounded-md text-[9px] font-black uppercase tracking-wider text-white">
                      Technical Route
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                    <div className="space-y-1.5">
                      <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">Technical Polytechnic & ITI</h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                        3-year engineering diplomas or 1-2 year technical skill-trades (ITI). Bypasses general high schools to give you job-ready hands-on skills or lateral entry into B.Tech.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* VIDEO SHOWCASE SECTION */}
              <div className="pt-6 border-t border-slate-150 space-y-4">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5" />
                  Recommended Explainer Videos
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {careerVideos.map((vid, i) => (
                    <div key={i} className="group border border-slate-200 rounded-xl p-4 bg-slate-50/50 hover:bg-slate-50 transition-all cursor-pointer flex gap-3.5 items-center">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                        <Play className="w-4 h-4 fill-blue-600 text-blue-600" />
                      </div>
                      <div className="min-w-0">
                        <h5 className="text-xs font-black text-slate-800 truncate">{vid.title}</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5 font-semibold truncate">{vid.author} • {vid.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STREAM SELECTION (INTERACTIVE APTITUDE MATCHING) */}
          {activeTab === 'stream-selection' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">SSLC Interactive Stream Matcher</h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Struggling to weigh Science against Commerce or Humanities? Select the options that sound most authentic to you to let CareerCompass predict your ideal educational profile.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    q: '1. Which activity makes time fly by the fastest for you?',
                    key: 1,
                    options: [
                      { text: 'Solving tricky math puzzles or experimenting with science lab kits', val: 'Science' },
                      { text: 'Calculating money profits, selling crafts, or reading business news', val: 'Commerce' },
                      { text: 'Reading novels, debating politics, or sketching creative ideas', val: 'Humanities' },
                      { text: 'Repairing household gadgets, writing computer code, or carpentry/mechanics', val: 'Vocational' }
                    ]
                  },
                  {
                    q: '2. In which subject did you secure the most comfortable marks in Class 10?',
                    key: 2,
                    options: [
                      { text: 'Physics, Chemistry, Biology, or Mathematics', val: 'Science' },
                      { text: 'Social Science arithmetic and Economics topics', val: 'Commerce' },
                      { text: 'English, Malayalam, Social Science, or Art', val: 'Humanities' },
                      { text: 'Information Technology (IT) Lab or craft sessions', val: 'Vocational' }
                    ]
                  },
                  {
                    q: '3. What would be your dream job title or workspace?',
                    key: 3,
                    options: [
                      { text: 'Doctor, Aerospace Engineer, Scientist, or Biotech Specialist', val: 'Science' },
                      { text: 'Chartered Accountant (CA), Stockbroker, Business Manager, or Banker', val: 'Commerce' },
                      { text: 'High Court Lawyer, Civil Servant (IAS/IPS), Journalist, or Designer', val: 'Humanities' },
                      { text: 'Network Engineer, Hardware technician, Metro Operator, or Agriculturist', val: 'Vocational' }
                    ]
                  }
                ].map(item => (
                  <div key={item.key} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                    <p className="text-xs font-black text-slate-700">{item.q}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {item.options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuizAnswer(item.key, opt.val)}
                          className={`p-3 text-left text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                            streamQuizAnswers[item.key] === opt.val
                              ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                              : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <button 
                  onClick={() => { setStreamQuizAnswers({}); setQuizResult(null); }}
                  className="text-xs font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  Clear Choices
                </button>
                <button
                  onClick={evaluateQuizResult}
                  disabled={Object.keys(streamQuizAnswers).length < 3}
                  className="bg-blue-600 disabled:opacity-50 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs hover:bg-blue-700 transition-all cursor-pointer shadow-md shadow-blue-500/10 flex items-center gap-1.5"
                >
                  Evaluate Recommended Stream
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {quizResult && (
                <div className="p-5 bg-blue-50 border border-blue-200 rounded-2xl text-slate-800 space-y-2">
                  <h5 className="font-extrabold text-blue-800 text-sm flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-blue-600" />
                    Recommended Fit: {quizResult} Stream
                  </h5>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    Based on your active practical choices, the **{quizResult}** pathway aligns closest with your conceptual learning style and targeted work environments. We recommend that you check high school listings in your home district offering this group.
                  </p>
                  <button 
                    onClick={() => {
                      if (onNavigateToStage) onNavigateToStage(quizResult === 'Vocational' ? 'polytechnic' : 'class11');
                    }}
                    className="text-xs text-blue-700 hover:text-blue-900 font-extrabold flex items-center gap-1 pt-1.5 cursor-pointer"
                  >
                    Explore {quizResult === 'Vocational' ? 'Polytechnic Courses' : 'Class 11 Foundations'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* CAREER EXPLORER */}
          {activeTab === 'career-explorer' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">Stream-to-Career Direct Mapping</h3>
                <p className="text-xs text-slate-500 font-medium">See which high-demand career pathways unlock based on the Class 11 stream you choose.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { stream: '🔬 Science HSE', careers: ['AI Research Scientist', 'Aeronautical Engineer', 'Cardiac Surgeon', 'Agricultural Specialist'], desc: 'Unlocks JEE, NEET, KEAM, CUET, IISER pathways.' },
                  { stream: '💼 Commerce HSE', careers: ['Chartered Accountant (CA)', 'Financial Analyst', 'Corporate Lawyer', 'Logistics Manager'], desc: 'Unlocks ICAI, B.Com, BBA, Law CLAT, CMA pathways.' },
                  { stream: '🎨 Humanities HSE', careers: ['Public Administrator (IAS/KAS)', 'UX/UI Designer', 'Clinical Psychologist', 'Foreign Policy Analyst'], desc: 'Unlocks Civil Services, TISS, Design IIT-UCEED, Law.' },
                  { stream: '🛠 VHSE / Polytechnic', careers: ['KSEB Electrical Sub-Engineer', 'Railway Workshop Specialist', 'Automotive Technician', 'Hotel Assistant'], desc: 'Provides immediate vocational jobs or lateral B.Tech entry.' }
                ].map((sc, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-2xl bg-slate-50/40 space-y-2">
                    <h4 className="font-extrabold text-sm text-slate-800">{sc.stream}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{sc.desc}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {sc.careers.map((car, idx) => (
                        <span key={idx} className="bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-black">{car}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SCHOOLS DIRECTORY */}
          {activeTab === 'schools' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Government & Aided Schools (Kerala Single-Window Admission)</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Admissions to Class 11 (Plus One) in Kerala are managed centrally through the **HSCAP Single Window Allotment System**. Check out representative elite institutions or follow official portals.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'S.M.V. Model Government Higher Secondary School, Trivandrum', code: '01001', district: 'Trivandrum', groups: 'Science, Commerce, Humanities' },
                  { name: 'Government Model Boys Higher Secondary School, Ernakulam', code: '07002', district: 'Ernakulam', groups: 'Science, Commerce' },
                  { name: 'Government Ganapat Higher Secondary School, Kozhikode', code: '10015', district: 'Kozhikode', groups: 'Science, Commerce, Humanities, VHSE' }
                ].map((sch, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-black text-slate-800">{sch.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-bold uppercase">School Code: {sch.code} • District: {sch.district}</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {sch.groups.split(', ').map((g, idx) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 text-[9px] font-black px-2 py-0.5 rounded-full">{g}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-amber-50 border border-amber-250 rounded-2xl text-amber-800 text-xs font-bold leading-relaxed">
                📢 Plus One admissions usually start in June-July immediately following the SSLC result declaration. Keep your school certificates ready!
              </div>
            </div>
          )}

          {/* SCHOLARSHIPS FOR CLASS 10 */}
          {activeTab === 'scholarships' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Financial Aid & Scholarships after SSLC</h3>
                <p className="text-xs text-slate-500 font-medium">These scholarships are specifically available to students transitioning from 10th to 11th Standard in Kerala.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sslcScholarships.map((sch, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-2xl bg-white space-y-2 flex flex-col justify-between shadow-xs">
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-black bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full uppercase tracking-wider">{sch.benefit}</span>
                      <h4 className="text-xs font-black text-slate-800">{sch.name}</h4>
                      <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">{sch.eligibility}</p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 mt-2 flex justify-between items-center">
                      <span className="text-[9px] text-slate-400 font-bold">{sch.website}</span>
                      <a href={`https://${sch.website}`} target="_blank" rel="noreferrer" className="text-[10px] text-blue-600 font-black hover:underline flex items-center gap-0.5">
                        Apply Portal
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Foundation Skill Discovery</h3>
                <p className="text-xs text-slate-500 font-medium">Enhance your basic skills during your vacation days before starting high school.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 border border-slate-200 rounded-xl space-y-1.5 bg-slate-50/50">
                  <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-blue-500" />
                    Digital Literacy
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Learn essential spreadsheet data entry, file structures, and basic typing speeds. Extremely helpful for all fields.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl space-y-1.5 bg-slate-50/50">
                  <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    Spoken English & Communication
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Work on pronunciation, presentation, and confidence. Essential for group work and future interviews.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl space-y-1.5 bg-slate-50/50">
                  <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                    <Wrench className="w-4 h-4 text-emerald-500" />
                    Logic & coding foundation
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Familiarize with Scratch or basic block coding to understand core sequential algorithms early.</p>
                </div>
              </div>
            </div>
          )}

          {/* PARENT GUIDE TAB */}
          {activeTab === 'parent-guide' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">മക്കളെ വളർത്താം ശരിയായ ദിശയിൽ (Parent Advice Desk)</h3>
                <p className="text-xs text-slate-500 font-medium">Essential advice for parents to support their children during this primary transition stage.</p>
              </div>

              <div className="space-y-3">
                {[
                  { q: 'മക്കൾക്ക് സയൻസ് ഗ്രൂപ്പ് മാത്രമാണോ ഉയർന്ന ശമ്പളം നേടിക്കൊടുക്കുന്നത്?', a: 'അല്ല! കോമേഴ്‌സ് മേഖലയിലെ CA, CMA അല്ലെങ്കിൽ ഹ്യുമാനിറ്റീസ് പഠിച്ചതിന് ശേഷമുള്ള നിയമപഠനം (Law), ഡിസൈനിങ് എന്നിവ സയൻസിന് തുല്യമായതോ അതിനേക്കാൾ ഉയർന്നതോ ആയ അന്താരാഷ്ട്ര ശമ്പള പാക്കേജുകൾ വാഗ്ദാനം ചെയ്യുന്നു. കുട്ടിയുടെ അഭിരുചിക്ക് അനുയോജ്യമായ ഗ്രൂപ്പ് തിരഞ്ഞെടുക്കാൻ അവരെ അനുവദിക്കുക.' },
                  { q: 'കുട്ടി വളരെ കൺഫ്യൂഷനിലാണ്. എങ്ങനെയാണ് ഒരു നല്ല തീരുമാനം എടുക്കുക?', a: 'കുട്ടിയെ ഒട്ടും നിർബന്ധിക്കരുത്. അവർക്ക് ഏറ്റവും ഇഷ്ടമുള്ളതും ചെയ്യാൻ എളുപ്പമുള്ളതുമായ കാര്യങ്ങൾ എന്തൊക്കെയാണെന്ന് ചോദിച്ചറിയുക. കരിയർ കോമ്പസ് ഉപയോഗിച്ച് കുട്ടിയുമായി ചേർന്ന് വിവിധ കോഴ്സുകളും സ്കോളർഷിപ്പുകളും ഒന്നിച്ച് വായിച്ചു മനസ്സിലാക്കുക.' }
                ].map((faq, i) => (
                  <div key={i} className="p-4 border border-slate-150 rounded-2xl bg-slate-50/50 space-y-1.5">
                    <h4 className="text-xs font-black text-indigo-950">{faq.q}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold whitespace-pre-line">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI STREAM MENTOR CHAT */}
          {activeTab === 'ai-mentor' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Class 10 AI Stream Mentor</h3>
                <p className="text-xs text-slate-500 font-medium">Bilingual assistant dedicated strictly to answering post-SSLC choices and queries.</p>
              </div>

              {/* Chat Canvas */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 scrollbar-thin">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed font-semibold whitespace-pre-line shadow-xs ${
                      msg.role === 'user' 
                        ? 'bg-blue-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="p-3.5 rounded-2xl bg-white text-slate-400 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs">
                      <Loader className="w-3.5 h-3.5 animate-spin text-blue-600" />
                      AI Mentor is outlining details...
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Suggestions */}
              <div className="flex flex-wrap gap-2">
                {[
                  'What are the subjects in PCMB vs PCMC?',
                  'What jobs can I get after a Polytechnic Diploma?',
                  'How to apply for Plus One Single Window?',
                  'Is Commerce easy for a student weak in Maths?'
                ].map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendChat(sug)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full text-[10px] font-black border border-slate-200 cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>

              {/* Input row */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  placeholder="Ask about streams, VHSE, or Kerala schools..."
                  className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4.5 rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-blue-500/10"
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
