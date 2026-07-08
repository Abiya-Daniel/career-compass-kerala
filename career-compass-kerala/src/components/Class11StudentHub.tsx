import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  BookOpen, 
  Calendar, 
  HelpCircle, 
  CheckCircle, 
  ArrowRight, 
  Plus, 
  X, 
  Award, 
  Code, 
  MessageSquare, 
  TrendingUp, 
  Send, 
  Loader,
  Play,
  Video,
  Info,
  ChevronRight,
  Layers,
  Sparkles
} from 'lucide-react';
import { StudentProfile } from '../types';

interface Class11HubProps {
  profile: StudentProfile;
  onNavigateToTab: (tabId: string) => void;
  onNavigateToStage?: (stageId: any) => void;
  activeLanguage?: 'EN' | 'ML';
}

type SubTab = 
  | 'overview' 
  | 'subjects' 
  | 'skills' 
  | 'competitions' 
  | 'certificates' 
  | 'career-planning' 
  | 'ai-mentor';

export default function Class11StudentHub({ profile, onNavigateToTab, onNavigateToStage, activeLanguage = 'EN' }: Class11HubProps) {
  const [activeTab, setActiveTab] = useState<SubTab>('overview');
  
  // Goals and Planner state
  const [goals, setGoals] = useState([
    { id: '1', text: 'Master Class 11 Physics mechanics & kinematics', completed: false, category: 'Physics' },
    { id: '2', text: 'Understand Organic Chemistry isomerism concepts', completed: false, category: 'Chemistry' },
    { id: '3', text: 'Build a basic static responsive web portfolio', completed: true, category: 'Skills' }
  ]);
  const [newGoalText, setNewGoalText] = useState('');
  const [newGoalCat, setNewGoalCat] = useState('Physics');

  // Interactive Coding Roadmap state
  const [selectedLanguage, setSelectedLanguage] = useState<'python' | 'webdev'>('python');

  // AI Mentor state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: `👋 Welcome to your **Class 11 Academic & Skill Mentor**! Class 11 is the quiet foundation-building year. Concepts you master this year form 60%+ of the KEAM, JEE, and NEET syllabus.\n\nI can help you build **study routines**, guide you on **coding roadmaps (Python/HTML)**, or show you **Olympiads** you can participate in. What would you like to build today?`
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
          message: `[CLASS 11 context: Student is in Class 11 (Plus One) in Kerala. They are focusing on subject concept improvements, JEE/NEET/KEAM baseline concepts, Olympiads, coding, and basic soft skills.] Student says: ${userMsg}`,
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

  const handleAddGoal = () => {
    if (!newGoalText.trim()) return;
    setGoals(prev => [
      ...prev,
      { id: Date.now().toString(), text: newGoalText, completed: false, category: newGoalCat }
    ]);
    setNewGoalText('');
  };

  const handleToggleGoal = (id: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const isMalayalam = activeLanguage === 'ML';
  const l = {
    title: isMalayalam ? "വളരെ വൈകുന്നതിന് മുമ്പ് കരിയർ സ്കില്ലുകൾ വളർത്തിയെടുക്കൂ" : "Build Your Skills Before It's Too Late.",
    desc: isMalayalam ? "പഠനത്തോടൊപ്പം കമ്പ്യൂട്ടർ കോഡിങ്, പ്രൊഫഷണൽ ക്രിയേറ്റീവ് കരിയർ കോഴ്സുകൾ, ഒളിമ്പ്യാഡ് സർട്ടിഫിക്കറ്റുകൾ എന്നിവ നിങ്ങളുടെ കരിയറിന് മികച്ച തുടക്കം നൽകുന്നു." : "Academics are vital, but combining high school with early technical skills, Olympiad certifications, and a concrete study timeline sets you leaps ahead of the rest.",
    confusedBtn: isMalayalam ? "🤔 ഞാൻ ശരിയായ പാതയിലാണോ?" : "🤔 Am I on the Right Path?",
    analyzeBtn: isMalayalam ? "സ്റ്റഡി പ്ലാനർ" : "Study Planner",
    overview: isMalayalam ? "അവലോകനം" : "Overview",
    subjects: isMalayalam ? "സ്റ്റഡി പ്ലാനർ & സിലബസ്സ്" : "Subject Resources & Planner",
    skills: isMalayalam ? "കോഡിങ് & സോഫ്റ്റ് സ്കില്ലുകൾ" : "Coding & Soft Skills",
    competitions: isMalayalam ? "ഒളിമ്പ്യാഡുകൾ" : "Olympiads & Competitions",
    certificates: isMalayalam ? "സർട്ടിഫിക്കറ്റുകൾ" : "Required Credentials",
    planning: isMalayalam ? "കരിയർ പ്ലാനിങ്" : "Career Planning Baseline",
    mentor: isMalayalam ? "AI സ്റ്റഡി അസിസ്റ്റന്റ്" : "AI Study Mentor"
  };

  return (
    <div id="class11-student-hub" className="space-y-6">
      
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-800 to-indigo-950 text-white p-8 border border-emerald-900 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl -z-10" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/20 text-xs font-bold text-emerald-200 uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5 text-emerald-300" />
            Class 11 Compass
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            {l.title}
          </h1>
          <p className="text-sm md:text-base text-emerald-100/90 leading-relaxed max-w-2xl font-medium">
            {l.desc}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                setActiveTab('ai-mentor');
                handleSendChat("I'm feeling a bit lost in Class 11. The syllabus jump is huge. Can you suggest a balanced study routine and some skills to learn?");
              }}
              className="bg-white text-emerald-950 hover:bg-slate-50 transition-all font-black text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-emerald-600 animate-bounce" />
              {l.confusedBtn}
            </button>
            <button 
              onClick={() => setActiveTab('subjects')}
              className="bg-emerald-600/50 hover:bg-emerald-600/80 transition-all border border-emerald-500/30 text-white font-black text-xs px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer"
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
          { id: 'subjects', label: l.subjects, icon: Calendar },
          { id: 'skills', label: l.skills, icon: Code },
          { id: 'competitions', label: l.competitions, icon: Award },
          { id: 'certificates', label: l.certificates, icon: CheckCircle },
          { id: 'career-planning', label: l.planning, icon: TrendingUp },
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
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-500/10'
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
                <h3 className="text-lg font-black text-slate-800">Mastering Class 11: The Secret Foundation Year</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Many students experience a "Plus One Slump" because the syllabus is twice as heavy as 10th standard. However, 11th standard concepts are crucial—they form the core baseline of competitive entrance exams (KEAM, JEE, NEET, CUET) and university courses.
                </p>
              </div>

              {/* STATS / CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-emerald-600 text-lg font-black">60%</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Entrance Exam Weightage</h4>
                  <p className="text-xs text-slate-500 font-medium">Major portions of KEAM Physics, Mathematics mechanics, and Organic Chemistry are built entirely upon Class 11 theories.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-emerald-600 text-lg font-black">2+ Badges</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Skill Certifications Recommended</h4>
                  <p className="text-xs text-slate-500 font-medium">Earn foundational credentials in Programming (Python) or Business Basics on ASAP Kerala or Coursera before Class 12 exams begin.</p>
                </div>
                <div className="p-5 border border-slate-200 rounded-2xl space-y-2 bg-slate-50/50">
                  <div className="text-emerald-600 text-lg font-black">Daily 3 hrs</div>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Recommended Study Loop</h4>
                  <p className="text-xs text-slate-500 font-medium">A light, consistent study habit of 3 hours daily completely avoids the need for panic-cramming in March.</p>
                </div>
              </div>
            </div>
          )}

          {/* SUBJECT RESOURCES & PLANNER */}
          {activeTab === 'subjects' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Study Goal Form & List */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider">Class 11 Goal Tracker</h4>
                    <p className="text-xs text-slate-400 font-medium">List specific concepts you want to master this semester.</p>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newGoalText}
                      onChange={(e) => setNewGoalText(e.target.value)}
                      placeholder="e.g. Solve 50 limits and derivatives problems"
                      className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
                    />
                    <select
                      value={newGoalCat}
                      onChange={(e) => setNewGoalCat(e.target.value)}
                      className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-2"
                    >
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Maths">Maths</option>
                      <option value="Skills">Skills</option>
                    </select>
                    <button
                      onClick={handleAddGoal}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 rounded-xl font-bold text-xs"
                    >
                      Add
                    </button>
                  </div>

                  <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                    {goals.map(g => (
                      <div key={g.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={g.completed}
                            onChange={() => handleToggleGoal(g.id)}
                            className="w-4 h-4 text-emerald-600 rounded border-slate-300 cursor-pointer"
                          />
                          <span className={`text-xs font-bold ${g.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                            [{g.category}] {g.text}
                          </span>
                        </div>
                        <button onClick={() => handleDeleteGoal(g.id)} className="text-slate-400 hover:text-rose-500">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Free Curated Textbooks & Material Guides */}
                <div className="space-y-4">
                  <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider">Free SCERT & NCERT Digital Textbooks</h4>
                  <p className="text-xs text-slate-500 font-medium">Download official Kerala DHSE SCERT text pdfs or reference notes directly.</p>
                  
                  <div className="space-y-3">
                    {[
                      { name: 'Higher Secondary Plus One Physics (Part I & II)', portal: 'Samagra Kerala State Portal' },
                      { name: 'Plus One Chemistry NCERT/SCERT Edition', portal: 'Samagra Kerala State Portal' },
                      { name: 'Plus One Mathematics Board Curriculum', portal: 'DHSE Kerala Official' }
                    ].map((tx, i) => (
                      <div key={i} className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center justify-between">
                        <div>
                          <h5 className="text-xs font-black text-slate-800">{tx.name}</h5>
                          <p className="text-[10px] text-slate-400 font-bold">{tx.portal}</p>
                        </div>
                        <a href="https://samagra.kite.kerala.gov.in" target="_blank" rel="noreferrer" className="text-xs text-emerald-600 font-black hover:underline shrink-0">
                          Samagra
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* CODING & SOFT SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">Self-Paced Coding Roadmap</h3>
                <p className="text-xs text-slate-500 font-medium">Pick a foundation language to study during vacations or weekend batches.</p>
              </div>

              {/* Selector */}
              <div className="flex gap-2 border-b border-slate-100 pb-2">
                <button
                  onClick={() => setSelectedLanguage('python')}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    selectedLanguage === 'python' ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🐍 Python Logic
                </button>
                <button
                  onClick={() => setSelectedLanguage('webdev')}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    selectedLanguage === 'webdev' ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🌐 Modern HTML & CSS
                </button>
              </div>

              {/* Language details */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                {selectedLanguage === 'python' ? (
                  <>
                    <h4 className="text-xs font-black text-slate-800">Why Python?</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                      Python is the world's most popular language for data science, artificial intelligence, and web backend scripting. It features simple, human-like grammar which makes it an ideal first programming language for Class 11.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
                        <span className="text-[10px] font-black uppercase text-emerald-600">Week 1-2</span>
                        <h5 className="text-xs font-black text-slate-800 mt-1">Variables & Operators</h5>
                      </div>
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
                        <span className="text-[10px] font-black uppercase text-emerald-600">Week 3-4</span>
                        <h5 className="text-xs font-black text-slate-800 mt-1">Loops & Lists</h5>
                      </div>
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
                        <span className="text-[10px] font-black uppercase text-emerald-600">Week 5-6</span>
                        <h5 className="text-xs font-black text-slate-800 mt-1">Functions & Objects</h5>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <h4 className="text-xs font-black text-slate-800">Why Web Development?</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                      Learning HTML, CSS, and basic JavaScript empowers you to build beautiful interactive web applications. You can publish your portfolio online to stand out massively in college application portals.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
                        <span className="text-[10px] font-black uppercase text-emerald-600">Week 1-2</span>
                        <h5 className="text-xs font-black text-slate-800 mt-1">HTML Skeleton tags</h5>
                      </div>
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
                        <span className="text-[10px] font-black uppercase text-emerald-600">Week 3-4</span>
                        <h5 className="text-xs font-black text-slate-800 mt-1">Tailwind CSS basics</h5>
                      </div>
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
                        <span className="text-[10px] font-black uppercase text-emerald-600">Week 5-6</span>
                        <h5 className="text-xs font-black text-slate-800 mt-1">Vanilla JavaScript Logic</h5>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* OLYMPIADS & COMPETITIONS */}
          {activeTab === 'competitions' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">State & National Talent Olympiads</h3>
                <p className="text-xs text-slate-500 font-medium">Participating in Olympiads during Class 11 is highly recommended. It looks spectacular on college admissions files.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'K-DISC Young Innovators Programme (YIP)', benefit: 'State funding & incubation for tech projects', eligibility: 'Open to all school and college students in Kerala.', website: 'yip.kerala.gov.in' },
                  { name: 'National Standard Examination in Physics/Chemistry/Math (NSEP)', benefit: 'Direct gateway to international Olympiad teams', eligibility: 'Under 19; Class 11-12. Administered by IAPT.', website: 'iapt.org.in' },
                  { name: 'Homi Bhabha National Bal Vaigyanik Exam', benefit: 'Scholarship grant + citation', eligibility: 'Class 9 and 11 students with scientific interest.', website: 'msta.in' }
                ].map((comp, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-2xl bg-white space-y-2 flex flex-col justify-between">
                    <div className="space-y-1">
                      <span className="text-[9px] font-black bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full uppercase">{comp.benefit}</span>
                      <h4 className="text-xs font-black text-slate-800">{comp.name}</h4>
                      <p className="text-[10px] text-slate-500 font-bold">{comp.eligibility}</p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 mt-2 flex justify-between items-center">
                      <span className="text-[9px] text-slate-400 font-bold">{comp.website}</span>
                      <a href={`https://${comp.website}`} target="_blank" rel="noreferrer" className="text-[10px] text-emerald-600 font-black hover:underline flex items-center gap-0.5">
                        More Details
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REQUIRED CREDENTIALS */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Essential Certificates to Request</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Many students lose out on reserve seats or fee waivers during the Single-Window allotment in Class 12 simply because they missed securing essential files. Get these certificates ready in Class 11!
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { title: 'Community / Caste Certificate', desc: 'Required to claim reservation seats (OBC, SC, ST) on Central (CUET) or State (KEAM) systems. Valid for 1-3 years.' },
                  { title: 'Non-Creamy Layer (NCL) Certificate', desc: 'Mandatory for OBC candidates seeking fee waiver and quotas. Family annual income must be under 8 Lakhs.' },
                  { title: 'Income Certificate', desc: 'Crucial for general merit students to qualify for EWS (Economically Weaker Section) quotas and state-specific scholarships.' }
                ].map((cert, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 flex gap-3">
                    <div className="w-5 h-5 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold text-xs shrink-0">{i+1}</div>
                    <div>
                      <h4 className="text-xs font-black text-slate-800">{cert.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-medium mt-0.5">{cert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CAREER PLANNING BASELINE */}
          {activeTab === 'career-planning' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">Early Entrance Planning</h3>
                <p className="text-xs text-slate-500 font-medium">You should start tracking these central and state exams now so you aren't surprised in Class 12.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'KEAM (Kerala Engineering Architecture Medical)', focus: 'B.Tech Engineering, Architecture, Pharmacy and Medical allied lines inside Kerala.', timing: 'Conducted in June (Register in March-April)' },
                  { name: 'JEE Main & Advanced', focus: 'B.Tech admissions into elite Central NITs, IIITs and premium IITs.', timing: 'Conducted in January & April' },
                  { name: 'NEET UG', focus: 'All India & state MBBS, BDS, Nursing admissions.', timing: 'Conducted in May' },
                  { name: 'CUET UG (Central Universities Entrance)', focus: 'B.Sc, B.A, B.Com, Integrated Master admissions in central universities.', timing: 'Conducted in May-June' }
                ].map((ex, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-2xl bg-slate-50/30">
                    <h4 className="text-xs font-black text-slate-800">{ex.name}</h4>
                    <p className="text-[10px] text-emerald-700 font-bold uppercase mt-0.5">Timing: {ex.timing}</p>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed font-semibold">{ex.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI MENTOR CHAT */}
          {activeTab === 'ai-mentor' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800 font-sans">Class 11 AI Study Planner</h3>
                <p className="text-xs text-slate-500 font-medium">Ask our coach about subject planning, Pomodoro intervals, or study tips.</p>
              </div>

              {/* Chat Canvas */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 scrollbar-thin">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed font-semibold whitespace-pre-line shadow-xs ${
                      msg.role === 'user' 
                        ? 'bg-emerald-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="p-3.5 rounded-2xl bg-white text-slate-400 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs">
                      <Loader className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                      AI Mentor is mapping concepts...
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
                  placeholder="Ask about Physics formulas, Python code, or KEAM syllabi..."
                  className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-4.5 rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-emerald-500/10"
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
