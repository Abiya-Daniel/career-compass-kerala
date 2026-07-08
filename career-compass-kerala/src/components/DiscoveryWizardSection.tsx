import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Compass, 
  BrainCircuit, 
  School, 
  MapPin, 
  GraduationCap, 
  DollarSign, 
  Home, 
  Layers, 
  Cpu, 
  ArrowRight, 
  Download, 
  CheckCircle2, 
  Loader2, 
  Lightbulb, 
  CheckCircle,
  TrendingUp,
  Coins,
  Award,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Heart,
  Info,
  Users
} from 'lucide-react';
import QuizSection from './QuizSection';

interface DiscoveryWizardSectionProps {
  profile: any;
  userProfile: any;
  onNavigateToTab: (tabId: string) => void;
  onQuizCompleted?: (stream: any) => void;
}

export default function DiscoveryWizardSection({
  profile,
  userProfile,
  onNavigateToTab,
  onQuizCompleted
}: DiscoveryWizardSectionProps) {
  // Wizard Mode Selector: 'intro', 'no_idea_quiz', 'parent_quiz', 'form' | 'aptitude_test'
  const [wizardMode, setWizardMode] = useState<'intro' | 'no_idea_quiz' | 'parent_quiz' | 'form' | 'aptitude_test'>('intro');
  const [quizStep, setQuizStep] = useState(0);
  
  // State to hold if generated report is a Parent Report
  const [isParentReport, setIsParentReport] = useState(false);

  // Input Wizard State
  const [wizardForm, setWizardForm] = useState({
    currentClass: profile.currentClass || 'Class 12',
    interests: profile.interests?.join(', ') || '',
    subjects: '',
    skills: '',
    budget: 'Under 25k per year (Govt / Aided fees)',
    district: profile.district || 'Thiruvananthapuram',
    prefType: 'Government / Aided',
    hostel: false,
    parentPriority: 'High job security / Government job',
    jointAgreement: 'Fully aligned on career choice'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load cached wizard result if available to persist user state
  useEffect(() => {
    const cached = localStorage.getItem('career_compass_wizard_result');
    const wasParent = localStorage.getItem('career_compass_wizard_is_parent') === 'true';
    if (cached) {
      try {
        setResult(JSON.parse(cached));
        setIsParentReport(wasParent);
      } catch (err) {
        console.error(err);
      }
    }
  }, []);

  const budgetOptions = [
    'Under 25k per year (Govt / Aided fees)',
    '25k - 75k per year (Aided / Govt-controlled self financing)',
    '75k - 2 Lakhs per year (Self-Financing / Private)',
    'No specific budget constraints'
  ];

  const keralaDistricts = [
    'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 
    'Kottayam', 'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad', 
    'Malappuram', 'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod'
  ];

  // Q1-Q8 Data for "I Have Absolutely No Idea" Step-by-Step Quiz
  const noIdeaQuestions = [
    {
      title: "What are your core interests or hobbies?",
      field: "interests",
      options: [
        { label: "Coding, Computers & Technology", value: "coding, software engineering, machine learning" },
        { label: "Drawing, Designing & Creative Arts", value: "creative design, sketching, illustration, UX design" },
        { label: "Public Speaking, Teaching & Social Work", value: "public speaking, sociology, social service, law" },
        { label: "Building & Fixing Mechanical Stuff", value: "robotics, mechanics, electronics, practical building" },
        { label: "Business, Finance & Stock Markets", value: "entrepreneurship, accountancy, banking, investments" }
      ]
    },
    {
      title: "Which high school subjects do you enjoy the most?",
      field: "subjects",
      options: [
        { label: "Mathematics & Logic", value: "Mathematics" },
        { label: "Physics, Chemistry & Materials science", value: "Physics, Chemistry" },
        { label: "Biology, Botany & Medicine basics", value: "Biology, Botany, Zoology" },
        { label: "Commerce, Business Studies & Economics", value: "Business Studies, Accountancy, Economics" },
        { label: "Languages, History & Literature", value: "English, Literature, Social Science" }
      ]
    },
    {
      title: "What practical skills do you want to develop most?",
      field: "skills",
      options: [
        { label: "Computer programming & building web/mobile apps", value: "full stack coding, data structure, python development" },
        { label: "Visual design, branding & multimedia editing", value: "graphic design, video editing, UIUX research" },
        { label: "Management, public speaking & corporate leadership", value: "public relations, corporate management, leadership skills" },
        { label: "Hands-on engineering, electric wiring & lab experiments", value: "lab research, technical diagnostics, mechanical repairs" },
        { label: "Scientific research, data analysis & writing papers", value: "statistical analytics, science thesis, laboratory tests" }
      ]
    },
    {
      title: "Where do you prefer to study in Kerala?",
      field: "district",
      options: keralaDistricts.slice(0, 5).map(d => ({ label: d, value: d })).concat([
        { label: "Ernakulam / Kochi (Tech Hub)", value: "Ernakulam" },
        { label: "Kozhikode (Malabar Center)", value: "Kozhikode" }
      ])
    },
    {
      title: "What is your approximate annual budget for academic fees?",
      field: "budget",
      options: budgetOptions.map(b => ({ label: b, value: b }))
    },
    {
      title: "Do you require hostel/residential accommodation?",
      field: "hostel",
      options: [
        { label: "Yes, definitely", value: true },
        { label: "No, day scholar preferred", value: false }
      ]
    },
    {
      title: "What kind of college style fits your future best?",
      field: "prefType",
      options: [
        { label: "Government & Aided only (Lower fees)", value: "Government / Aided only" },
        { label: "No preference (Government, Aided & Private)", value: "No preference (Govt & Private)" }
      ]
    },
    {
      title: "Which best describes your long-term career dream?",
      field: "currentClass", // We can repurpose this or use standard Class 12
      options: [
        { label: "High-paying tech job in Technopark/Infopark", value: "Class 12" },
        { label: "State PSC / UPSC / Civil Services path", value: "Class 12" },
        { label: "Start my own local business or franchise", value: "Class 12" },
        { label: "Be a researcher, scientist, or professor", value: "Class 12" },
        { label: "Get a highly practical trade/diploma job quickly", value: "ITI / Polytechnic" }
      ]
    }
  ];

  // Q1-Q5 Data for Parent Guidance Mode
  const parentQuestions = [
    {
      title: "What class is your son/daughter currently studying in?",
      field: "currentClass",
      options: [
        { label: "Class 10 (Secondary Board / SSLC)", value: "Class 10" },
        { label: "Class 11 or Class 12 (Plus One / Plus Two HSC)", value: "Class 12" },
        { label: "ITI or Polytechnic Diploma Level", value: "ITI / Polytechnic" }
      ]
    },
    {
      title: "What are your child's primary talents or creative hobbies?",
      field: "interests",
      options: [
        { label: "Highly logical: loves computer programming and math puzzles", value: "logical puzzles, coding, computer science" },
        { label: "Highly creative: drawing, photography, musical instruments", value: "creative painting, photography, design" },
        { label: "Highly communicative: debating, languages, reading books", value: "debate, journalism, language literature" },
        { label: "Highly practical: taking things apart, electrical/mechanical fixing", value: "mechanics, home repairs, vocational design" },
        { label: "Undecided: is exploring multiple activities currently", value: "general academic exploration" }
      ]
    },
    {
      title: "What is your absolute highest priority for your child's career?",
      field: "parentPriority",
      options: [
        { label: "Maximum Job Security (e.g. Government, PSU, Banking, PSC)", value: "High job security / Government job" },
        { label: "Premium Private Sector Salary (e.g. IT, Management, Infopark)", value: "High starting salary in global tech & corporate" },
        { label: "Local convenience: staying in home district of Kerala", value: "Studying close to home & low fee setup" },
        { label: "Global opportunities: higher education abroad", value: "Global universities & advanced research" }
      ]
    },
    {
      title: "What is your annual family budget threshold for higher education?",
      field: "budget",
      options: budgetOptions.map(b => ({ label: b, value: b }))
    },
    {
      title: "Do you and your child agree on their current career direction?",
      field: "jointAgreement",
      options: [
        { label: "Yes, we are fully aligned on interests and choices", value: "Fully aligned on career choice" },
        { label: "Somewhat aligned, still exploring alternative options", value: "Somewhat aligned, exploring alternatives" },
        { label: "No, we have different opinions and need objective AI mapping", value: "We disagree on career path, requiring objective AI reconciliation" }
      ]
    }
  ];

  const handleInputChange = (field: string, value: any) => {
    setWizardForm(prev => ({ ...prev, [field]: value }));
  };

  const handleRunWizard = async (formValues = wizardForm, isParent = false) => {
    setLoading(true);
    setErrorMsg(null);
    setResult(null);
    setIsParentReport(isParent);

    try {
      const res = await fetch('/api/ai/discovery-wizard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wizardData: formValues })
      });

      if (!res.ok) {
        throw new Error('AI Service returned an error. Please try again.');
      }

      const data = await res.json();
      setResult(data);
      localStorage.setItem('career_compass_wizard_result', JSON.stringify(data));
      localStorage.setItem('career_compass_wizard_is_parent', isParent ? 'true' : 'false');
      localStorage.setItem('career_compass_wizard_done', 'true');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to analyze career options. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetWizard = () => {
    setResult(null);
    setQuizStep(0);
    setWizardMode('intro');
    localStorage.removeItem('career_compass_wizard_result');
    localStorage.removeItem('career_compass_wizard_is_parent');
  };

  // Helper for Quiz Option Click
  const handleQuizOptionClick = (field: string, value: any, isParent = false) => {
    const updatedForm = { ...wizardForm, [field]: value };
    setWizardForm(updatedForm);
    
    const currentQuestions = isParent ? parentQuestions : noIdeaQuestions;
    if (quizStep < currentQuestions.length - 1) {
      setQuizStep(prev => prev + 1);
    } else {
      // Completed last step! Trigger API.
      handleRunWizard(updatedForm, isParent);
    }
  };

  // Resolve Career Personality title based on inputs
  const getCareerPersonality = () => {
    const interestsStr = (result?.bestStream || '').toLowerCase() + ' ' + (wizardForm.interests || '').toLowerCase();
    if (interestsStr.includes('code') || interestsStr.includes('comput') || interestsStr.includes('techno') || interestsStr.includes('science')) {
      return { title: "The Tech Architect", desc: "Driven by logic, data systems, and algorithmic creation. Perfect for Infopark or Technopark environments.", badge: "bg-teal-50 text-teal-700 border-teal-200" };
    }
    if (interestsStr.includes('creative') || interestsStr.includes('design') || interestsStr.includes('art') || interestsStr.includes('illustrat')) {
      return { title: "The Creative Innovator", desc: "Sees the world through visuals, aesthetics, and user empathy. Excels in digital media & UIUX design.", badge: "bg-rose-50 text-rose-700 border-rose-200" };
    }
    if (interestsStr.includes('business') || interestsStr.includes('finance') || interestsStr.includes('entrepreneur')) {
      return { title: "The Financial Strategist", desc: "Thrives in risk assessment, commercial scaling, and analytical decision-making. Suited for management consultancies.", badge: "bg-amber-50 text-amber-700 border-amber-200" };
    }
    if (interestsStr.includes('public') || interestsStr.includes('social') || interestsStr.includes('law')) {
      return { title: "The Social Advocate", desc: "Passionate about public policies, legal equity, and human development. Excellent fit for administrative or NGO tracks.", badge: "bg-indigo-50 text-indigo-700 border-indigo-200" };
    }
    return { title: "The Versatile Specialist", desc: "Possesses a broad interest profile. Highly adaptable to interdisciplinary courses combining science and management.", badge: "bg-slate-50 text-slate-700 border-slate-200" };
  };

  const personality = result ? getCareerPersonality() : null;

  const downloadReportPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert("Please allow popups to generate your PDF Career Report.");
      return;
    }

    const studentName = profile?.name || "Student";
    const district = wizardForm.district || profile?.district || "Kerala";
    const currentClass = wizardForm.currentClass || "Class 12";
    const budget = wizardForm.budget || "Standard Fees";
    
    const coursesHtml = result.courses?.map((c: string) => `<li>${c}</li>`).join('') || '';
    const careersHtml = result.careers?.map((c: string) => `<li>${c}</li>`).join('') || '';
    const collegesHtml = result.colleges?.map((c: string) => `<li>${c}</li>`).join('') || '';
    const scholarshipsHtml = result.scholarships?.map((c: string) => `<li>${c}</li>`).join('') || '';
    
    const roadmapHtml = result.roadmap?.map((step: any, idx: number) => `
      <div style="margin-bottom: 20px; border-left: 2px solid #0d9488; padding-left: 15px; position: relative;">
        <div style="font-size: 10px; text-transform: uppercase; color: #0d9488; font-weight: bold; letter-spacing: 1px;">${step.phase || `Phase ${idx + 1}`}</div>
        <h4 style="margin: 3px 0; font-size: 14px; font-weight: 800; color: #1e293b;">${step.milestone}</h4>
        <p style="margin: 5px 0 0 0; font-size: 12px; color: #475569; line-height: 1.5;">${step.description}</p>
      </div>
    `).join('') || '';

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>CareerCompass Kerala - Counselor Report - ${studentName}</title>
        <meta charset="utf-8" />
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;850&display=swap');
          body {
            font-family: 'Inter', sans-serif;
            color: #1e293b;
            line-height: 1.6;
            margin: 40px;
            background-color: #fff;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #0d9488;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .header h1 {
            color: #0f766e;
            font-size: 28px;
            margin: 0;
            font-weight: 850;
            letter-spacing: -0.5px;
          }
          .header p {
            color: #64748b;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 2px;
            font-weight: 600;
            margin: 5px 0 0 0;
          }
          .meta-grid {
            display: grid;
            grid-template-cols: repeat(2, 1fr);
            gap: 15px;
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 30px;
          }
          .meta-item {
            font-size: 13px;
          }
          .meta-label {
            color: #64748b;
            font-weight: bold;
            text-transform: uppercase;
            font-size: 10px;
            letter-spacing: 1px;
          }
          .meta-value {
            font-weight: 850;
            color: #0f172a;
            margin-top: 2px;
          }
          .section {
            margin-bottom: 30px;
          }
          .section-title {
            font-size: 14px;
            font-weight: 850;
            color: #0f766e;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 5px;
            margin-bottom: 15px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .best-stream-box {
            background-color: #f0fdfa;
            border: 1px solid #ccfbf1;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 30px;
          }
          .grid-2 {
            display: grid;
            grid-template-cols: repeat(2, 1fr);
            gap: 20px;
          }
          ul {
            margin: 0;
            padding-left: 20px;
          }
          li {
            font-size: 13px;
            margin-bottom: 8px;
            color: #334155;
            font-weight: 600;
          }
          .footer {
            margin-top: 50px;
            text-align: center;
            font-size: 11px;
            color: #94a3b8;
            border-top: 1px solid #e2e8f0;
            padding-top: 15px;
          }
          @media print {
            body { margin: 20px; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="text-align: center; margin-bottom: 20px; background: #e0f2fe; padding: 12px; border-radius: 8px; font-size: 13px; font-weight: bold; color: #0369a1;">
          🖨️ Press <strong>Ctrl + P</strong> or click standard Print tools if print dialog doesn't load automatically. Set "Destination" to <strong>Save as PDF</strong>.
        </div>

        <div class="header">
          <h1>CAREER COMPASS KERALA</h1>
          <p>${isParentReport ? 'Parent-Student Joint Guidance Strategy Report' : 'AI-Powered Higher Education & Aptitude Counseling Report'}</p>
        </div>

        <div class="meta-grid">
          <div class="meta-item">
            <div class="meta-label">Student Name</div>
            <div class="meta-value">${studentName}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Target District</div>
            <div class="meta-value">${district}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Current Academic Level</div>
            <div class="meta-value">${currentClass}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Financial Budget Limit</div>
            <div class="meta-value">${budget}</div>
          </div>
          ${isParentReport ? `
          <div class="meta-item">
            <div class="meta-label">Parent Primary Focus</div>
            <div class="meta-value">${wizardForm.parentPriority}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Mutual Alignment Status</div>
            <div class="meta-value">${wizardForm.jointAgreement}</div>
          </div>
          ` : ''}
        </div>

        <div class="best-stream-box">
          <div class="meta-label" style="color: #0d9488;">Recommended Stream & Focus</div>
          <div style="font-size: 15px; font-weight: 850; margin-top: 5px; color: #0f172a;">
            ${result.bestStream}
          </div>
        </div>

        <div class="grid-2">
          <div class="section">
            <div class="section-title">Recommended Higher Education Programs</div>
            <ul>${coursesHtml}</ul>
          </div>
          <div class="section">
            <div class="section-title">High-Demand Career Tracks</div>
            <ul>${careersHtml}</ul>
          </div>
        </div>

        <div class="grid-2">
          <div class="section">
            <div class="section-title">Top Suggested Colleges in Kerala</div>
            <ul>${collegesHtml}</ul>
          </div>
          <div class="section">
            <div class="section-title">Eligible Scholarships & Financial Grants</div>
            <ul>${scholarshipsHtml}</ul>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Sequential Career Milestones Roadmap</div>
          <div style="margin-top: 15px;">
            ${roadmapHtml}
          </div>
        </div>

        ${isParentReport ? `
        <div style="background-color: #faf5ff; border: 1px solid #f3e8ff; border-radius: 12px; padding: 20px; margin-top: 20px;">
          <h3 style="color: #6b21a8; font-size: 14px; font-weight: 850; margin-top: 0; text-transform: uppercase;">Parental Support Checklist</h3>
          <ul style="margin: 10px 0 0 0; padding-left: 20px;">
            <li style="color: #581c87;">Single Window Registration: Add priority Government / Aided colleges inside home district before deadline.</li>
            <li style="color: #581c87;">Safety & Residence: Verify college girls/boys hostel rating or neighborhood PG approval.</li>
            <li style="color: #581c87;">Financial Planning: Secure DCEScholarship/E-Grants documents (income/category certificates).</li>
            <li style="color: #581c87;">Supportive Atmosphere: Foster open communication regarding stream difficulty instead of academic pressure.</li>
          </ul>
        </div>
        ` : ''}

        <div class="footer">
          Generated securely on ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} via Career Compass Kerala. All rights reserved.
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 500);
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-fade-in text-slate-800">
      
      {/* 1. HEADER SUMMARY */}
      <div className="space-y-1 text-center md:text-left">
        <h2 className="text-2xl font-black text-slate-900 flex items-center justify-center md:justify-start gap-2">
          <Compass className="w-6 h-6 text-teal-600 animate-spin" style={{ animationDuration: '6s' }} />
          🧭 Find My Path <span className="text-[10px] bg-teal-500 text-slate-950 font-black px-2 py-0.5 rounded-full uppercase tracking-widest">AI Guided</span>
        </h2>
        <p className="text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
          Kerala's ultimate career matchmaker & personalized academic pathway builder
        </p>
      </div>

      {/* ERROR MESSAGE DISPLAY */}
      {errorMsg && (
        <p className="text-xs text-rose-700 bg-rose-50 px-4 py-2.5 rounded-xl border border-rose-100 font-semibold text-center">
          ⚠️ {errorMsg}
        </p>
      )}

      {/* LOADING STATE */}
      {loading && (
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-12 text-center space-y-6">
          <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-slate-100 border-t-teal-500 rounded-full animate-spin" />
            <Cpu className="w-10 h-10 text-teal-600 animate-pulse" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-slate-800 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-600 fill-teal-100" />
              Gemini AI Counselor Planning...
            </h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Cross-referencing Kerala University allotments & DCEScholarship databases</p>
          </div>
          <p className="text-xs text-slate-500 font-medium max-w-md mx-auto leading-relaxed italic">
            "Mapping: {wizardForm.currentClass} • Preferred District: {wizardForm.district} • Budget: {wizardForm.budget}..."
          </p>
        </div>
      )}

      {/* INTRO VIEW (CHOOSE YOUR PATHWAY SCREEN) */}
      {!loading && !result && wizardMode === 'intro' && (
        <div className="space-y-8">
          
          {/* Main Hero Banner Card */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-indigo-950 rounded-[32px] p-6 md:p-10 text-white relative overflow-hidden shadow-xl border border-slate-800">
            <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-60 h-60 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
            
            <div className="max-w-2xl space-y-4 relative z-10">
              <span className="text-[10px] bg-teal-400 text-slate-950 font-black px-2.5 py-1 rounded-full uppercase tracking-wider inline-block">
                🧭 Welcome to Find My Path Portal
              </span>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                Not sure what to choose?<br />
                <span className="bg-gradient-to-r from-teal-300 via-indigo-200 to-pink-300 bg-clip-text text-transparent">Chart your Kerala success path.</span>
              </h1>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-semibold">
                This unified portal brings together our **Interactive Aptitude Assessment** and our **Smart AI-Guided Career Wizard** under one elegant, cohesive interface. Choose an option below to start mapping your future.
              </p>
            </div>
          </div>

          {/* Unified Tool Selection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Choice Card: Aptitude Test */}
            <div className="bg-white rounded-[28px] border border-slate-100 p-6 md:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-all border-l-4 border-l-indigo-500">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-bold text-xl">
                  🧠
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">1. Interactive Aptitude Test</h3>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                  Take the verified scientific aptitude assessment test. Answers situational questions to map your strengths across **Science & Tech, Humanities & Arts, Commerce, or Vocational Studies** with a personalized report.
                </p>
              </div>
              <button
                onClick={() => {
                  setWizardMode('aptitude_test');
                }}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-indigo-600/10"
              >
                Start Aptitude Assessment
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Choice Card: Discovery Wizard */}
            <div className="bg-white rounded-[28px] border border-slate-100 p-6 md:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-all border-l-4 border-l-teal-500">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 font-bold text-xl">
                  ✨
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">2. Smart AI-Guided Wizard</h3>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                  No clear idea yet? Our custom step-by-step assistant collects your targets, family budget, target district, and interests to generate a dynamic higher education and scholarship matching blueprint.
                </p>
              </div>
              <button
                onClick={() => {
                  setWizardMode('no_idea_quiz');
                  setQuizStep(0);
                }}
                className="w-full py-3.5 bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-teal-500/10"
              >
                Start AI Discovery Wizard
                <ArrowRight className="w-4 h-4 fill-slate-950" />
              </button>
            </div>

          </div>

          {/* Quick Roles Grid ("Choose Who You Are") */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-2 pl-1">
              <Users className="w-4 h-4 text-slate-400" />
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Choose your stage</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
              <button
                onClick={() => {
                  setWizardForm(prev => ({ ...prev, currentClass: "Class 10" }));
                  setWizardMode('form');
                }}
                className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-teal-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  📘
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">Class 10</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Explore SSLC stream selections, VHSE, or diploma pathways.</p>
              </button>

              <button
                onClick={() => {
                  setWizardForm(prev => ({ ...prev, currentClass: "Class 11" }));
                  setWizardMode('form');
                }}
                className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-indigo-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  📗
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">Class 11</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Refine your subjects, skills, and exams prep baseline.</p>
              </button>

              <button
                onClick={() => {
                  setWizardForm(prev => ({ ...prev, currentClass: "Class 12" }));
                  setWizardMode('form');
                }}
                className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-violet-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  📙
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">Class 12</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Map out KEAM, NEET, CUET, degree colleges, or placements.</p>
              </button>

              <button
                onClick={() => {
                  setWizardForm(prev => ({ ...prev, currentClass: "ITI / Polytechnic" }));
                  setWizardMode('form');
                }}
                className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-amber-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  🛠
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">ITI</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Trades, industrial apprenticeships, or lateral entry options.</p>
              </button>

              <button
                onClick={() => {
                  setWizardForm(prev => ({ ...prev, currentClass: "ITI / Polytechnic" }));
                  setWizardMode('form');
                }}
                className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-orange-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  🏫
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">Polytechnic</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Diploma pathways, industry skills, and B.Tech options.</p>
              </button>

              <button
                onClick={() => {
                  setWizardForm(prev => ({ ...prev, currentClass: "Undergraduate Level" }));
                  setWizardMode('form');
                }}
                className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-purple-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  🎓
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">Undergraduate</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Map degree certifications, internships, and placements.</p>
              </button>

              <button
                onClick={() => {
                  setWizardForm(prev => ({ ...prev, currentClass: "Postgraduate Level" }));
                  setWizardMode('form');
                }}
                className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-pink-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  🎓
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">Postgraduate</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Mastery programs, research journals, or fellowships.</p>
              </button>

              <button
                onClick={() => {
                  setWizardMode('parent_quiz');
                  setQuizStep(0);
                }}
                className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-purple-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  👨‍👩‍👧
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">Parent</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Get parenting alignment, budgets, and safety checklists.</p>
              </button>

              <button
                onClick={() => {
                  setWizardMode('no_idea_quiz');
                  setQuizStep(0);
                }}
                className="bg-white p-5 rounded-2xl border border-emerald-100 hover:border-emerald-300 hover:shadow-md text-left transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
                  🤷
                </div>
                <h4 className="font-extrabold text-slate-900 mt-3 text-sm">I Have No Idea</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">Take the multi-step interactive AI stream selector quiz.</p>
              </button>

            </div>
          </div>

        </div>
      )}

      {/* INTERACTIVE QUIZ MODE ("I HAVE ABSOLUTELY NO IDEA") */}
      {!loading && !result && wizardMode === 'no_idea_quiz' && (
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-6 md:p-8 space-y-6 relative overflow-hidden max-w-3xl mx-auto">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-3xl pointer-events-none" />
          
          {/* Steps Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <button 
                onClick={() => {
                  if (quizStep > 0) setQuizStep(prev => prev - 1);
                  else setWizardMode('intro');
                }}
                className="font-bold text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <span className="font-black text-teal-600 uppercase tracking-widest">
                Question {quizStep + 1} of {noIdeaQuestions.length}
              </span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-teal-500 transition-all duration-300"
                style={{ width: `${((quizStep + 1) / noIdeaQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Segment */}
          <div className="space-y-6 pt-4">
            <h3 className="text-xl font-black text-slate-900 text-center leading-snug">
              {noIdeaQuestions[quizStep].title}
            </h3>

            <div className="grid grid-cols-1 gap-3 max-w-lg mx-auto">
              {noIdeaQuestions[quizStep].options.map((opt: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => handleQuizOptionClick(noIdeaQuestions[quizStep].field, opt.value, false)}
                  className="w-full text-left p-4 rounded-xl border border-slate-150 hover:border-teal-500 hover:bg-teal-50/15 transition-all text-xs font-extrabold text-slate-700 hover:text-slate-950 flex items-center justify-between cursor-pointer group"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-teal-600 transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-slate-400 font-bold text-center uppercase tracking-widest">
            💡 Tap an option to answer and proceed automatically
          </p>
        </div>
      )}

      {/* PARENT CORNER GUIDANCE QUIZ */}
      {!loading && !result && wizardMode === 'parent_quiz' && (
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-6 md:p-8 space-y-6 relative overflow-hidden max-w-3xl mx-auto">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full blur-3xl pointer-events-none" />
          
          {/* Steps Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <button 
                onClick={() => {
                  if (quizStep > 0) setQuizStep(prev => prev - 1);
                  else setWizardMode('intro');
                }}
                className="font-bold text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <span className="font-black text-purple-600 uppercase tracking-widest">
                Parent Desk: Step {quizStep + 1} of {parentQuestions.length}
              </span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-purple-500 transition-all duration-300"
                style={{ width: `${((quizStep + 1) / parentQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Segment */}
          <div className="space-y-6 pt-4">
            <h3 className="text-xl font-black text-slate-900 text-center leading-snug">
              {parentQuestions[quizStep].title}
            </h3>

            <div className="grid grid-cols-1 gap-3 max-w-lg mx-auto">
              {parentQuestions[quizStep].options.map((opt: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => handleQuizOptionClick(parentQuestions[quizStep].field, opt.value, true)}
                  className="w-full text-left p-4 rounded-xl border border-slate-150 hover:border-purple-500 hover:bg-purple-50/15 transition-all text-xs font-extrabold text-slate-700 hover:text-slate-950 flex items-center justify-between cursor-pointer group"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-purple-600 transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-slate-400 font-bold text-center uppercase tracking-widest">
            👨‍👩‍👧 Objective guidance mapping based on child Psychology & academic records
          </p>
        </div>
      )}

      {/* STANDARD ADVANCED FORM MODE */}
      {!loading && !result && wizardMode === 'form' && (
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-6 md:p-8 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-3xl pointer-events-none" />

          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-black text-slate-900">Custom Career Matching</h3>
              <p className="text-xs text-slate-400 font-medium">Input your school profile to run an advanced state-wide counseling analysis.</p>
            </div>
            <button 
              onClick={() => setWizardMode('intro')}
              className="text-xs font-bold text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleRunWizard(wizardForm, false); }} className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
            {/* Class */}
            <div className="space-y-1.5">
              <label className="font-extrabold text-slate-700 flex items-center gap-1">
                <GraduationCap className="w-4 h-4 text-slate-400" />
                Current Grade/Class
              </label>
              <select
                value={wizardForm.currentClass}
                onChange={(e) => handleInputChange('currentClass', e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-teal-500 font-semibold"
              >
                <option value="Class 10">Class 10 (Secondary School Leaving Certificate - SSLC)</option>
                <option value="Class 12">Class 12 / Plus Two (Higher Secondary Course - HSC)</option>
                <option value="ITI / Polytechnic">ITI / Polytechnic Level</option>
              </select>
            </div>

            {/* District */}
            <div className="space-y-1.5">
              <label className="font-extrabold text-slate-700 flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                Preferred Home District in Kerala
              </label>
              <select
                value={wizardForm.district}
                onChange={(e) => handleInputChange('district', e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-teal-500 font-semibold"
              >
                {keralaDistricts.map(dist => (
                  <option key={dist} value={dist}>{dist}</option>
                ))}
              </select>
            </div>

            {/* Interests */}
            <div className="space-y-1.5">
              <label className="font-extrabold text-slate-700 flex items-center gap-1">
                <BrainCircuit className="w-4 h-4 text-slate-400" />
                Your Passions & Interests (separated by commas)
              </label>
              <input
                type="text"
                value={wizardForm.interests}
                onChange={(e) => handleInputChange('interests', e.target.value)}
                placeholder="e.g. coding, drawing, social work, photography"
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-teal-500 font-semibold text-slate-700"
              />
            </div>

            {/* Favorite Subjects */}
            <div className="space-y-1.5">
              <label className="font-extrabold text-slate-700 flex items-center gap-1">
                <BrainCircuit className="w-4 h-4 text-slate-400" />
                Favorite School Subjects
              </label>
              <input
                type="text"
                value={wizardForm.subjects}
                onChange={(e) => handleInputChange('subjects', e.target.value)}
                placeholder="e.g. Mathematics, Physics, English"
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-teal-500 font-semibold text-slate-700"
              />
            </div>

            {/* Custom Skills */}
            <div className="space-y-1.5">
              <label className="font-extrabold text-slate-700 flex items-center gap-1">
                <Cpu className="w-4 h-4 text-slate-400" />
                Practical Skills You Want to Develop
              </label>
              <input
                type="text"
                value={wizardForm.skills}
                onChange={(e) => handleInputChange('skills', e.target.value)}
                placeholder="e.g. public speaking, software, electronics, writing"
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-teal-500 font-semibold text-slate-700"
              />
            </div>

            {/* Annual Fees Budget */}
            <div className="space-y-1.5">
              <label className="font-extrabold text-slate-700 flex items-center gap-1">
                <DollarSign className="w-4 h-4 text-slate-400" />
                Preferred Annual Fees Budget
              </label>
              <select
                value={wizardForm.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-teal-500 font-semibold"
              >
                {budgetOptions.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Institution Preference Type */}
            <div className="space-y-1.5">
              <label className="font-extrabold text-slate-700 flex items-center gap-1">
                <School className="w-4 h-4 text-slate-400" />
                Institution Type Preference
              </label>
              <select
                value={wizardForm.prefType}
                onChange={(e) => handleInputChange('prefType', e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-teal-500 font-semibold"
              >
                <option value="Government / Aided only">Government / Aided only</option>
                <option value="No preference (Govt & Private)">No preference (Govt & Private)</option>
              </select>
            </div>

            {/* Hostel Toggle */}
            <div className="flex items-center gap-3 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
              <input
                type="checkbox"
                id="hostel-wizard-toggle"
                checked={wizardForm.hostel}
                onChange={(e) => handleInputChange('hostel', e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="hostel-wizard-toggle" className="font-extrabold text-slate-700 cursor-pointer select-none">
                Hostel Facilities Required?
                <span className="text-[10px] text-slate-400 font-semibold block leading-tight">Recommended if college is outside home district</span>
              </label>
            </div>

            {/* Full width Button */}
            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <Sparkles className="w-4.5 h-4.5" />
                Predict My Ideal Kerala Career Pathway
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DISCOVERY WIZARD RESULTS DISPLAY (PERSONALIZED PLANNER DASHBOARD) */}
      {!loading && result && (
        <div className="space-y-6">
          
          {/* Dashboard Header Banner with PDF Download and Actions */}
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-6 md:p-8 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-4 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-teal-50 rounded-2xl text-teal-600">
                  <Sparkles className="w-6 h-6 fill-teal-100" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-slate-900">Your Personalized Education Plan</h3>
                    {isParentReport && (
                      <span className="text-[9px] bg-purple-100 text-purple-700 font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Parent Desk Approved
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                    Tailored recommendations dynamically synthesized by Gemini AI
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={downloadReportPDF}
                  className="px-4 py-2 bg-slate-950 hover:bg-slate-850 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  PDF Report
                </button>
                <button
                  onClick={handleResetWizard}
                  className="text-xs font-bold text-slate-500 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-xl border border-slate-200 transition-all cursor-pointer"
                >
                  Configure Profile
                </button>
              </div>
            </div>

            {/* Dashboard Sub-Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Left Column: Personality & Stream Match */}
              <div className="md:col-span-1 space-y-6">
                
                {/* Personality Card */}
                {personality && (
                  <div className={`p-5 rounded-2xl border ${personality.badge} space-y-3`}>
                    <span className="text-[9px] font-black uppercase tracking-widest block">👤 Archetype Personality</span>
                    <h4 className="font-extrabold text-sm">{personality.title}</h4>
                    <p className="text-xs opacity-90 leading-relaxed font-semibold">
                      {personality.desc}
                    </p>
                  </div>
                )}

                {/* Best Stream (Full-width recommendation) */}
                <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 space-y-2">
                  <span className="text-[9px] font-black text-teal-700 uppercase tracking-widest block">🎯 Best Fit Stream Recommended</span>
                  <p className="text-xs font-black text-slate-800">{result.bestStream?.split('\n')[0]}</p>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    {result.bestStream}
                  </p>
                </div>

                {/* Direct quick action hooks to explore tools */}
                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 p-5 rounded-2xl border border-indigo-100 space-y-3">
                  <span className="text-[9px] font-black text-indigo-700 uppercase tracking-widest block">💡 Connect to State Systems</span>
                  <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                    Once you review these colleges, use the **Kerala Map Explorer** to plan exact travel routes or district distances!
                  </p>
                  <button
                    onClick={() => onNavigateToTab('colleges')}
                    className="w-full text-center py-2 bg-indigo-600 text-white font-black text-[10px] uppercase tracking-wider rounded-lg hover:bg-indigo-700 transition-all cursor-pointer"
                  >
                    Launch Route & Distance Tool
                  </button>
                </div>

              </div>

              {/* Right Column (2/3 width): Interactive Dashboard Blocks */}
              <div className="md:col-span-2 space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Recommended Courses & Majors */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3 hover:border-teal-200 transition-colors">
                    <span className="text-[9px] font-black text-teal-700 uppercase tracking-widest flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                      Recommended Courses
                    </span>
                    <ul className="space-y-2.5 text-xs">
                      {result.courses?.map((course: string, idx: number) => (
                        <li key={idx} className="font-bold text-slate-800 flex items-start gap-2">
                          <span className="text-teal-500 font-black">•</span>
                          <span className="hover:text-teal-600 transition-colors cursor-pointer" onClick={() => onNavigateToTab('careers')}>
                            {course}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Careers & Salary Metric predictions */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3 hover:border-rose-200 transition-colors">
                    <span className="text-[9px] font-black text-rose-700 uppercase tracking-widest flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      Target Career Pathways
                    </span>
                    <ul className="space-y-2.5 text-xs">
                      {result.careers?.map((career: string, idx: number) => (
                        <li key={idx} className="font-bold text-slate-800 flex items-start gap-2">
                          <span className="text-rose-500 font-black">•</span>
                          <div>
                            <span className="block">{career.split('(')[0]}</span>
                            {career.includes('(') && (
                              <span className="text-[10px] text-rose-600 font-black block mt-0.5">
                                💼 {career.split('(')[1]?.replace(')', '')}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* suggested colleges */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3 hover:border-amber-200 transition-colors">
                    <span className="text-[9px] font-black text-amber-700 uppercase tracking-widest flex items-center gap-1">
                      <School className="w-3.5 h-3.5" />
                      Suggested Colleges (Kerala)
                    </span>
                    <ul className="space-y-2.5 text-xs">
                      {result.colleges?.map((college: string, idx: number) => (
                        <li key={idx} className="font-bold text-slate-800 flex items-start gap-2">
                          <span className="text-amber-500 font-black">•</span>
                          <span className="hover:text-amber-600 transition-colors cursor-pointer" onClick={() => onNavigateToTab('colleges')}>
                            {college}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Scholarships eligible */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3 hover:border-purple-200 transition-colors">
                    <span className="text-[9px] font-black text-purple-700 uppercase tracking-widest flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      Scholarships & Grants
                    </span>
                    <ul className="space-y-2.5 text-xs">
                      {result.scholarships?.map((scholarship: string, idx: number) => (
                        <li key={idx} className="font-bold text-slate-800 flex items-start gap-2">
                          <span className="text-purple-500 font-black">•</span>
                          <span className="hover:text-purple-600 transition-colors cursor-pointer" onClick={() => onNavigateToTab('resources')}>
                            {scholarship}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Custom Sequential Milestone Timeline */}
                <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-5">
                  <span className="text-[9.5px] text-slate-400 font-black uppercase tracking-widest block">
                    Sequential Higher Education Timeline Roadmap
                  </span>
                  
                  <div className="relative border-l-2 border-teal-150 pl-5 ml-2.5 space-y-6 text-xs">
                    {result.roadmap?.map((step: any, sIdx: number) => (
                      <div key={sIdx} className="relative">
                        <span className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-teal-500 border-2 border-white ring-4 ring-teal-50 shrink-0" />
                        <div className="space-y-0.5">
                          <span className="text-[9px] font-black text-teal-650 uppercase tracking-widest">
                            {step.phase || `Phase ${sIdx + 1}`}
                          </span>
                          <h5 className="font-extrabold text-slate-900">{step.milestone}</h5>
                          <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Parent Action Checklist display */}
                {isParentReport && (
                  <div className="bg-purple-50/30 p-5 rounded-2xl border border-purple-100 space-y-3">
                    <span className="text-[9.5px] text-purple-700 font-black uppercase tracking-widest block flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4" /> Parent Guidance Strategy
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-600 leading-relaxed">
                      <p className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                        <span>**Allotment CAP checks**: Review Single-Window registration deadlines.</span>
                      </p>
                      <p className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                        <span>**Hostel Ratings**: Filter verified residential listings near the campus.</span>
                      </p>
                      <p className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                        <span>**Safety Protocols**: Check college anti-ragging cell status.</span>
                      </p>
                      <p className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                        <span>**Active Listening**: Focus on supporting child interests over conventional expectations.</span>
                      </p>
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>

          {/* Connect back to Compass AI Coach */}
          <div className="bg-white p-6 rounded-[28px] border border-slate-100 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                <BrainCircuit className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-950 text-sm">Have specific questions about these choices?</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">Start an interactive chat with the Bilingual Compass AI Coach!</p>
              </div>
            </div>
            <button
              onClick={() => onNavigateToTab('chat')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm"
            >
              Consult AI Coach
            </button>
          </div>

        </div>
      )}

      {/* KERALA STATE APTITUDE ASSESSMENT TEST */}
      {!loading && !result && wizardMode === 'aptitude_test' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-150 pb-3">
            <button
              onClick={() => setWizardMode('intro')}
              className="flex items-center gap-1 text-slate-500 hover:text-slate-800 text-xs font-bold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Choice Menu
            </button>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
              Verified Scientific Assessment
            </span>
          </div>
          <QuizSection 
            profile={profile}
            onNavigateToTab={onNavigateToTab}
            onQuizCompleted={(stream) => {
              if (onQuizCompleted) {
                onQuizCompleted(stream);
              }
            }}
          />
        </div>
      )}

    </div>
  );
}
