import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Sparkles, 
  BookOpen, 
  Briefcase, 
  Award, 
  Calendar, 
  HelpCircle, 
  CheckCircle, 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft,
  Users, 
  Cpu, 
  Wrench, 
  Zap, 
  Compass, 
  Printer,
  FileText,
  Layers,
  Map,
  Globe
} from 'lucide-react';
import { StudentProfile, StreamType } from '../types';

// Specialized Hub Component Imports
import Class10StudentHub from './Class10StudentHub';
import Class11StudentHub from './Class11StudentHub';
import Class12StudentHub from './Class12StudentHub';
import ITIStudentHub from './ITIStudentHub';
import PolytechnicStudentHub from './PolytechnicStudentHub';
import UndergraduateStudentHub from './UndergraduateStudentHub';
import PostgraduateStudentHub from './PostgraduateStudentHub';
import ParentPortal from './ParentPortal';
import CounselorPortal from './CounselorPortal';

// Consolidated Explore & Map Components
import ExplorePage from './ExplorePage';
import KeralaExplorerPage from './KeralaExplorerPage';

interface EducationJourneyHubProps {
  profile: StudentProfile;
  recommendedStream: StreamType | null;
  onNavigateToTab: (tabId: string) => void;
  initialStage?: JourneyStage;
  activeLanguage?: 'EN' | 'ML';
}

type JourneyStage = 
  | 'class10' 
  | 'class11' 
  | 'class12' 
  | 'iti' 
  | 'polytechnic' 
  | 'undergrad' 
  | 'postgrad' 
  | 'parent' 
  | 'counselor'
  | 'confused' 
  | 'dashboard'
  | 'explore_degrees'
  | 'kerala_map';

const lDict = {
  EN: {
    heroTag: 'Complete Student Lifecycle Hub',
    heroTitle: 'Educational Journey Companion',
    heroDesc: 'Welcome to Kerala\'s unified academic decision platform. From choosing your stream in Class 10, managing Class 11 skills, mastering Plus Two admissions, to ITI/Polytechnic and university career placements—we support you at every milestone.',
    
    overallProgress: 'Overall Progress',
    completedMilestones: 'COMPLETED MILESTONES',
    personalizedMap: 'Your Personalized Journey Map',
    personalizedMapDesc: 'Every milestone in your education acts as a critical building block. Track your progress below. Check off accomplishments as you complete them to synchronize your personalized student roadmap.',
    
    step: 'Step',
    of: 'of',
    next: 'Next Step',
    back: 'Back',
    generateReport: 'Generate Recommendation Report',
    calculating: 'Analyzing responses...',
    viewReport: 'View Recommendation Report',
    
    // Confused questions
    q1: 'What is your current education stage?',
    q2: 'Which broad stream attracts you most?',
    q3: 'Select your absolute favorite subject style:',
    q4: 'What is your preferred workplace environment?',
    q5: 'Are you looking to study within Kerala or outside?',
    
    // Confused options
    opt1_10: 'Class 10 Student (SSLC)',
    opt1_12: 'Class 12 Student (Plus Two)',
    opt1_col: 'College Undergraduate / Diploma',
    
    opt2_sci: 'Science & Technology (Engineering/Medical)',
    opt2_com: 'Business & Management (Finance/Commerce)',
    opt2_art: 'Humanities & Fine Arts (Literature/Media)',
    opt2_voc: 'Vocational / Skill-based trades',
    
    opt3_math: 'Analytical, Mathematics & Programming',
    opt3_lang: 'Reading, Languages & Social studies',
    opt3_draw: 'Creative Art, Styling & UI/UX',
    opt3_lab: 'Scientific Laboratory Experiments',
    
    opt4_desk: 'Structured office desk job',
    opt4_lab: 'Active laboratory or design studio',
    opt4_field: 'Outdoor field travel & operations',
    opt4_people: 'Helping & counseling people directly',
    
    opt5_kerala: 'Strictly inside Kerala (Govt/Private Colleges)',
    opt5_outside: 'Open to premier national/international universities',
    
    // Report
    reportTitle: 'Personalized Pathway Recommendation Report',
    reportSubtitle: 'Prepared for',
    matchedCourses: 'SUGGESTED DEGREE / DIPLOMA CHANNELS',
    keyExams: 'CRITICAL ENTRANCE EXAMS & SELECTION CAPs',
    careers: 'CAREER PLACEMENTS & ROLE SUITABILITY',
    nextSteps: 'RECOMMENDED NEXT ACTIONS',
    examSchedules: 'Adhere to CAP single-window portals HSCAP, CEE-KEAM, and LBS during June. Keep checking official portals.',
    restart: 'Restart Assessment',
  },
  ML: {
    heroTag: 'സമ്പൂർണ്ണ സ്റ്റുഡന്റ് ലൈഫ്സൈക്കിൾ ഹബ്',
    heroTitle: 'വിദ്യാഭ്യാസ യാത്രാ സഹായി',
    heroDesc: 'കേരളത്തിലെ ഏകീകൃത അക്കാദമിക് തീരുമാന പ്ലാറ്റ്‌ഫോമിലേക്ക് സ്വാഗതം. പത്താം ക്ലാസ്സിൽ സ്ട്രീം തിരഞ്ഞെടുക്കുന്നത് മുതൽ പ്ലസ് വൺ സ്കിൽ പ്ലാനിംഗ്, പ്ലസ് ടു പ്രവേശനം, ഐ.ടി.ഐ/പോളിടെക്നിക്, യൂണിവേഴ്സിറ്റി കരിയർ പ്ലേസ്മെന്റുകൾ വരെ—ഓരോ ഘട്ടത്തിലും ഞങ്ങൾ നിങ്ങളെ പിന്തുണയ്ക്കുന്നു.',
    
    overallProgress: 'ആകെ പുരോഗതി',
    completedMilestones: 'പൂർത്തിയാക്കിയ നാഴികക്കല്ലുകൾ',
    personalizedMap: 'നിങ്ങളുടെ വ്യക്തിഗത യാത്രാ മാപ്പ്',
    personalizedMapDesc: 'നിങ്ങളുടെ വിദ്യാഭ്യാസത്തിലെ ഓരോ നാഴികക്കല്ലും ഒരു പ്രധാന നിർമ്മിതിയാണ്. നിങ്ങളുടെ പുരോഗതി താഴെ ട്രാക്ക് ചെയ്യുക. വ്യക്തിഗതമാക്കിയ റോഡ്മാപ്പ് സമന്വയിപ്പിക്കുന്നതിന് പൂർത്തിയാക്കിയ നാഴികക്കല്ലുകൾ അടയാളപ്പെടുത്തുക.',
    
    step: 'ഘട്ടം',
    of: 'ൽ',
    next: 'അടുത്ത ഘട്ടം',
    back: 'പിന്നിലേക്ക്',
    generateReport: 'കരിയർ റിപ്പോർട്ട് തയ്യാറാക്കുക',
    calculating: 'വിവരങ്ങൾ വിശകലനം ചെയ്യുന്നു...',
    viewReport: 'കരിയർ ശുപാർശ റിപ്പോർട്ട്',
    
    // Confused questions
    q1: 'നിങ്ങളുടെ നിലവിലെ വിദ്യാഭ്യാസ ഘട്ടം ഏതാണ്?',
    q2: 'ഏത് സ്ട്രീം ആണ് നിങ്ങളെ കൂടുതൽ ആകർഷിക്കുന്നത്?',
    q3: 'നിങ്ങൾക്ക് ഏറ്റവും താൽപ്പര്യമുള്ള പഠന രീതി തിരഞ്ഞെടുക്കുക:',
    q4: 'നിങ്ങൾ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്ന പരിസ്ഥിതി ഏതാണ്?',
    q5: 'കേരളത്തിനുള്ളിൽ പഠിക്കാനാണോ അതോ പുറത്തുപോയി പഠിക്കാനാണോ ആഗ്രഹം?',
    
    // Confused options
    opt1_10: 'പത്താം ക്ലാസ്സ് വിദ്യാർത്ഥി (SSLC)',
    opt1_12: 'പ്ലസ് ടു വിദ്യാർത്ഥി (Class 12)',
    opt1_col: 'കോളേജ് ബിരുദ / ഡിപ്ലോമ വിദ്യാർത്ഥി',
    
    opt2_sci: 'ശാസ്ത്രവും സാങ്കേതികവിദ്യയും (എൻജിനീയറിങ്/മെഡിക്കൽ)',
    opt2_com: 'ബിസിനസ്സും മാനേജ്‌മെന്റും (ഫിനാൻസ്/കൊമേഴ്‌സ്)',
    opt2_art: 'ഹ്യുമാനിറ്റീസും ഫൈൻ ആർട്‌സും (സാഹിത്യം/മീഡിയ)',
    opt2_voc: 'വൊക്കേഷണൽ / നൈപുണ്യ അടിസ്ഥാനമാക്കിയുള്ള മേഖലകൾ',
    
    opt3_math: 'ഗണിതശാസ്ത്രം, അപഗ്രഥനം & പ്രോഗ്രാമിംഗ്',
    opt3_lang: 'വായന, ഭാഷകൾ & സാമൂഹിക പഠനം',
    opt3_draw: 'ക്രിയേറ്റീവ് ആർട്ട്, ഡിസൈനിംഗ് & UI/UX',
    opt3_lab: 'ശാസ്ത്രീയ ലബോറട്ടറി പരീക്ഷണങ്ങൾ',
    
    opt4_desk: 'ഓഫീസ് ഡെസ്ക് ജോലി',
    opt4_lab: 'ലബോറട്ടറി അല്ലെങ്കിൽ ഡിസൈൻ സ്റ്റുഡിയോ ജോലി',
    opt4_field: 'യാത്രകളും ഔട്ട്ഡോർ ഫീൽഡ് വർക്കുകളും',
    opt4_people: 'ആളുകളെ നേരിട്ട് സഹായിക്കലും കൗൺസിലിംഗും',
    
    opt5_kerala: 'കേരളത്തിനുള്ളിൽ മാത്രം (സർക്കാർ/സ്വകാര്യ കോളേജുകൾ)',
    opt5_outside: 'ദേശീയ / അന്തർദേശീയ സർവ്വകലാശാലകളിൽ പഠിക്കാം',
    
    // Report
    reportTitle: 'വ്യക്തിഗത കരിയർ ശുപാർശ റിപ്പോർട്ട്',
    reportSubtitle: 'തയ്യാറാക്കിയത്',
    matchedCourses: 'ശുപാർശ ചെയ്യുന്ന കോഴ്സുകൾ / ഡിഗ്രികൾ',
    keyExams: 'പ്രധാന പ്രവേശന പരീക്ഷകളും അലോട്ട്മെന്റുകളും',
    careers: 'അനുയോജ്യമായ തൊഴിലവസരങ്ങൾ',
    nextSteps: 'ശുപാർശ ചെയ്യുന്ന അടുത്ത നടപടികൾ',
    examSchedules: 'ജൂൺ മാസത്തിൽ HSCAP, CEE-KEAM, LBS തുടങ്ങിയ സിംഗിൾ വിൻഡോ ഏകജാലക പോർട്ടലുകൾ വഴി അപേക്ഷകൾ നൽകുക. ഔദ്യോഗിക വിവരങ്ങൾ കൃത്യമായി നിരീക്ഷിക്കുക.',
    restart: 'വീണ്ടും ആരംഭിക്കുക',
  }
};

export default function EducationJourneyHub({ 
  profile, 
  recommendedStream, 
  onNavigateToTab, 
  initialStage = 'dashboard',
  activeLanguage = 'EN'
}: EducationJourneyHubProps) {
  
  const isMalayalam = activeLanguage === 'ML';
  const t = lDict[isMalayalam ? 'ML' : 'EN'];

  const [selectedStage, setSelectedStage] = useState<JourneyStage>(initialStage);

  useEffect(() => {
    if (initialStage) {
      setSelectedStage(initialStage);
    }
  }, [initialStage]);
  
  // Shared local state for personalized trackers
  const [completedMilestones, setCompletedMilestones] = useState<string[]>([]);

  // Confused Decision Tree State
  const [decisionStep, setDecisionStep] = useState(1);
  const [decisionData, setDecisionData] = useState({
    stage: '',
    focus: '',
    interest: '',
    workStyle: '',
    location: '',
    budget: '',
    hostel: false
  });
  const [decisionReport, setDecisionReport] = useState<any | null>(null);
  const [isDecisionLoading, setIsDecisionLoading] = useState(false);

  // Milestones dictionary for My Journey Tracker (translated dynamically)
  const getJourneyMilestones = () => {
    if (isMalayalam) {
      return [
        { id: 'm10_1', stage: 'class10', label: 'ഹയർ സെക്കൻഡറി ഓപ്ഷനുകൾ വിലയിരുത്തുക', completed: false, desc: 'HSE, VHSE, പോളിടെക്നിക് അല്ലെങ്കിൽ ITI എന്നിവയിൽ അനുയോജ്യമായത് തിരഞ്ഞെടുക്കുക.' },
        { id: 'm10_2', stage: 'class10', label: 'സ്ട്രീം അഭിരുചി പരീക്ഷ എടുക്കുക', completed: false, desc: 'സയൻസ്, കൊമേഴ്‌സ്, അല്ലെങ്കിൽ ആർട്‌സ് എന്നിവയിൽ നിങ്ങൾക്ക് ഏറ്റവും അനുയോജ്യമായത് കണ്ടെത്തുക.' },
        { id: 'm11_1', stage: 'class11', label: 'കോർ സബ്ജക്റ്റ് ആശയങ്ങൾ വികസിപ്പിക്കുക', completed: false, desc: 'പ്ലസ് വൺ പഠനം KEAM, NEET, CUET പരീക്ഷകൾക്കുള്ള അടിത്തറയാണ്.' },
        { id: 'm11_2', stage: 'class11', label: 'ആദ്യത്തെ സാങ്കേതിക നൈപുണ്യ ബാഡ്ജ് നേടുക', completed: false, desc: 'അസാപ് (ASAP) കേരള വഴിയോ മറ്റ് ഡിജിറ്റൽ കോഴ്സുകൾ വഴിയോ രജിസ്റ്റർ ചെയ്യുക.' },
        { id: 'm12_1', stage: 'class12', label: 'CEE KEAM / NEET / CUET പരീക്ഷകൾക്ക് രജിസ്റ്റർ ചെയ്യുക', completed: false, desc: 'മാർച്ച്/ഏപ്രിൽ മാസങ്ങളിലെ ഔദ്യോഗിക വിജ്ഞാപനങ്ങൾ ശ്രദ്ധിക്കുക.' },
        { id: 'm12_2', stage: 'class12', label: 'കേന്ദ്ര/സംസ്ഥാന മെറിറ്റ് സ്കോളർഷിപ്പുകൾക്ക് അപേക്ഷിക്കുക', completed: false, desc: 'ന്യൂനപക്ഷ അല്ലെങ്കിൽ സംസ്ഥാന മെറിറ്റ് സ്കോളർഷിപ്പ് ഫോമുകൾ സമർപ്പിക്കുക.' },
        { id: 'm_col_1', stage: 'college', label: 'കോളേജ് അലോട്ട്മെന്റ് സുരക്ഷിതമാക്കുക', completed: false, desc: 'ഏകജാലക പോർട്ടലുകൾ വഴി നിങ്ങളുടെ മുൻഗണനകൾ സമർപ്പിക്കുക.' },
        { id: 'm_col_2', stage: 'college', label: 'വിദ്യാർത്ഥി പോർട്ട്ഫോളിയോ & സിവി തയ്യാറാക്കുക', completed: false, desc: 'കോളേജ് ടെക് സെല്ലുകൾ, IEEE അല്ലെങ്കിൽ കൊമേഴ്‌സ് ക്ലബ്ബുകളിൽ ചേരുക.' },
        { id: 'm_col_3', stage: 'college', label: 'ഇന്റേൺഷിപ്പ് അല്ലെങ്കിൽ ലാറ്ററൽ എൻട്രി അപേക്ഷകൾ', completed: false, desc: 'വേനൽക്കാല ഇന്റേൺഷിപ്പുകൾക്കോ ബി.ടെക് ലാറ്ററൽ എൻട്രികൾക്കോ അപേക്ഷിക്കുക.' }
      ];
    }
    return [
      { id: 'm10_1', stage: 'class10', label: 'Evaluate Higher Secondary Options', completed: false, desc: 'Decide between HSE, VHSE, Polytechnic, or ITI.' },
      { id: 'm10_2', stage: 'class10', label: 'Take Stream Aptitude Quiz', completed: false, desc: 'Find if Science, Commerce, or Arts suits you best.' },
      { id: 'm11_1', stage: 'class11', label: 'Build Core Subject Concepts', completed: false, desc: 'Class 11 builds the analytical base for KEAM/NEET/CUET.' },
      { id: 'm11_2', stage: 'class11', label: 'Earn first Tech or Soft Skill badge', completed: false, desc: 'Enroll in ASAP Kerala or digital courses.' },
      { id: 'm12_1', stage: 'class12', label: 'Register for CEE KEAM / NEET / CUET', completed: false, desc: 'Watch for notifications in March/April.' },
      { id: 'm12_2', stage: 'class12', label: 'Apply for Central/State Merit Scholarships', completed: false, desc: 'Submit minority or state merit forms.' },
      { id: 'm_col_1', stage: 'college', label: 'Secure College Admission Allotment', completed: false, desc: 'Submit option registrations on Single Window CAP.' },
      { id: 'm_col_2', stage: 'college', label: 'Build Student Portfolio & CV', completed: false, desc: 'Join college tech cells, IEEE, or commerce circles.' },
      { id: 'm_col_3', stage: 'college', label: 'Complete internship or lateral entry applications', completed: false, desc: 'Apply for summer internships or B.Tech lateral entries.' }
    ];
  };

  const journeyMilestones = getJourneyMilestones();

  // Load completed milestones from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`milestones_${profile.name || 'default'}`);
    if (saved) {
      setCompletedMilestones(JSON.parse(saved));
    }
  }, [profile.name]);

  const toggleMilestone = (id: string) => {
    let updated;
    if (completedMilestones.includes(id)) {
      updated = completedMilestones.filter(m => m !== id);
    } else {
      updated = [...completedMilestones, id];
    }
    setCompletedMilestones(updated);
    localStorage.setItem(`milestones_${profile.name || 'default'}`, JSON.stringify(updated));
  };

  // Interactive Confused Decision Tree Handler
  const handleNextDecisionStep = () => {
    if (decisionStep < 5) {
      setDecisionStep(decisionStep + 1);
    } else {
      setIsDecisionLoading(true);
      setTimeout(() => {
        const report = generateMatchingReport(decisionData);
        setDecisionReport(report);
        setIsDecisionLoading(false);
        setDecisionStep(6);
      }, 1200);
    }
  };

  const generateMatchingReport = (data: typeof decisionData) => {
    const courseMap: Record<string, string[]> = {
      'Science': isMalayalam 
        ? ['ബി.ടെക് കമ്പ്യൂട്ടർ സയൻസ്', 'ബി.എസ്.സി അലൈഡ് ഹെൽത്ത് സയൻസ്', 'ബി.എസ്.സി കൃഷി (KAU)', 'ബി.ഫാം'] 
        : ['B.Tech Computer Science', 'B.Sc Allied Health Sciences', 'B.Sc Agriculture (KAU)', 'B.Pharm'],
      'Commerce': isMalayalam 
        ? ['ബി.കോം ഫിനാൻസ് & ടാക്സേഷൻ', 'ബി.ബി.എ ലോജിസ്റ്റിക്സ്', 'ചാർട്ടേഡ് അക്കൗണ്ടൻസി (CA)', 'ബി.എം.എസ് ബിസിനസ് അനലിറ്റിക്സ്']
        : ['B.Com Finance & Taxation', 'BBA Logistics & Supply Chain', 'Chartered Accountancy (CA)', 'BMS Business Analytics'],
      'Arts': isMalayalam 
        ? ['ഇന്റഗ്രേറ്റഡ് 5-ഇയർ ബി.എ. എൽ.എൽ.ബി', 'ബി.എ. സൈക്കോളജി', 'ബി.ഡെസ്. ഗ്രാഫിക് ഡിസൈൻ', 'ബി.എ. ജേണലിസം']
        : ['Integrated 5-Yr B.A. LLB', 'B.A. Psychology & Behavioral Science', 'B.Des. Graphic Design', 'B.A. Journalism & Media'],
      'Vocational': isMalayalam 
        ? ['ബി.വോക് സൈബർ സെക്യൂരിറ്റി', 'സിവിൽ ഡിപ്ലോമ', 'അസാപ് അഡ്വാൻസ്ഡ് സ്കിൽ സർട്ടിഫിക്കറ്റ്']
        : ['B.Voc Cyber Security', 'Polytechnic Civil Diploma', 'ASAP Advanced Skill Certificate']
    };

    const selectedStream = data.focus || 'Science';
    const suggestedCourses = courseMap[selectedStream] || courseMap['Science'];

    const suitableCareers = selectedStream === 'Science' 
      ? (isMalayalam ? ['സോഫ്റ്റ്‌വെയർ എഞ്ചിനീയർ', 'ക്ലിനിക്കൽ അനലിസ്റ്റ്', 'അഗ്രികൾച്ചറൽ ഓഫീസർ', 'ക്ലൗഡ് സ്പെഷ്യലിസ്റ്റ്'] : ['Software Engineer', 'Clinical Analyst', 'Agricultural Officer', 'Cloud Specialist'])
      : selectedStream === 'Commerce'
      ? (isMalayalam ? ['കോർപ്പറേറ്റ് ഓഡിറ്റർ', 'ബിസിനസ് അനലിസ്റ്റ്', 'ലോജിസ്റ്റിക്സ് കൺസൾട്ടന്റ്', 'ഇൻവെസ്റ്റ്മെന്റ് ബാങ്കർ'] : ['Corporate Auditor', 'Business Analyst', 'Logistics Consultant', 'Investment Banker'])
      : (isMalayalam ? ['അഡ്വക്കേറ്റ്', 'കൗൺസിലർ', 'UI/UX ഡിസൈനർ', 'മീഡിയ എഡിറ്റർ'] : ['Legal Advocate', 'Public Counselor', 'UI/UX Designer', 'Mass Media Editor']);

    return {
      title: t.reportTitle,
      studentName: profile.name || (isMalayalam ? 'വിദ്യാർത്ഥി' : 'Aspiring Student'),
      stage: data.stage === 'class10' 
        ? (isMalayalam ? 'പത്താം ക്ലാസ്സ് വിദ്യാർത്ഥി' : 'Class 10 Student') 
        : data.stage === 'class12' 
        ? (isMalayalam ? 'പ്ലസ് ടു വിദ്യാർത്ഥി' : 'Plus Two Student') 
        : (isMalayalam ? 'കോളേജ് വിദ്യാർത്ഥി' : 'College Student'),
      primaryStream: selectedStream,
      matchedCourses: suggestedCourses,
      keyExams: data.stage === 'class10' 
        ? (isMalayalam ? ['HSCAP ഹയർ സെക്കൻഡറി സിംഗിൾ വിൻഡോ', 'അസാപ് സ്കിൽ കോഴ്സുകൾ'] : ['HSE Board Allotment (Single Window)', 'ASAP Skill Bootcamps']) 
        : (isMalayalam ? ['കേരള KEAM എൻട്രൻസ് പരീക്ഷ', 'CUET UG സെൻട്രൽ യൂണിവേഴ്സിറ്റികൾ', 'LBS പാരാമെഡിക്കൽ എൻട്രൻസ്'] : ['CEE KEAM Kerala', 'CUET UG Central Universities', 'LBS Allied Medical Entrance']),
      suitableCareers: suitableCareers,
      nextActionStep: isMalayalam 
        ? 'ജൂൺ മാസത്തിൽ കേരള ഏകജാലക അലോട്ട്മെന്റ് പോർട്ടലുകളിൽ (HSCAP / CEE-CAP) രജിസ്റ്റർ ചെയ്യുക. അതോടൊപ്പം അസാപ് കേരളയുടെ സൗജന്യ ഡിജിറ്റൽ കോഴ്സുകളിൽ പ്രവേശനം നേടുക.'
        : 'Register on the Kerala single-window allotment portals (HSCAP / CEE-CAP) during June. Simultaneously enroll in free digital literacy programs on ASAP Kerala.'
    };
  };

  const getStageList = () => {
    return [
      { id: 'dashboard', label: isMalayalam ? 'യാത്രാ ട്രാക്കർ' : 'My Journey Map', desc: isMalayalam ? 'നാഴികക്കല്ലുകൾ' : 'Step-by-Step Milestones', icon: Compass, bg: 'hover:border-indigo-500/50' },
      { id: 'explore_degrees', label: isMalayalam ? 'ഡിഗ്രി ഡയറക്ടറി' : 'Explore Degrees', desc: isMalayalam ? 'കോളേജുകളും കരിയറും' : 'Courses & Colleges', icon: Map, bg: 'hover:border-cyan-500/50' },
      { id: 'kerala_map', label: isMalayalam ? 'മാപ്പ് എക്സ്പ്ലോറർ' : 'Kerala Map Explorer', desc: isMalayalam ? 'പ്രാദേശിക കോളേജുകൾ' : 'Spatial College Search', icon: Globe, bg: 'hover:border-teal-500/50' },
      { id: 'class10', label: isMalayalam ? 'പത്താം ക്ലാസ്സ്' : 'Class 10 Student', desc: isMalayalam ? 'സ്ട്രീം തിരഞ്ഞെടുക്കൽ' : 'SSLC Stream Selection', icon: BookOpen, bg: 'hover:border-blue-500/50' },
      { id: 'class11', label: isMalayalam ? 'പ്ലസ് വൺ' : 'Class 11 Student', desc: isMalayalam ? 'സ്കിൽ ട്രാക്കർ' : 'Skills & Study Planner', icon: Cpu, bg: 'hover:border-indigo-500/50' },
      { id: 'class12', label: isMalayalam ? 'പ്ലസ് ടു' : 'Class 12 Plus Two', desc: isMalayalam ? 'ബിരുദ അഡ്മിഷൻ' : 'Degree & College Hub', icon: GraduationCap, bg: 'hover:border-emerald-500/50' },
      { id: 'iti', label: isMalayalam ? 'ITI ഹബ്' : 'ITI Hub', desc: isMalayalam ? 'ലാറ്ററൽ എൻട്രികൾ' : 'Trades & Placement', icon: Wrench, bg: 'hover:border-amber-500/50' },
      { id: 'polytechnic', label: isMalayalam ? 'പോളിടെക്നിക്' : 'Polytechnic Student', desc: isMalayalam ? 'എൻജിനീയറിങ് പാത' : 'Diploma Pathways', icon: Zap, bg: 'hover:border-orange-500/50' },
      { id: 'undergrad', label: isMalayalam ? 'ബിരുദം (UG)' : 'Undergraduate', desc: isMalayalam ? 'തൊഴിലവസരങ്ങൾ' : 'Internships & Careers', icon: Briefcase, bg: 'hover:border-purple-500/50' },
      { id: 'postgrad', label: isMalayalam ? 'ബിരുദാനന്തര ബിരുദം' : 'Postgraduate', desc: isMalayalam ? 'ഗവേഷണം' : 'Research & Academia', icon: Layers, bg: 'hover:border-rose-500/50' },
      { id: 'confused', label: isMalayalam ? 'സംശയമുണ്ടോ?' : '🤔 Confused? Start', desc: isMalayalam ? 'ഇവിടെ തുടങ്ങാം' : 'Aptitude Matcher AI', icon: HelpCircle, bg: 'hover:border-cyan-500/50' }
    ];
  };

  const stageList = getStageList();

  return (
    <div className="space-y-8 font-sans pb-10">
      
      {/* HUB HEADER & STAGE INDICATOR */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white rounded-3xl p-6 md:p-8 border border-indigo-950 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider border border-indigo-500/20">
            <Sparkles className="w-3 h-3 animate-pulse" />
            {t.heroTag}
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight font-sans">
            {t.heroTitle}
          </h1>
          <p className="text-slate-300 text-xs md:text-sm max-w-3xl leading-relaxed">
            {t.heroDesc}
          </p>
        </div>

        {/* STAGE SELECTOR BUTTON CARDS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-3 pt-6 border-t border-slate-800/60 mt-6">
          {stageList.map((stg) => {
            const Icon = stg.icon;
            const isSelected = selectedStage === stg.id;
            return (
              <button
                key={stg.id}
                onClick={() => setSelectedStage(stg.id as JourneyStage)}
                className={`p-3 text-left rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-24 ${
                  isSelected 
                    ? 'bg-indigo-650 text-white border-indigo-600 shadow-lg' 
                    : 'bg-slate-900/40 border-slate-800 text-slate-300 ' + stg.bg
                }`}
              >
                <div className="flex justify-between items-start w-full">
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-indigo-400'}`} />
                  {isSelected && <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" />}
                </div>
                <div>
                  <h4 className="text-[11px] font-black tracking-tight leading-tight block">{stg.label}</h4>
                  <p className={`text-[9px] mt-0.5 font-bold ${isSelected ? 'text-indigo-100' : 'text-slate-400'} truncate`}>{stg.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* RENDER ACTIVE STAGE SCREEN */}
      <div className="bg-slate-50 dark:bg-slate-900/10 p-1 rounded-3xl min-h-[500px]">
        <AnimatePresence mode="wait">
          
          {/* CONSOLIDATED DIRECTORY: EXPLORE DEGREES */}
          {selectedStage === 'explore_degrees' && (
            <motion.div key="explore_degrees" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <ExplorePage recommendedStream={recommendedStream} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* CONSOLIDATED DIRECTORY: KERALA SPATIAL MAP DIRECTORY */}
          {selectedStage === 'kerala_map' && (
            <motion.div key="kerala_map" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <KeralaExplorerPage activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: MY JOURNEY DASHBOARD */}
          {selectedStage === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200 dark:border-slate-850 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 text-indigo-600">
                  <Compass className="w-5 h-5 font-bold" />
                  <h3 className="text-lg font-black tracking-tight dark:text-white">{t.personalizedMap}</h3>
                </div>
                <p className="text-slate-650 dark:text-slate-400 text-xs leading-relaxed">
                  {t.personalizedMapDesc}
                </p>
                
                {/* PROGRESS BAR */}
                <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-150 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <h5 className="text-xs font-black text-slate-800 dark:text-white">{t.overallProgress}</h5>
                    <p className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase mt-0.5">{t.completedMilestones}: {completedMilestones.length} / {journeyMilestones.length}</p>
                  </div>
                  <div className="w-full md:w-2/3 bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full transition-all duration-500" 
                      style={{ width: `${(completedMilestones.length / journeyMilestones.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* TIMELINE LIST */}
              <div className="space-y-4">
                {journeyMilestones.map((m) => {
                  const isDone = completedMilestones.includes(m.id);
                  return (
                    <div 
                      key={m.id} 
                      className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                        isDone 
                          ? 'bg-indigo-500/5 dark:bg-indigo-550/5 border-indigo-200 dark:border-indigo-900/60' 
                          : 'bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-850 hover:border-slate-350'
                      }`}
                    >
                      <button 
                        onClick={() => toggleMilestone(m.id)}
                        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border cursor-pointer mt-0.5 transition-all ${
                          isDone 
                            ? 'bg-indigo-600 border-indigo-600 text-white' 
                            : 'border-slate-300 dark:border-slate-700 hover:border-indigo-500 bg-white dark:bg-slate-950'
                        }`}
                      >
                        {isDone && <CheckCircle className="w-4 h-4" />}
                      </button>
                      <div className="space-y-1">
                        <span className="text-[9px] font-black bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-full uppercase tracking-wider block w-max">
                          {m.stage === 'class10' 
                            ? (isMalayalam ? 'പത്താം ക്ലാസ്സ് നാഴികക്കല്ല്' : 'Class 10 Milestone') 
                            : m.stage === 'class11' 
                            ? (isMalayalam ? 'പ്ലസ് വൺ നാഴികക്കല്ല്' : 'Class 11 Milestone') 
                            : m.stage === 'class12' 
                            ? (isMalayalam ? 'പ്ലസ് ടു നാഴികക്കല്ല്' : 'Class 12 Milestone') 
                            : (isMalayalam ? 'കോളേജ് / കരിയർ' : 'College / Career')}
                        </span>
                        <h4 className={`text-sm font-black tracking-tight ${isDone ? 'text-slate-400 line-through' : 'text-slate-850 dark:text-white'}`}>
                          {m.label}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STAGE: CLASS 10 STUDENT */}
          {selectedStage === 'class10' && (
            <motion.div key="class10" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <Class10StudentHub profile={profile} recommendedStream={recommendedStream} onNavigateToTab={onNavigateToTab} onNavigateToStage={setSelectedStage} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: CLASS 11 STUDENT */}
          {selectedStage === 'class11' && (
            <motion.div key="class11" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <Class11StudentHub profile={profile} onNavigateToTab={onNavigateToTab} onNavigateToStage={setSelectedStage} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: CLASS 12 PLUS TWO */}
          {selectedStage === 'class12' && (
            <motion.div key="class12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Class12StudentHub profile={profile} recommendedStream={recommendedStream} onNavigateToTab={onNavigateToTab} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: ITI HUB */}
          {selectedStage === 'iti' && (
            <motion.div key="iti" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <ITIStudentHub profile={profile} onNavigateToTab={onNavigateToTab} onNavigateToStage={setSelectedStage} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: POLYTECHNIC */}
          {selectedStage === 'polytechnic' && (
            <motion.div key="polytechnic" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <PolytechnicStudentHub profile={profile} onNavigateToTab={onNavigateToTab} onNavigateToStage={setSelectedStage} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: UNDERGRADUATE */}
          {selectedStage === 'undergrad' && (
            <motion.div key="undergrad" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <UndergraduateStudentHub profile={profile} onNavigateToTab={onNavigateToTab} onNavigateToStage={setSelectedStage} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: POSTGRADUATE */}
          {selectedStage === 'postgrad' && (
            <motion.div key="postgrad" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <PostgraduateStudentHub profile={profile} onNavigateToTab={onNavigateToTab} onNavigateToStage={setSelectedStage} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: PARENT */}
          {selectedStage === 'parent' && (
            <motion.div key="parent" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <ParentPortal profile={profile} onNavigateToTab={onNavigateToTab} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: COUNSELOR */}
          {selectedStage === 'counselor' && (
            <motion.div key="counselor" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <CounselorPortal profile={profile} activeLanguage={activeLanguage} />
            </motion.div>
          )}

          {/* STAGE: 🤔 CONFUSED? START HERE (SIGNATURE MATCHING PORTAL) */}
          {selectedStage === 'confused' && (
            <motion.div 
              key="confused"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200 dark:border-slate-850 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 text-cyan-600">
                  <HelpCircle className="w-5 h-5 font-bold" />
                  <h3 className="text-lg font-black tracking-tight dark:text-white">
                    {isMalayalam ? '🤔 കരിയർ ഉപദേശക കേന്ദ്രം: സംശയമുണ്ടോ? ഇവിടെ തുടങ്ങാം!' : '🤔 Guidance Centre: Confused? Start Here!'}
                  </h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed font-medium">
                  {isMalayalam 
                    ? 'തുടങ്ങാൻ ഭയപ്പെടേണ്ടതില്ല. ഈ ലളിതമായ ചോദ്യങ്ങൾക്ക് മറുപടി നൽകുന്നതിലൂടെ കോമ്പസ്സ് AI നിങ്ങളുടെ താൽപ്പര്യങ്ങളുമായി പൊരുത്തപ്പെടുന്ന ഒരു മികച്ച റിപ്പോർട്ട് തയ്യാറാക്കും.'
                    : 'Don\'t worry if you don\'t know what to do next. Answering this simple, step-by-step decision pathway helps Compass AI construct a highly personalized career report matching your style!'}
                </p>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200 dark:border-slate-850 p-6 shadow-sm max-w-2xl mx-auto space-y-6">
                
                {/* PROGRESS COUNTER */}
                {decisionStep <= 5 && (
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-wider">{t.step} {decisionStep} {t.of} 5</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <div key={s} className={`w-6 h-1.5 rounded-full ${decisionStep >= s ? 'bg-indigo-650' : 'bg-slate-200 dark:bg-slate-800'}`} />
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 1: Current Stage */}
                {decisionStep === 1 && (
                  <div className="space-y-4 font-sans">
                    <h4 className="text-sm font-black text-slate-800 dark:text-white">{t.q1}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'class10', label: t.opt1_10 },
                        { id: 'class12', label: t.opt1_12 },
                        { id: 'college', label: t.opt1_col }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setDecisionData({ ...decisionData, stage: opt.id });
                            handleNextDecisionStep();
                          }}
                          className={`p-4 text-left border rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                            decisionData.stage === opt.id 
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' 
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: Stream Focus */}
                {decisionStep === 2 && (
                  <div className="space-y-4 font-sans">
                    <h4 className="text-sm font-black text-slate-800 dark:text-white">{t.q2}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'Science', label: t.opt2_sci },
                        { id: 'Commerce', label: t.opt2_com },
                        { id: 'Arts', label: t.opt2_art },
                        { id: 'Vocational', label: t.opt2_voc }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setDecisionData({ ...decisionData, focus: opt.id });
                            handleNextDecisionStep();
                          }}
                          className={`p-4 text-left border rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                            decisionData.focus === opt.id 
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' 
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 3: Favorite Subject */}
                {decisionStep === 3 && (
                  <div className="space-y-4 font-sans">
                    <h4 className="text-sm font-black text-slate-800 dark:text-white">{t.q3}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'math', label: t.opt3_math },
                        { id: 'languages', label: t.opt3_lang },
                        { id: 'creative', label: t.opt3_draw },
                        { id: 'experiments', label: t.opt3_lab }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setDecisionData({ ...decisionData, interest: opt.id });
                            handleNextDecisionStep();
                          }}
                          className={`p-4 text-left border rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                            decisionData.interest === opt.id 
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' 
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 4: Work Style */}
                {decisionStep === 4 && (
                  <div className="space-y-4 font-sans">
                    <h4 className="text-sm font-black text-slate-800 dark:text-white">{t.q4}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'desk', label: t.opt4_desk },
                        { id: 'studio', label: t.opt4_lab },
                        { id: 'field', label: t.opt4_field },
                        { id: 'people', label: t.opt4_people }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setDecisionData({ ...decisionData, workStyle: opt.id });
                            handleNextDecisionStep();
                          }}
                          className={`p-4 text-left border rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                            decisionData.workStyle === opt.id 
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' 
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 5: Location */}
                {decisionStep === 5 && (
                  <div className="space-y-4 font-sans">
                    <h4 className="text-sm font-black text-slate-800 dark:text-white">{t.q5}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'kerala', label: t.opt5_kerala },
                        { id: 'outside', label: t.opt5_outside }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setDecisionData({ ...decisionData, location: opt.id });
                            handleNextDecisionStep();
                          }}
                          className={`p-4 text-left border rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                            decisionData.location === opt.id 
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' 
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* ANALYZING STATE */}
                {isDecisionLoading && (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-xs text-indigo-400 font-bold uppercase tracking-wider animate-pulse">{t.calculating}</p>
                  </div>
                )}

                {/* STEP 6: MATCHER REPORT VIEW */}
                {decisionStep === 6 && decisionReport && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="space-y-6"
                  >
                    <div className="p-5 bg-indigo-50 dark:bg-indigo-950/20 rounded-2xl border border-indigo-100 dark:border-indigo-900/40 text-center space-y-1">
                      <div className="w-12 h-12 bg-indigo-500/10 text-indigo-500 rounded-full flex items-center justify-center text-xl mx-auto mb-2">🎓</div>
                      <h4 className="text-md font-extrabold text-indigo-900 dark:text-indigo-400 leading-snug">{decisionReport.title}</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider pt-1">{t.reportSubtitle} {decisionReport.studentName}</p>
                    </div>

                    <div className="space-y-4">
                      {/* Course matches */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider">{t.matchedCourses}</span>
                        <div className="flex flex-wrap gap-2">
                          {decisionReport.matchedCourses.map((course: string, idx: number) => (
                            <span key={idx} className="px-3.5 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 rounded-xl">
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Entrance Exams list */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider">{t.keyExams}</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {decisionReport.keyExams.map((exam: string, idx: number) => (
                            <div key={idx} className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center gap-2.5">
                              <span className="w-2 h-2 bg-cyan-500 rounded-full shrink-0" />
                              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{exam}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Career Placements */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider">{t.careers}</span>
                        <div className="flex flex-wrap gap-2">
                          {decisionReport.suitableCareers.map((car: string, idx: number) => (
                            <span key={idx} className="px-3.5 py-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold rounded-xl">
                              {car}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action plan steps */}
                      <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-xl space-y-1.5">
                        <span className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">{t.nextSteps}</span>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
                          {decisionReport.nextActionStep}
                        </p>
                        <span className="text-[10px] text-slate-400 font-bold block pt-1 leading-relaxed">
                          ⚠️ {t.examSchedules}
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-850">
                      <button
                        onClick={() => {
                          setDecisionStep(1);
                          setDecisionReport(null);
                        }}
                        className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all uppercase tracking-wider cursor-pointer shadow-md shadow-indigo-600/10"
                      >
                        {t.restart}
                      </button>
                    </div>

                  </motion.div>
                )}

                {/* Back / Next actions bar during progress */}
                {decisionStep > 1 && decisionStep <= 5 && (
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-850">
                    <button
                      onClick={() => setDecisionStep(decisionStep - 1)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition-all border border-transparent dark:border-slate-700"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      {t.back}
                    </button>
                  </div>
                )}

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
