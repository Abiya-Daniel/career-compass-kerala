import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Compass, 
  BrainCircuit, 
  School, 
  MapPin, 
  GraduationCap, 
  Calendar, 
  Award, 
  BookOpen, 
  Search, 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  Layers, 
  Users, 
  Globe, 
  Heart, 
  FileText,
  Volume2,
  Mic,
  Star,
  Zap,
  TrendingUp,
  Map,
  ChevronRight,
  ChevronLeft,
  Briefcase,
  Play,
  Share2,
  Info,
  Target
} from 'lucide-react';

interface HomeDashboardSectionProps {
  profile: any;
  userProfile: any;
  recommendedStream: string | null;
  activeLanguage: 'EN' | 'ML';
  onLanguageToggle: () => void;
  onNavigateToTab: (tabId: string) => void;
}

export default function HomeDashboardSection({
  profile,
  userProfile,
  recommendedStream,
  activeLanguage,
  onLanguageToggle,
  onNavigateToTab
}: HomeDashboardSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [greeting, setGreeting] = useState('Good Morning');
  
  // Interactive ChatGPT Section State
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // College cards with high quality images and metrics
  const spotlightColleges = [
    {
      name: 'College of Engineering Trivandrum (CET)',
      type: 'Government College',
      district: 'Thiruvananthapuram',
      naac: 'A++',
      placements: '98%',
      avgSalary: '₹7.5 LPA',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80',
      logo: '🎓',
      desc: 'Established in 1939, CET is Kerala’s premier technical institute with exceptional industry ties.'
    },
    {
      name: 'Government Model Engineering College (MEC)',
      type: 'Government Aided',
      district: 'Ernakulam (Kochi)',
      naac: 'A',
      placements: '95%',
      avgSalary: '₹8.2 LPA',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80',
      logo: '🔬',
      desc: 'MEC Kochi is celebrated nationally for its peerless software engineering and electronics placement records.'
    },
    {
      name: 'Govt. Arts & Science College',
      type: 'Government College',
      district: 'Kozhikode',
      naac: 'A+',
      placements: '88%',
      avgSalary: '₹5.2 LPA',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
      logo: '🏛️',
      desc: 'A historic institute offering extensive courses in Humanities, Commerce, and Fundamental Sciences.'
    }
  ];

  // Map Navigation and Route Demonstration State
  const [selectedMapCollege, setSelectedMapCollege] = useState(0);
  const [isRouteAnimating, setIsRouteAnimating] = useState(false);

  // Dynamic Journey Progress Checklist Calculation
  const [journeySteps, setJourneySteps] = useState([
    { id: 'profile', key: 'profile_done', label: 'Complete Profile Details', desc: 'Add class, district, and interests', checked: false, tab: 'profile' },
    { id: 'quiz', key: 'quiz_done', label: 'Take Aptitude Assessment', desc: 'Identify your baseline academic stream', checked: false, tab: 'quiz' },
    { id: 'discovery', key: 'discovery_done', label: 'Run AI Career Discovery', desc: 'Get personalized Gemini predictions', checked: false, tab: 'wizard' },
    { id: 'chat', key: 'chat_done', label: 'Consult Compass AI', desc: 'Have a chat with your bilingual mentor', checked: false, tab: 'chat' },
    { id: 'explorer', key: 'explorer_done', label: 'Explore Careers & Courses', desc: 'Browse pathways, salaries & syllabus', checked: false, tab: 'explore' },
    { id: 'colleges', key: 'colleges_done', label: 'Find Nearby Colleges', desc: 'Map local institutions and hostels', checked: false, tab: 'explore' },
    { id: 'scholarships', key: 'scholarships_done', label: 'Check Scholarships', desc: 'Run the AI eligibility schemes checker', checked: false, tab: 'resources' },
    { id: 'report', key: 'report_done', label: 'Download Career Report', desc: 'Generate custom counseling summary PDF', checked: false, tab: 'resources' },
  ]);

  useEffect(() => {
    // Dynamic greeting based on current local time
    const hr = new Date().getHours();
    if (hr < 12) setGreeting('Good Morning');
    else if (hr < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');

    // Dynamically check completed actions
    const hasProfile = !!(profile?.name && profile?.district && profile?.currentClass);
    const hasQuiz = !!recommendedStream;
    const hasDiscovery = localStorage.getItem('career_compass_wizard_result') !== null;
    const hasChat = localStorage.getItem('career_compass_chat_active') !== null;
    const hasExplorer = localStorage.getItem('career_compass_explorer_viewed') !== null;
    const hasColleges = localStorage.getItem('career_compass_colleges_searched') !== null;
    const hasScholarships = localStorage.getItem('career_compass_scholarships_checked') !== null;
    const hasReport = localStorage.getItem('career_compass_report_downloaded') !== null;

    setJourneySteps(prev => prev.map(step => {
      let isDone = false;
      if (step.id === 'profile') isDone = hasProfile;
      else if (step.id === 'quiz') isDone = hasQuiz;
      else if (step.id === 'discovery') isDone = hasDiscovery;
      else if (step.id === 'chat') isDone = hasChat;
      else if (step.id === 'explorer') isDone = hasExplorer;
      else if (step.id === 'colleges') isDone = hasColleges;
      else if (step.id === 'scholarships') isDone = hasScholarships;
      else if (step.id === 'report') isDone = hasReport;

      return { ...step, checked: isDone };
    }));
  }, [profile, recommendedStream]);

  const completedCount = journeySteps.filter(s => s.checked).length;
  const progressPercent = Math.round((completedCount / journeySteps.length) * 100);

  // Success Stories
  const successStories = [
    {
      name: 'Anjali R. Nair',
      district: 'Kozhikode',
      college: 'College of Engineering Trivandrum (CET)',
      career: 'Full-Stack Developer @ Infopark',
      salary: '₹12.4 LPA',
      quote: 'CareerCompass helped me realize that my logical reasoning scores and creative interests were a perfect fit for Computer Science. The KEAM guidance notes were a lifesaver!',
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      tag: 'Science Pathway'
    },
    {
      name: 'Rahul Krishnan',
      district: 'Thrissur',
      college: 'Govt. Arts & Science College, Kozhikode',
      career: 'Financial Analyst @ Federal Bank',
      salary: '₹8.5 LPA',
      quote: 'I was completely lost in Class 12, doubting if I should take Science or Commerce. The Compass AI wizard matched me to Economics. Today, I am happy, doing what I love, with a minority scholarship!',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      tag: 'Commerce Pathway'
    },
    {
      name: 'Fathima Nishad',
      district: 'Ernakulam',
      college: 'Government Polytechnic College, Kalamassery',
      career: 'Automation Lead @ KMRL Metro',
      salary: '₹6.8 LPA',
      quote: 'Through the Vocational and ITI filter, I found the perfect diploma and secured a fast-track job. My parents were so relieved about the low fee structure mapped here.',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      tag: 'Vocational Pathway'
    }
  ];

  // Quick translation dictionary
  const dict = {
    EN: {
      welcome: "Welcome to CareerCompass",
      tagline: "Discover Yourself. Choose Wisely. Build Your Future.",
      subtitle: "Kerala's leading AI-powered educational portal guiding students from school to active high-paying careers in government and tech ecosystems.",
      exploreBtn: "Start Exploring Now",
      watchDemo: "Watch App Demo",
      activeDistrict: "District",
      grade: "Grade",
      journeyTitle: "My Journey Timeline Tracker",
      journeySubtitle: "Complete interactive milestones to unlock your high-fidelity career path",
      whyTitle: "Why Choose CareerCompass Kerala?",
      whySubtitle: "Bridging structural gaps in professional career counseling across all 14 districts",
      probTitle: "The Problem We Solve",
      probDesc: "Over 85% of Kerala state board students lack direct, structured counseling, leading to random college admissions, heavy education debts, and career mismatches.",
      solTitle: "The Compass Solution",
      solDesc: "A server-side AI mentor paired with exhaustive local university databases, verified government fees, and automated scholarship checks.",
      statsTitle: "Success Statistics",
      successTitle: "Student Success Stories",
      contactMentor: "Ask Compass AI Counselor",
      searchPlaceholder: "Search courses, government colleges, careers or scholarships...",
      notSure: "Not sure where to start?",
      notSureBtn: "Try AI Wizard Discovery"
    },
    ML: {
      welcome: "കരിയർ കോമ്പസ്സിലേക്ക് സ്വാഗതം",
      tagline: "സ്വയം കണ്ടെത്തുക. വിവേകത്തോടെ തിരഞ്ഞെടുക്കുക. ഭാവി കെട്ടിപ്പടുക്കുക.",
      subtitle: "സ്കൂൾ തലത്തിൽ നിന്നും മികച്ച ശമ്പളമുള്ള സർക്കാർ/സാങ്കേതിക കരിയറുകളിലേക്ക് കേരളത്തിലെ വിദ്യാർത്ഥികളെ നയിക്കുന്ന മുൻനിര AI കരിയർ ഗൈഡൻസ് പ്ലാറ്റ്ഫോം.",
      exploreBtn: "തുടങ്ങാം",
      watchDemo: "ഡെമോ കാണുക",
      activeDistrict: "ജില്ല",
      grade: "ക്ലാസ്",
      journeyTitle: "എന്റെ കരിയർ യാത്ര ട്രാക്കർ",
      journeySubtitle: "നിങ്ങളുടെ മികച്ച കരിയർ പാത കണ്ടെത്താൻ താഴെയുള്ള ഘട്ടങ്ങൾ പൂർത്തിയാക്കുക",
      whyTitle: "എന്തുകൊണ്ട് കരിയർകോമ്പസ്സ്?",
      whySubtitle: "കേരളത്തിലെ 14 ജില്ലകളിലുമുള്ള വിദ്യാർത്ഥികൾക്ക് കൃത്യമായ കരിയർ കൗൺസിലിംഗ് നൽകുന്നു",
      probTitle: "ഞങ്ങൾ പരിഹരിക്കുന്ന പ്രശ്നം",
      probDesc: "കേരളത്തിലെ 85%-ലധികം വിദ്യാർത്ഥികൾക്കും ശരിയായ കരിയർ ഗൈഡൻസ് ലഭിക്കുന്നില്ല. ഇത് തെറ്റായ കോഴ്സ് തിരഞ്ഞെടുപ്പുകൾക്കും സാമ്പത്തിക നഷ്ടങ്ങൾക്കും കാരണമാകുന്നു.",
      solTitle: "കോമ്പസ്സ് പരിഹാരം",
      solDesc: "വിദഗ്ദ്ധ കൗൺസിലർമാരുടെ അറിവും വിപുലമായ പ്രാദേശിക സർവ്വകലാശാലാ വിവരങ്ങളും ഒത്തുചേരുന്ന Gemini AI അസിസ്റ്റന്റ്.",
      statsTitle: "യഥാർത്ഥ കണക്കുകൾ",
      successTitle: "വിജയഗാഥകൾ",
      contactMentor: "Compass AI-യോട് ചോദിക്കാം",
      searchPlaceholder: "കോഴ്സുകൾ, ഗവൺമെന്റ് കോളേജുകൾ, സ്കോളർഷിപ്പുകൾ തിരയുക...",
      notSure: "എവിടെ തുടങ്ങണമെന്ന് അറിയില്ലേ?",
      notSureBtn: "AI കരിയർ വിസാർഡ് ട്രൈ ചെയ്യൂ"
    }
  };

  const text = dict[activeLanguage];

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    localStorage.setItem('career_compass_global_query', searchQuery);
    onNavigateToTab('colleges');
  };

  const triggerMockAiResponse = (prompt: string) => {
    setAiInput(prompt);
    setIsAiTyping(true);
    setAiResponse(null);

    setTimeout(() => {
      setIsAiTyping(false);
      if (prompt.toLowerCase().includes('class 10')) {
        setAiResponse("For Class 10 students in Kerala, selecting the correct HSE group is key. You can choose Science (Biology/Computer), Commerce (Maths/IP), or Humanities (Psychology/Economics). I highly suggest running our AI Discovery Wizard to match your specific school scores!");
      } else if (prompt.toLowerCase().includes('scholarship')) {
        setAiResponse("Kerala offers multiple scholarships: Central Sector Scholarships (based on Class 12 marks), CH Muhammad Koya Scholarship (for minority girls), and State Merit Scholarships. Head to our Guidance Hub to check your direct Eligibility!");
      } else if (prompt.toLowerCase().includes('college')) {
        setAiResponse("Top Colleges like CET, MEC, and Kozhikode Arts Govt colleges are fully listed on our Colleges tab. They offer lowest government controlled fee structures (~₹8,000/yr for merit seats) with premium placements!");
      } else {
        setAiResponse("That is a great direction! I recommend utilizing the 'Class 10 to PG' Education Journey Hub in our sidebar. It tracks your milestones, provides salary statistics, and lists standard entrance exam checklists (KEAM, CUET, NEET).");
      }
    }, 1500);
  };

  const handleMicToggle = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      triggerMockAiResponse("Show me top engineering colleges near Kochi");
    }, 2000);
  };

  const runRouteAnimation = () => {
    setIsRouteAnimating(true);
    setTimeout(() => {
      setIsRouteAnimating(false);
    }, 2500);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. PREMIUM HEADER BAR WITH GREETING & LANGUAGE SWITCHER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans">
            {greeting}, {profile.name || userProfile?.email?.split('@')[0] || 'Learner'} 👋
          </h2>
          <p className="text-xs text-slate-450 font-bold mt-1 uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Active Session • Kerala State Guidance Portal
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={onLanguageToggle}
            className="flex items-center gap-2 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-black px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <Globe className="w-4 h-4 text-indigo-500" />
            <span>{activeLanguage === 'EN' ? 'മലയാളം (Malayalam)' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* REDESIGN 1: ACCOUNT HERO SECTION (Parent / Teacher / Student Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Profile Card (col-span-3.5) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/85 rounded-[28px] p-6 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-xl pointer-events-none" />
          
          <div className="space-y-5">
            {/* Avatar & Info */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-indigo-100 dark:border-indigo-950 overflow-hidden shadow-md shrink-0 flex items-center justify-center bg-slate-100 text-3xl select-none">
                  🧑‍🎓
                </div>
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-black text-slate-900 dark:text-white truncate leading-tight">
                  {profile.name || userProfile?.email?.split('@')[0] || 'Learner'}
                </h3>
                <span className="inline-block mt-1 px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/55 text-indigo-700 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider rounded-md">
                  {userProfile?.role === 'parent' ? 'Parent Mentor' : userProfile?.role === 'teacher' ? 'School Teacher' : 'Student Learner'}
                </span>
              </div>
            </div>

            {/* Profile Fields Table */}
            <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800/60">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-400">District:</span>
                <span className="text-slate-800 dark:text-slate-200 font-extrabold">{profile.district || 'Kollam Hub'}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-400">Level:</span>
                <span className="text-slate-800 dark:text-slate-200 font-extrabold">{profile.currentClass || 'Class 12'}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-400">Language:</span>
                <span className="text-slate-800 dark:text-slate-200 font-extrabold">
                  {activeLanguage === 'EN' ? 'English (EN)' : 'മലയാളം (ML)'}
                </span>
              </div>
            </div>

            {/* Completion Percentage */}
            <div className="space-y-1.5 pt-3">
              <div className="flex justify-between text-[11px] font-bold">
                <span className="text-slate-450 dark:text-slate-400">Profile Completion</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{progressPercent || 85}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-1000" 
                  style={{ width: `${progressPercent || 85}%` }}
                />
              </div>
            </div>
          </div>

          {/* Badges Column */}
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60 space-y-2.5">
            <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Unlocked Badges</span>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-400 text-[10px] font-extrabold px-2.5 py-1 rounded-xl border border-amber-100 dark:border-amber-900/40">
                <span>🏆</span> Career Explorer
              </span>
              <span className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-[10px] font-extrabold px-2.5 py-1 rounded-xl border border-blue-100 dark:border-blue-900/40">
                <span>🎓</span> Scholarship Finder
              </span>
              <span className="inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-400 text-[10px] font-extrabold px-2.5 py-1 rounded-xl border border-indigo-100 dark:border-indigo-900/40">
                <span>🤖</span> AI Learner
              </span>
            </div>
          </div>
        </div>

        {/* Center: Welcome Text (col-span-5) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/85 rounded-[28px] p-6 md:p-8 shadow-sm flex flex-col justify-between h-full relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <span className="bg-teal-500/10 text-teal-700 dark:text-teal-400 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-teal-500/15 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 animate-spin-slow" />
              Empowering Kerala State Students
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white leading-tight font-sans">
              Welcome Back!<br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent">Your Education Journey Starts Here</span>
            </h1>
            
            <blockquote className="border-l-4 border-indigo-500 pl-4 text-slate-550 dark:text-slate-400 text-xs md:text-[13px] leading-relaxed italic font-medium py-1">
              "Get personalized career guidance, discover government colleges, explore scholarships, compare courses, and let Compass AI guide every step of your future."
            </blockquote>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60">
            <button
              onClick={() => onNavigateToTab('journey')}
              className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-[11px] font-black uppercase tracking-wider text-center transition-all cursor-pointer shadow-sm active:scale-95 hover:shadow-indigo-500/10"
            >
              🔵 Continue Journey
            </button>
            <button
              onClick={() => onNavigateToTab('chat')}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-2xl text-[11px] font-black uppercase tracking-wider text-center transition-all cursor-pointer active:scale-95"
            >
              ⚪ Ask Compass AI
            </button>
            <button
              onClick={() => onNavigateToTab('kerala')}
              className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-[11px] font-black uppercase tracking-wider text-center transition-all cursor-pointer shadow-sm active:scale-95 hover:shadow-emerald-500/10"
            >
              🟢 Explore Kerala
            </button>
          </div>
        </div>

        {/* Right: Visual Hero Image (col-span-3.5) */}
        <div className="lg:col-span-3 rounded-[28px] overflow-hidden relative border border-slate-200/80 dark:border-slate-800/85 shadow-sm min-h-[300px] bg-slate-900 group">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80" 
            alt="Kerala Parent & Student Education Discussion" 
            className="absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-slate-900/10" />

          {/* Floating Cards (Drifting elegant statistics) */}
          <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none">
            <div className="flex justify-between items-start">
              <div className="bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-white/40 text-left max-w-[130px] transform hover:scale-105 transition-transform">
                <span className="text-xs font-black text-slate-900 block leading-none">🎓 154</span>
                <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-0.5 block leading-none">Govt Colleges</span>
              </div>
              <div className="bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-white/40 text-left max-w-[130px] transform hover:scale-105 transition-transform">
                <span className="text-xs font-black text-slate-900 block leading-none">🏫 14</span>
                <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-0.5 block leading-none">Districts</span>
              </div>
            </div>

            <div className="flex justify-between items-end gap-2">
              <div className="bg-slate-950/85 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-slate-800 text-left max-w-[130px] transform hover:scale-105 transition-transform">
                <span className="text-xs font-black text-emerald-400 block leading-none">🎯 98%</span>
                <span className="text-[8px] text-slate-300 font-bold uppercase tracking-wider mt-0.5 block leading-none">AI Career Match</span>
              </div>
              <div className="bg-indigo-950/90 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-indigo-900/50 text-left max-w-[135px] transform hover:scale-105 transition-transform">
                <span className="text-xs font-black text-indigo-400 block leading-none">💰 ₹42L+</span>
                <span className="text-[8px] text-slate-300 font-bold uppercase tracking-wider mt-0.5 block leading-none">Scholarships</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* QUICK OVERVIEW STATS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Quick Stats", val: "12 Visited Hubs", sub: "District Kollam active", icon: "📊", bg: "from-blue-500/5 to-indigo-500/5", border: "border-blue-100 dark:border-blue-900/40" },
          { label: "Progress", val: `${completedCount} / 8 Steps`, sub: `${progressPercent}% Completion`, icon: "📈", bg: "from-emerald-500/5 to-teal-500/5", border: "border-emerald-100 dark:border-emerald-900/40" },
          { label: "Saved Items", val: "4 Colleges Saved", sub: "1 Scholarship active", icon: "❤️", bg: "from-rose-500/5 to-pink-500/5", border: "border-rose-100 dark:border-rose-900/40" },
          { label: "AI Score", val: "98% Match Rate", sub: "B.Tech CS CET recommendation", icon: "🧠", bg: "from-purple-500/5 to-violet-500/5", border: "border-purple-100 dark:border-purple-900/40" },
          { label: "Notifications", val: "3 Active Alerts", sub: "CHM Koya application open", icon: "🔔", bg: "from-amber-500/5 to-yellow-500/5", border: "border-amber-100 dark:border-amber-900/40" }
        ].map((stat, idx) => (
          <div key={idx} className={`p-4 bg-gradient-to-br ${stat.bg} ${stat.border} rounded-2xl border text-left shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col justify-between`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[9.5px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{stat.label}</span>
              <span className="text-sm shrink-0">{stat.icon}</span>
            </div>
            <div>
              <span className="text-sm font-black text-slate-800 dark:text-white block leading-tight">{stat.val}</span>
              <span className="text-[10px] text-slate-450 dark:text-slate-400 font-bold block mt-0.5">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM QUICK OVERVIEW CARDS */}
      <div className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <Compass className="w-4 h-4 text-indigo-500" />
          Bottom Quick Overview
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Recommended Colleges",
              desc: "Discover top government institutions matched to you",
              icon: GraduationCap,
              tab: "explore",
              color: "from-blue-500 to-indigo-600",
              textCol: "text-blue-600",
              visual: (
                <svg className="w-16 h-16 text-indigo-200/50 dark:text-indigo-900/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                </svg>
              )
            },
            {
              title: "Nearby Institutions",
              desc: "Map engineering, arts, and polytechnics near your hub",
              icon: Map,
              tab: "kerala",
              color: "from-emerald-500 to-teal-600",
              textCol: "text-emerald-600",
              visual: (
                <svg className="w-16 h-16 text-emerald-200/50 dark:text-emerald-900/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                  <path d="M9 3v15M15 6v15" />
                </svg>
              )
            },
            {
              title: "Scholarships",
              desc: "Check and apply for state grants and minority aids",
              icon: Award,
              tab: "resources",
              color: "from-amber-500 to-orange-600",
              textCol: "text-amber-600",
              visual: (
                <svg className="w-16 h-16 text-amber-200/50 dark:text-amber-900/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="12" cy="8" r="7" />
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                </svg>
              )
            },
            {
              title: "Admission Deadlines",
              desc: "Stay updated with single window allotments and calendars",
              icon: Calendar,
              tab: "resources",
              color: "from-rose-500 to-pink-600",
              textCol: "text-rose-600",
              visual: (
                <svg className="w-16 h-16 text-rose-200/50 dark:text-rose-900/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              )
            }
          ].map((card, idx) => {
            const IconComp = card.icon;
            return (
              <button
                key={idx}
                onClick={() => onNavigateToTab(card.tab)}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/85 p-5 rounded-[24px] text-left shadow-xs hover:shadow-md hover:border-indigo-500/40 transition-all duration-300 group flex flex-col justify-between h-full relative overflow-hidden active:scale-98"
              >
                <div className="absolute right-[-10px] bottom-[-10px] pointer-events-none group-hover:scale-110 transition-transform duration-500">
                  {card.visual}
                </div>
                
                <div className="space-y-3 relative z-10">
                  <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-xs`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-800 dark:text-white leading-tight">{card.title}</h4>
                    <p className="text-[11px] text-slate-450 dark:text-slate-400 font-bold mt-1 leading-snug">{card.desc}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400 mt-4 group-hover:translate-x-1.5 transition-transform duration-300 relative z-10">
                  <span>Explore</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

       {/* REDESIGN 2: AI MATCH / WORKSPACE SECTION */}
      <div className="bg-[#0b0f19] text-white rounded-[32px] border border-slate-900 overflow-hidden relative shadow-2xl p-6 md:p-8 space-y-8">
        {/* Blurry campus hero image backdrop with dark overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80" 
            alt="Kerala Campus Backdrop" 
            className="w-full h-full object-cover opacity-15 blur-xs"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f19]/95 via-[#0b0f19]/90 to-[#0e1629]/95" />
        </div>

        {/* Content Header Container */}
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-indigo-500/20 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              🤖 AI MATCH REPORT
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Sync Status: Real-time Kollam Hub</span>
            </div>
          </div>

          <div className="max-w-2xl space-y-2">
            <h2 className="text-xl md:text-3xl font-black text-white leading-tight font-sans">
              AI Found Your Perfect Educational Path
            </h2>
            <p className="text-xs md:text-[13px] text-slate-400 font-medium leading-relaxed">
              Based on your interest metrics in Kollam District, your compatibility with government seats, and your selected focus on Computer Science, we've prepared a highly optimized roadmap.
            </p>
          </div>
        </div>

        {/* AI Summary Cards - Grid of 4 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          
          <div className="bg-slate-900/60 backdrop-blur-md border border-slate-850 p-4 rounded-2xl flex flex-col justify-between space-y-3">
            <div>
              <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block">Perfect Match</span>
              <span className="text-2xl font-black text-indigo-400 block mt-1">98% Match</span>
            </div>
            <p className="text-[10px] text-slate-300 font-bold leading-tight">
              B.Tech Computer Science • College of Engineering Trivandrum
            </p>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md border border-slate-850 p-4 rounded-2xl flex flex-col justify-between space-y-3">
            <div>
              <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block">Recommended Career</span>
              <span className="text-2xl font-black text-teal-400 block mt-1">AI Engineer</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-300 font-bold">
              <span>Avg Salary: ₹8–18 LPA</span>
              <span className="text-amber-400">⭐⭐⭐⭐⭐</span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md border border-slate-850 p-4 rounded-2xl flex flex-col justify-between space-y-3">
            <div>
              <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block">Eligible Scholarship</span>
              <span className="text-xl font-black text-amber-400 block mt-1">CHM Koya</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-slate-300 font-bold">₹15,000 per year</span>
              <button 
                onClick={() => onNavigateToTab('resources')}
                className="text-[9px] font-black uppercase tracking-wider text-indigo-400 hover:underline"
              >
                Apply Now →
              </button>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md border border-slate-850 p-4 rounded-2xl flex flex-col justify-between space-y-3">
            <div>
              <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block">Distance / Travel</span>
              <span className="text-2xl font-black text-sky-400 block mt-1">48 km</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-slate-300 font-bold">52 mins via Highway</span>
              <button 
                onClick={runRouteAnimation}
                className="text-[9px] font-black uppercase tracking-wider text-indigo-400 hover:underline flex items-center gap-1"
              >
                <span>View Route</span>
                <span className={`w-1.5 h-1.5 rounded-full bg-emerald-500 ${isRouteAnimating ? 'animate-ping' : ''}`} />
              </button>
            </div>
          </div>

        </div>

        {/* Nearby Campus Card & Interactive Map (Grid of 12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10 pt-4">
          
          {/* Left panel: Nearby Campus Card (col-span-5) */}
          <div className="lg:col-span-5 bg-slate-900/40 border border-slate-850 rounded-2xl overflow-hidden flex flex-col justify-between group">
            <div className="relative h-44 overflow-hidden shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80" 
                alt="College of Engineering Trivandrum" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20" />
              <div className="absolute top-3 left-3 bg-white/90 text-slate-900 font-black px-2.5 py-1 rounded-lg text-[9px] uppercase shadow-md border border-white/40">
                🏫 Govt College • NAAC A++
              </div>
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-bold text-white">
                <span className="text-emerald-400">★ 4.8</span>
                <span className="opacity-80">• Verified CET Campus</span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h4 className="text-base font-black text-white leading-tight">College of Engineering Trivandrum (CET)</h4>
                <div className="flex flex-wrap gap-1.5">
                  {["Smart Labs", "Wi-Fi Campus", "Hostel", "Digital Library"].map((fac, i) => (
                    <span key={i} className="text-[9px] font-bold bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md">
                      ✓ {fac}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800/80">
                <button 
                  onClick={() => onNavigateToTab('explore')}
                  className="py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider text-center cursor-pointer transition-all active:scale-95"
                >
                  View Details
                </button>
                <button 
                  onClick={runRouteAnimation}
                  className="py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-[10px] font-black uppercase tracking-wider text-center cursor-pointer transition-all active:scale-95"
                >
                  Directions
                </button>
              </div>
            </div>
          </div>

          {/* Right panel: Elegant Interactive Map (col-span-7) */}
          <div className="lg:col-span-7 bg-[#0b0c10] rounded-2xl overflow-hidden relative border border-slate-850 shadow-inner flex items-center justify-center min-h-[300px]">
            
            {/* Grid Graphics */}
            <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            
            {/* Mock map road traces */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 500 300" preserveAspectRatio="none">
              <path d="M 60,60 L 440,240" stroke="#334155" strokeWidth="2.5" strokeDasharray="6,6" fill="none" />
              <path d="M 60,240 Q 250,80 440,80" stroke="#334155" strokeWidth="2.5" fill="none" />
              <path d="M 150,30 L 150,270" stroke="#1e293b" strokeWidth="1.5" fill="none" />
              <path d="M 350,30 L 350,270" stroke="#1e293b" strokeWidth="1.5" fill="none" />
              
              {/* Animated Route Line */}
              {isRouteAnimating && (
                <path 
                  d="M 60,240 Q 250,80 440,80" 
                  stroke="#6366f1" 
                  strokeWidth="5" 
                  fill="none" 
                  strokeDasharray="500"
                  strokeDashoffset="500"
                  className="animate-dash"
                  style={{ animation: 'dash 2.5s linear infinite' }}
                />
              )}
            </svg>

            {/* Simulated GPS nodes */}
            <div className="absolute top-2/3 left-12 flex flex-col items-center">
              <div className="w-4 h-4 bg-indigo-500/40 rounded-full animate-ping absolute" />
              <div className="w-3.5 h-3.5 bg-indigo-500 rounded-full border-2 border-slate-900 shadow-md relative z-10" />
              <span className="text-[8px] bg-slate-900 px-2 py-0.5 rounded text-indigo-300 font-bold border border-slate-800 mt-1 uppercase shadow-sm">Kollam Hub</span>
            </div>

            <div className="absolute top-1/4 right-12 flex flex-col items-center">
              <div className="w-4 h-4 bg-teal-400/40 rounded-full animate-ping absolute" />
              <div className="w-3.5 h-3.5 bg-teal-400 rounded-full border-2 border-slate-900 shadow-md relative z-10" />
              <span className="text-[8px] bg-slate-900 px-2 py-0.5 rounded text-teal-300 font-bold border border-slate-800 mt-1 uppercase shadow-sm">CET Trivandrum</span>
            </div>

            {/* Map Overlay HUD Card */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md px-4 py-3.5 rounded-xl border border-slate-850 text-left flex items-center justify-between gap-4">
              <div>
                <h5 className="text-xs font-black text-white flex items-center gap-1.5 leading-none">
                  <span className="text-sm">📍</span>
                  {isRouteAnimating ? 'Calculating optimal route...' : 'Route: CET Trivandrum via Highway'}
                </h5>
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1.5 leading-none">
                  Google Maps Platform • {isRouteAnimating ? 'Real-time GPS Tracking Active' : 'Verified Route & Hostel Guides Mapped'}
                </p>
              </div>
              <button 
                onClick={runRouteAnimation}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[9px] uppercase tracking-wider rounded-lg transition-all"
              >
                {isRouteAnimating ? 'Simulating...' : 'Animate GPS'}
              </button>
            </div>

          </div>

        </div>

        {/* Smart Suggestions - Because you liked Computer Science... */}
        <div className="space-y-3 pt-4 border-t border-slate-900/60 relative z-10">
          <div>
            <span className="text-[9px] text-indigo-400 font-black uppercase tracking-widest block">Explore Similar Directions</span>
            <h4 className="text-sm font-black text-white">Because you liked Computer Science...</h4>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              {
                title: "Data Science",
                desc: "Databases & Statistics",
                icon: "📊"
              },
              {
                title: "Cyber Security",
                desc: "Networks & Security",
                icon: "🛡️"
              },
              {
                title: "AI & ML",
                desc: "Neural Nets & Sparkles",
                icon: "🧠"
              },
              {
                title: "Robotics",
                desc: "Hardware & Kinematics",
                icon: "🤖"
              },
              {
                title: "Software Eng",
                desc: "Coding & Architectures",
                icon: "💻"
              }
            ].map((sug, i) => (
              <button
                key={i}
                onClick={() => onNavigateToTab('journey')}
                className="p-3 bg-slate-900/40 hover:bg-slate-850 border border-slate-850/80 rounded-xl text-left transition-all cursor-pointer hover:border-indigo-500/40 active:scale-95 group"
              >
                <div className="text-xl mb-1.5 group-hover:scale-110 transition-transform">{sug.icon}</div>
                <h5 className="text-[11px] font-black text-white leading-tight">{sug.title}</h5>
                <p className="text-[9px] text-slate-500 font-bold mt-0.5">{sug.desc}</p>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* PREMIUM WORKSPACE TOOLS */}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <span className="text-[9px] text-slate-450 dark:text-slate-500 font-black uppercase tracking-widest block">Interactive Hubs</span>
            <h3 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-wider">Premium Workspace Tools</h3>
          </div>
          <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-wider">8 Integrated Modules</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Discovery Wizard",
              desc: "Determine your stream matching profile based on state scores",
              tab: "wizard",
              icon: Compass,
              illustration: (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500/10 to-indigo-500/20 rounded-lg">
                  <div className="absolute w-12 h-12 rounded-full border border-indigo-500/30 animate-pulse" />
                  <div className="absolute w-8 h-8 rounded-full border border-indigo-500/40" />
                  <Compass className="w-6 h-6 text-indigo-400 animate-spin-slow" />
                </div>
              )
            },
            {
              title: "Education Journey",
              desc: "Milestones roadmap from Board Exams to Post Graduation",
              tab: "journey",
              icon: GraduationCap,
              illustration: (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-500/10 to-emerald-500/20 rounded-lg space-x-2">
                  <div className="w-1.5 h-6 bg-emerald-500/30 rounded-full" />
                  <div className="w-1.5 h-10 bg-emerald-500/50 rounded-full" />
                  <div className="w-1.5 h-14 bg-emerald-500/80 rounded-full" />
                  <GraduationCap className="w-5 h-5 text-emerald-400 absolute top-2 right-2" />
                </div>
              )
            },
            {
              title: "Compass AI",
              desc: "Instant consulting desk for academic and placement queries",
              tab: "chat",
              icon: BrainCircuit,
              illustration: (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500/10 to-purple-500/20 rounded-lg">
                  <svg className="w-10 h-10 text-purple-400/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 2v20M2 12h20" />
                  </svg>
                  <BrainCircuit className="w-6 h-6 text-purple-400 absolute" />
                </div>
              )
            },
            {
              title: "Career Pathways",
              desc: "Bespoke analytics linking higher studies to core salaries",
              tab: "explore",
              icon: Layers,
              illustration: (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/10 to-blue-500/20 rounded-lg">
                  <div className="grid grid-cols-2 gap-1 w-10">
                    <div className="h-4 bg-blue-500/30 rounded-xs" />
                    <div className="h-4 bg-blue-500/50 rounded-xs" />
                    <div className="h-4 bg-blue-500/60 rounded-xs col-span-2" />
                  </div>
                  <Layers className="w-4 h-4 text-blue-400 absolute bottom-2 right-2" />
                </div>
              )
            },
            {
              title: "College Explorer",
              desc: "Compare 154 state government arts, science & polytechnic hubs",
              tab: "explore",
              icon: School,
              illustration: (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-500/10 to-amber-500/20 rounded-lg">
                  <svg className="w-12 h-10 text-amber-400/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 20H2M18 20V10M6 20V6l6-3 6 3" />
                  </svg>
                  <School className="w-5 h-5 text-amber-400 absolute" />
                </div>
              )
            },
            {
              title: "Scholarship Hub",
              desc: "Compare criteria, application deadlines, and minority aids",
              tab: "resources",
              icon: Award,
              illustration: (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-500/10 to-rose-500/20 rounded-lg">
                  <div className="absolute w-8 h-8 rounded-full bg-rose-500/10 animate-ping" />
                  <Award className="w-6 h-6 text-rose-400" />
                </div>
              )
            },
            {
              title: "Entrance Exams",
              desc: "Practice curriculum guides for KEAM, CUET, NEET, and NATA",
              tab: "resources",
              icon: Calendar,
              illustration: (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-500/10 to-teal-500/20 rounded-lg">
                  <svg className="w-10 h-10 text-teal-400/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  <Sparkles className="w-4 h-4 text-teal-400 absolute top-2 right-2" />
                </div>
              )
            },
            {
              title: "Internship & Placement",
              desc: "Direct links to state vocational internships and companies",
              tab: "resources",
              icon: Target,
              illustration: (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-sky-500/10 to-sky-500/20 rounded-lg">
                  <svg className="w-12 h-12 text-sky-400/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                  <Target className="w-5 h-5 text-sky-400 absolute" />
                </div>
              )
            }
          ].map((item, idx) => {
            const IconComp = item.icon;
            return (
              <button
                key={idx}
                onClick={() => onNavigateToTab(item.tab)}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-md hover:border-indigo-500/50 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between h-full p-4 active:scale-98"
              >
                {/* Large Illustration Area */}
                <div className="w-full h-24 rounded-xl mb-4 overflow-hidden relative border border-slate-100 dark:border-slate-800/60 shrink-0">
                  {item.illustration}
                </div>

                {/* Info & Content */}
                <div className="flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/40 rounded-lg text-indigo-600 dark:text-indigo-400 shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">{item.title}</h4>
                    </div>
                    <p className="text-[11px] text-slate-450 dark:text-slate-400 font-semibold leading-snug">{item.desc}</p>
                  </div>

                  {/* Explore Arrow */}
                  <div className="flex items-center justify-between pt-2 text-[10px] font-black text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <span>Explore Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* COMPASS AI AND MILESTONES INTEGRATED ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Compass AI Interactive Console */}
        <div className="lg:col-span-7 bg-[#0b0f19] rounded-[32px] border border-slate-900 p-6 md:p-8 shadow-xl relative overflow-hidden text-white flex flex-col justify-between space-y-6">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-sm tracking-wide shadow-md">
                🤖
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider">Compass AI Console</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Kerala State Smart Educational Assistant</p>
              </div>
            </div>

            {/* Quick Prompts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "📘 Guidance: What after Class 10?", icon: "💡" },
                { label: "💰 Scholarship options in Kerala", icon: "💎" },
                { label: "🏫 Government colleges merit seats", icon: "🏛️" }
              ].map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => triggerMockAiResponse(prompt.label)}
                  className="p-3 bg-slate-900/80 hover:bg-slate-850 rounded-xl text-left text-[11px] text-slate-300 font-bold border border-slate-850 hover:border-slate-800 transition-all cursor-pointer active:scale-95"
                >
                  <span className="mr-2">{prompt.icon}</span>
                  {prompt.label}
                </button>
              ))}
            </div>

            {/* Response Area */}
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                {aiResponse && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4.5 bg-slate-900/90 border border-slate-850 rounded-2xl text-xs md:text-sm text-slate-200 leading-relaxed space-y-2.5 font-medium shadow-inner"
                  >
                    <div className="flex items-center gap-1.5 text-teal-400 font-black uppercase text-[10px]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Response:
                    </div>
                    <p className="font-semibold">{aiResponse}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {isAiTyping && (
                <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold p-4 bg-slate-900/60 border border-slate-850 rounded-2xl w-max">
                  <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  <span>Analyzing state data...</span>
                </div>
              )}
            </div>
          </div>

          {/* Input Interface */}
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-850 focus-within:border-indigo-500/60 transition-all relative z-10">
            <input
              type="text"
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') triggerMockAiResponse(aiInput);
              }}
              placeholder="Ask anything (e.g. state merit lists, placements...)"
              className="flex-1 bg-transparent border-none text-xs font-bold text-white placeholder-slate-500 focus:outline-none px-3"
            />
            
            {isListening && (
              <div className="flex items-center gap-0.5 px-2">
                <span className="w-1 h-3 bg-red-500 animate-pulse" />
                <span className="w-1 h-5 bg-red-500 animate-pulse" style={{ animationDelay: '0.1s' }} />
                <span className="w-1 h-2 bg-red-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
              </div>
            )}

            <button
              onClick={handleMicToggle}
              className={`p-2 rounded-xl transition-all cursor-pointer shrink-0 ${isListening ? 'bg-red-500 text-white animate-ping' : 'bg-slate-900 hover:bg-slate-850 text-indigo-400 hover:text-indigo-300'}`}
              title="Voice (mock)"
            >
              <Mic className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => triggerMockAiResponse(aiInput || "Hello")}
              className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all cursor-pointer font-extrabold text-xs px-4 flex items-center gap-1 shrink-0"
            >
              Send
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Milestone Steps Panel (col-span-5) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200/80 dark:border-slate-800/85 p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block">Educational Checklist</span>
            <span className="text-[9px] bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 font-black px-2 py-0.5 rounded-full uppercase">Kollam Hub</span>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-[220px] scrollbar-thin pr-1 flex-1">
            {journeySteps.map((step, idx) => (
              <div 
                key={step.id} 
                onClick={() => onNavigateToTab(step.tab)}
                className={`p-2.5 rounded-xl border transition-all flex items-start gap-2.5 cursor-pointer select-none group ${
                  step.checked 
                    ? 'bg-teal-50/20 dark:bg-teal-950/10 border-teal-100 dark:border-teal-900/30 text-slate-600 dark:text-slate-400' 
                    : 'bg-slate-50/55 dark:bg-slate-850/30 border-slate-100 dark:border-slate-800/60 hover:border-slate-200'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {step.checked ? (
                    <CheckCircle className="w-3.5 h-3.5 text-teal-600 fill-teal-100 dark:fill-teal-950" />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-700 group-hover:border-indigo-500" />
                  )}
                </div>
                <div className="min-w-0 space-y-0.5">
                  <span className={`text-[11px] block font-extrabold ${step.checked ? 'text-slate-450 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
                    {idx + 1}. {step.label}
                  </span>
                  <span className="text-[9px] text-slate-400 font-bold block leading-none">{step.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigateToTab('wizard')}
            className="w-full py-3 bg-slate-950 hover:bg-slate-850 dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-xl text-xs font-black uppercase tracking-wider text-center cursor-pointer transition-all active:scale-95"
          >
            Configure My Pathway Report
          </button>
        </div>

      </div>

      {/* 8. STUDENT SUCCESS STORIES DECK (Apple / Spotify cards) */}
      <div className="bg-white rounded-[32px] border border-slate-100 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-black text-slate-900 uppercase flex items-center gap-1.5">
              <Award className="w-5 h-5 text-indigo-600" />
              {text.successTitle}
            </h3>
            <p className="text-xs text-slate-450 font-semibold">Real life journeys of state board students from across Kerala</p>
          </div>
          <div className="flex gap-1.5">
            {successStories.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStoryIdx(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeStoryIdx === idx ? 'bg-indigo-600 w-6' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-slate-50/50 rounded-3xl border border-slate-100 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
          <div className="absolute bottom-0 right-0 text-slate-200/40 text-9xl font-black select-none font-serif opacity-30">“</div>
          
          <img
            src={successStories[activeStoryIdx].img}
            alt={successStories[activeStoryIdx].name}
            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="space-y-3 flex-1 relative z-10">
            <span className="text-[9px] font-black text-indigo-650 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 uppercase tracking-widest inline-block">
              {successStories[activeStoryIdx].tag}
            </span>
            <p className="text-xs md:text-sm text-slate-600 italic font-semibold leading-relaxed">
              "{successStories[activeStoryIdx].quote}"
            </p>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pt-2 border-t border-slate-100">
              <div>
                <h5 className="text-xs font-black text-slate-900">{successStories[activeStoryIdx].name}</h5>
                <p className="text-[10px] text-slate-450 font-bold uppercase tracking-wider">
                  {successStories[activeStoryIdx].district} • {successStories[activeStoryIdx].college}
                </p>
              </div>
              <div className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-xl text-[10px] font-black border border-emerald-100">
                Placement Salary: {successStories[activeStoryIdx].salary}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 9. THE PROBLEM & COMPASS SOLUTION BENTO */}
      <div className="bg-white rounded-[32px] border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <h3 className="text-lg font-black text-slate-900 uppercase">{text.whyTitle}</h3>
          <p className="text-xs text-slate-450 font-semibold">{text.whySubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          {/* Bento 1: Problem */}
          <div className="bg-rose-50/20 p-6 rounded-[24px] border border-rose-500/10 space-y-3">
            <span className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 font-bold text-xs shadow-xs">⚠️</span>
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">{text.probTitle}</h4>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              {text.probDesc}
            </p>
          </div>

          {/* Bento 2: Solution */}
          <div className="bg-indigo-50/20 p-6 rounded-[24px] border border-indigo-500/10 space-y-3">
            <span className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-650 font-bold text-xs shadow-xs">💡</span>
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">{text.solTitle}</h4>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              {text.solDesc}
            </p>
          </div>

        </div>
      </div>

      {/* 10. KERALA STATE PARTNERS FOOTER */}
      <footer className="border-t border-slate-200 pt-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xs tracking-wide">
                CC
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-900">Career Compass</span>
            </div>
            <p className="text-xs text-slate-400 font-semibold leading-relaxed max-w-sm">
              An exhaustive career roadmap planning, merit colleges mapping, and scholarship validation workspace. Guided by Kerala's State Board education system.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Government Partners</h5>
            <ul className="text-xs text-slate-500 space-y-2 font-bold uppercase tracking-wide text-[9px]">
              <li>• Kerala State IT Mission</li>
              <li>• ASAP Kerala (Skill Acquisition)</li>
              <li>• Dept. of Technical Education (DTE)</li>
              <li>• HSCAP Single Window Allotments</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Help & Support</h5>
            <p className="text-xs text-slate-500 font-bold">Email: support.compass@kerala.gov.in</p>
            <p className="text-xs text-slate-500 font-bold">Helpline: 1800-425-4514 (Toll Free)</p>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-slate-100 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
          <p>© 2026 Kerala State CareerCompass Workspace. All rights reserved.</p>
          <p>Created with Premium Design Aesthetics</p>
        </div>
      </footer>

    </div>
  );
}
