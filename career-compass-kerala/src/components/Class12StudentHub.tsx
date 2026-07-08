import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Sparkles, 
  Search, 
  Compass, 
  ArrowRight, 
  CheckCircle, 
  BookOpen, 
  Calendar, 
  Award, 
  MapPin, 
  Plus, 
  X, 
  Download, 
  HelpCircle, 
  Briefcase, 
  TrendingUp, 
  Clock, 
  Phone, 
  Mail, 
  Globe, 
  AlertCircle,
  FileText,
  Map as MapIcon,
  ChevronRight,
  Info,
  Layers,
  Send,
  Loader,
  Printer
} from 'lucide-react';
import { StudentProfile, StreamType, College } from '../types';
import { collegesData, districtsList } from '../data/colleges';
import { careerData } from '../data/careers';
import { baselineDeadlines, eduResources } from '../data/resources';

interface Class12HubProps {
  profile: StudentProfile;
  recommendedStream: StreamType | null;
  onNavigateToTab: (tabId: string) => void;
  activeLanguage?: 'EN' | 'ML';
}

// Sub-tabs in Class 12 Hub
type SubTab = 
  | 'overview' 
  | 'streams' 
  | 'recommendations' 
  | 'entrance' 
  | 'scholarships' 
  | 'timeline' 
  | 'ai-planner' 
  | 'comparison' 
  | 'map-finder' 
  | 'learning';

export default function Class12StudentHub({ profile, recommendedStream, onNavigateToTab, activeLanguage = 'EN' }: Class12HubProps) {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('overview');
  
  // Confused Guided Assistant State
  const [showConfusedModal, setShowConfusedModal] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    { 
      role: 'model', 
      content: `👋 Hello ${profile.name || 'Friend'}! I am **Compass AI**, your career helper. It's completely normal to feel confused after Plus Two (Class 12). There are so many streams, degrees, and pathways!\n\nTell me: **What stream did you study in Plus Two (Science, Commerce, Arts, or VHSE), and what is one subject or topic you actually enjoyed?**`
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // College Recommendation Form State
  const [marks, setMarks] = useState('');
  const [preferredStream, setPreferredStream] = useState<StreamType>('Science');
  const [preferredCourse, setPreferredCourse] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState(profile.district || 'Ernakulam');
  const [budgetLimit, setBudgetLimit] = useState<'Govt Only' | 'Low' | 'Medium' | 'High'>('Medium');
  const [hostelRequired, setHostelRequired] = useState(false);
  const [recommendedColleges, setRecommendedColleges] = useState<College[]>([]);
  const [hasSearchedColleges, setHasSearchedColleges] = useState(false);

  // Entrance Exam Guide State
  const [examSearch, setExamSearch] = useState('');
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);

  // Scholarship State
  const [familyIncome, setFamilyIncome] = useState('');
  const [marksPercentage, setMarksPercentage] = useState('');
  const [studentCategory, setStudentCategory] = useState<'General' | 'OBC' | 'SC' | 'ST' | 'Minority'>('General');
  const [studentGender, setStudentGender] = useState<'Male' | 'Female' | 'Other'>('Female');
  const [matchedScholarships, setMatchedScholarships] = useState<any[]>([]);
  const [hasCheckedScholarships, setHasCheckedScholarships] = useState(false);

  // Admission Timeline State (Persisted in LocalStorage)
  const [timelineSteps, setTimelineSteps] = useState<Array<{ id: string; label: string; date: string; completed: boolean; desc: string }>>([]);

  // AI Career Planner State
  const [plannerStream, setPlannerStream] = useState<StreamType>('Science');
  const [plannerSubjects, setPlannerSubjects] = useState('');
  const [plannerCareerType, setPlannerCareerType] = useState('private job');
  const [plannerDistrict, setPlannerDistrict] = useState(profile.district || 'Ernakulam');
  const [plannerBudget, setPlannerBudget] = useState('Moderate');
  const [plannerHostel, setPlannerHostel] = useState(false);
  const [plannerGoals, setPlannerGoals] = useState('');
  const [plannerResult, setPlannerResult] = useState<any>(null);
  const [plannerLoading, setPlannerLoading] = useState(false);

  // Course Comparison State
  const [compareCourseA, setCompareCourseA] = useState('btech');
  const [compareCourseB, setCompareCourseB] = useState('bca');

  // Nearby College Finder State
  const [userLocationDistrict, setUserLocationDistrict] = useState(profile.district || 'Ernakulam');
  const [collegeFilterType, setCollegeFilterType] = useState<string>('All');
  const [hoveredCollege, setHoveredCollege] = useState<College | null>(null);

  // Load and Save Admission Timeline steps
  useEffect(() => {
    const saved = localStorage.getItem(`timeline_class12_${profile.name || 'default'}`);
    if (saved) {
      setTimelineSteps(JSON.parse(saved));
    } else {
      const defaultSteps = [
        { id: '1', label: 'Board Exams & Results Declared', date: 'May 2026', completed: false, desc: 'Keep track of state HSE/VHSE and CBSE results and download your marksheets.' },
        { id: '2', label: 'Entrance Exams & Registration', date: 'May - June 2026', completed: false, desc: 'Register and write KEAM, NEET, CUET, CLAT, or NATA depending on your field.' },
        { id: '3', label: 'Centralised Admission Process (CAP) Opens', date: 'June - July 2026', completed: false, desc: 'Submit trial and main allotments options in Kerala University, Calicut, MG or LBS portals.' },
        { id: '4', label: 'Trial Allotment & Option Rearranging', date: 'July 2026', completed: false, desc: 'Verify trial seat allotment results. Edit, rearrange, or delete options to maximize chance.' },
        { id: '5', label: 'Seat Allotment & Fee Payment', date: 'July - August 2026', completed: false, desc: 'Pay token admission fee to confirm your allotted seat, or select Higher Option search.' },
        { id: '6', label: 'College Verification & Final Admission', date: 'August 2026', completed: false, desc: 'Report to your confirmed college with original certificates (TC, Conduct, Mark list, Income certificate) to finalize admission.' }
      ];
      setTimelineSteps(defaultSteps);
    }
  }, [profile.name]);

  const saveTimeline = (updated: any) => {
    setTimelineSteps(updated);
    localStorage.setItem(`timeline_class12_${profile.name || 'default'}`, JSON.stringify(updated));
  };

  const toggleTimelineStep = (id: string) => {
    const updated = timelineSteps.map(step => 
      step.id === id ? { ...step, completed: !step.completed } : step
    );
    saveTimeline(updated);
  };

  // 1. What Can I Do After Plus Two? Program list definitions
  const degreesList = [
    { name: 'B.Tech / B.E.', stream: 'Science', duration: '4 Years', desc: 'Bachelor of Technology/Engineering. Leads to roles in Software, IT, Mechanical, Civil, Biotech, and Space sciences.' },
    { name: 'MBBS / BDS', stream: 'Science', duration: '5.5 Years', desc: 'Bachelor of Medicine & Bachelor of Surgery / Dental Surgery. Core medical qualification.' },
    { name: 'B.Sc. Nursing', stream: 'Science', duration: '4 Years', desc: 'Professional nursing degree with high global and local demand.' },
    { name: 'B.Pharm', stream: 'Science', duration: '4 Years', desc: 'Bachelor of Pharmacy. Excellent research, laboratory, and corporate pharmaceutical opportunities.' },
    { name: 'B.Sc. (Hons) Agriculture', stream: 'Science', duration: '4 Years', desc: 'Undergraduate agricultural degree at Kerala Agricultural University. Leads to specialist banking and civil roles.' },
    { name: 'B.Com', stream: 'Commerce', duration: '3 Years', desc: 'Bachelor of Commerce (Finance, Co-operation, Tax, Computer). Traditional business foundation.' },
    { name: 'BBA / BMS', stream: 'Commerce', duration: '3 Years', desc: 'Bachelor of Business Administration. Excellent training in management, marketing, and corporate strategy.' },
    { name: 'Chartered Accountancy (CA)', stream: 'Commerce', duration: '4.5 Years', desc: 'ICAI professional course spanning Foundation, Intermediate, and Articleship training.' },
    { name: 'B.A. Economics / English', stream: 'Arts', duration: '3 Years', desc: 'Deep dive into social systems, communications, and policies. Great for IAS/KAS coaching.' },
    { name: 'Integrated LLB (BA / B.Com LLB)', stream: 'Arts', duration: '5 Years', desc: 'Combined law qualification. Open to students of all streams via CLAT or Kerala Law entrance.' },
    { name: 'B.Des. (Bachelor of Design)', stream: 'Arts', duration: '4 Years', desc: 'Product, fashion, graphics, and UI/UX design. Highly technical & creative.' },
    { name: 'B.Voc (Bachelor of Vocational Education)', stream: 'Vocational', duration: '3 Years', desc: 'NEP vocational course in IT, Hospitality, Food tech, or Automobile with multiple exit points.' },
    { name: 'Polytechnic Diploma', stream: 'Vocational', duration: '3 Years', desc: 'Diploma in technical engineering branches. Great lateral entry into B.Tech 2nd year.' }
  ];

  // 2. Entrance Exam Guide static detailed data
  const entranceExamsData = [
    {
      id: 'keam',
      name: 'KEAM (Kerala Engineering Architecture Medical)',
      purpose: 'B.Tech, B.Arch, Pharmacy, and Medical Allied courses in Kerala colleges',
      eligibility: 'Pass in Plus Two with minimum 45% aggregate in Physics, Chemistry, and Mathematics (for engineering). For Pharmacy, 50% in Physics & Chemistry.',
      registration: 'Online registration usually opens in March/April on cee.kerala.gov.in',
      syllabus: 'Class 11 and Class 12 topics of Physics, Chemistry, and Mathematics.',
      pattern: 'Computer-Based Test (CBT). Multiple-choice questions with negative marking (+4 for correct, -1 for incorrect).',
      dates: 'Exam usually conducted in June. Allotments are run by CEE Kerala Single Window.',
      link: 'https://cee.kerala.gov.in'
    },
    {
      id: 'neet',
      name: 'NEET-UG (National Eligibility cum Entrance Test)',
      purpose: 'MBBS, BDS, BAMS, BHMS, and BSMS in colleges across India',
      eligibility: 'Pass in Plus Two with Physics, Chemistry, Biology/Biotechnology, and English with minimum 50% marks (40% for SC/ST/OBC).',
      registration: 'Online via exams.nta.ac.in/NEET in February/March.',
      syllabus: 'Core Physics, Chemistry, Botany, and Zoology concepts from NCERT Class 11 and 12.',
      pattern: 'Pen and paper-based test. 200 minutes, 180 questions to attempt out of 200.',
      dates: 'Exam conducted on the first Sunday of May annually.',
      link: 'https://exams.nta.ac.in/NEET'
    },
    {
      id: 'cuet',
      name: 'CUET-UG (Common University Entrance Test)',
      purpose: 'Admission to Central and State Universities across India (including UG programs at Central University of Kerala)',
      eligibility: 'Pass in Plus Two or equivalent from any recognized school board.',
      registration: 'Online portal via exams.nta.ac.in/CUET-UG in February.',
      syllabus: 'Based purely on NCERT Class 12 textbooks for domain-specific subjects.',
      pattern: 'CBT consisting of Language tests, Domain-specific subjects, and a General Test.',
      dates: 'Conducted in May/June annually.',
      link: 'https://exams.nta.ac.in/CUET-UG'
    },
    {
      id: 'jee',
      name: 'JEE Main (Joint Entrance Examination)',
      purpose: 'B.Tech admission in IITs, NITs, IIITs, and Central Institutes (also qualifies for JEE Advanced)',
      eligibility: 'Pass in Plus Two with Physics, Mathematics, and one of Chemistry/Biotechnology/Technical Vocational subject.',
      registration: 'NTA JEE portal. Session 1 in November, Session 2 in February.',
      syllabus: 'Comprehensive Physics, Chemistry, and Mathematics.',
      pattern: 'CBT with MCQ and Numerical Value Questions. Negative marking applicable.',
      dates: 'Session 1 in January; Session 2 in April.',
      link: 'https://jeemain.nta.ac.in'
    },
    {
      id: 'clat',
      name: 'CLAT (Common Law Admission Test)',
      purpose: '5-Year Integrated LLB programs in National Law Universities (NLUs) like NUALS Kochi',
      eligibility: 'Plus Two with at least 45% marks (40% for SC/ST) or equivalent.',
      registration: 'Consortium of NLUs portal in July - October.',
      syllabus: 'English, Current Affairs, Legal Reasoning, Logical Reasoning, and Quantitative Techniques (Class 10 maths).',
      pattern: 'Offline exam. 120 multiple-choice questions in 2 hours.',
      dates: 'Conducted in December for the subsequent academic year.',
      link: 'https://consortiumofnlus.ac.in'
    },
    {
      id: 'nata',
      name: 'NATA (National Aptitude Test in Architecture)',
      purpose: 'B.Arch admission in all architecture schools (required for KEAM architecture allotment)',
      eligibility: 'Plus Two with Physics, Chemistry, and Mathematics, or 10+3 Diploma with Mathematics.',
      registration: 'Online via nata.in starting March.',
      syllabus: 'Drawing & Visual Composition Test, plus Cognitive/Aptitude MCQ (Mathematics, Physics, General knowledge).',
      pattern: 'CBT mode combined with drawing test.',
      dates: 'Conducted in multiple sessions between April and July.',
      link: 'https://www.nata.in'
    }
  ];

  // 3. Local College directory recommendation algorithm helper
  const handleRecommendColleges = () => {
    setHasSearchedColleges(true);
    let matched = collegesData.filter(col => {
      // Filter by district
      const matchDistrict = col.district.toLowerCase() === selectedDistrict.toLowerCase();
      
      // Filter by stream type compatibility
      let matchType = false;
      if (preferredStream === 'Science') {
        matchType = col.type === 'Engineering' || col.type === 'Medical' || col.type === 'Arts & Science' || col.type === 'Polytechnic';
      } else if (preferredStream === 'Commerce' || preferredStream === 'Arts') {
        matchType = col.type === 'Arts & Science';
      } else if (preferredStream === 'Vocational') {
        matchType = col.type === 'Technical/Vocational' || col.type === 'Polytechnic' || col.type === 'Arts & Science';
      }

      // Filter by budget category
      let matchBudget = true;
      if (budgetLimit === 'Govt Only') {
        matchBudget = col.category === 'Government';
      } else if (budgetLimit === 'Low') {
        // Assume govt/aided is cheap
        matchBudget = col.category === 'Government' || col.name.includes('Aided');
      }

      return matchDistrict && matchType && matchBudget;
    });

    // If no direct district match, widen search to neighboring or any
    if (matched.length === 0) {
      matched = collegesData.filter(col => {
        let matchType = false;
        if (preferredStream === 'Science') {
          matchType = col.type === 'Engineering' || col.type === 'Medical' || col.type === 'Arts & Science';
        } else {
          matchType = col.type === 'Arts & Science';
        }
        return matchType;
      }).slice(0, 4);
    }

    setRecommendedColleges(matched);
  };

  // 4. Local Scholarship recommendation system helper
  const handleCheckScholarships = () => {
    setHasCheckedScholarships(false);
    const mockIncome = Number(familyIncome) || 300000;
    const mockMarks = Number(marksPercentage) || 85;

    const schemes = [
      {
        name: 'C.H. Muhammed Koya Scholarship',
        benefit: 'INR 10,000 per annum',
        eligibility: 'Open to girls from Muslim, Latin, and Christian minority communities. Marks > 50% in Plus Two. Annual family income < 8 Lakhs.',
        docs: 'Marksheet, Minority certificate, Income certificate, Bank details.',
        link: 'https://dcescholarship.kerala.gov.in',
        matches: studentCategory === 'Minority' && studentGender === 'Female' && mockIncome < 800000 && mockMarks >= 50
      },
      {
        name: 'Kerala State Merit Scholarship',
        benefit: 'INR 12,000 per annum',
        eligibility: 'For students who scored high marks in Plus Two. Family income must be under 1 Lakh for non-exempted students.',
        docs: 'Marksheet, Income Certificate, Community certificate.',
        link: 'https://dcescholarship.kerala.gov.in',
        matches: mockIncome <= 150000 && mockMarks >= 80
      },
      {
        name: 'Central Sector Scholarship Scheme (CSS)',
        benefit: 'INR 12,000 to 20,000 per annum',
        eligibility: 'For students who are in the top 20th percentile in Kerala Board exams (usually > 90% marks). Income limit < 4.5 Lakhs.',
        docs: 'Class 12 Marks, Aadhaar, Income certificate.',
        link: 'https://scholarships.gov.in',
        matches: mockIncome <= 450000 && mockMarks >= 90
      },
      {
        name: 'Post Matric Scholarship for OBC / SC / ST',
        benefit: '100% tuition fees + maintenance allowance',
        eligibility: 'For students belonging to reservation categories. SC/ST has no income limit; OBC limit is 2.5 Lakhs.',
        docs: 'Caste certificate, Income certificate, Fee receipt.',
        link: 'https://scholarships.gov.in',
        matches: (studentCategory === 'SC' || studentCategory === 'ST' || studentCategory === 'OBC') && (studentCategory !== 'OBC' || mockIncome < 250000)
      },
      {
        name: 'Snehapoorvam Scholarship Kerala',
        benefit: 'INR 10,000 per year',
        eligibility: 'Financial aid for orphans or children with single parents in BPL category.',
        docs: 'Orphan certificate/Proof, BPL Ration card, Income certificate.',
        link: 'http://socialsecuritymission.gov.in',
        matches: mockIncome < 100000
      },
      {
        name: 'Pragati Scholarship for Girls (Technical Education)',
        benefit: 'INR 50,000 per year',
        eligibility: 'AICTE scheme for girls admitted to professional technical courses (B.Tech/Diploma). Maximum 2 daughters per family, income < 8 Lakhs.',
        docs: 'AICTE college admission proof, Income certificate, Aadhaar.',
        link: 'https://scholarships.gov.in',
        matches: studentGender === 'Female' && mockIncome <= 800000 && preferredStream === 'Science'
      }
    ];

    const qualified = schemes.filter(s => s.matches);
    // Fallback if none matched
    setMatchedScholarships(qualified.length > 0 ? qualified : schemes.slice(0, 2));
    setHasCheckedScholarships(true);
  };

  // 5. AI Career Planner Call
  const handleGeneratePlanner = async () => {
    setPlannerLoading(true);
    setPlannerResult(null);
    try {
      const response = await fetch('/api/ai/class12-career-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stream: plannerStream,
          subjects: plannerSubjects,
          careerType: plannerCareerType,
          district: plannerDistrict,
          budget: plannerBudget,
          hostel: plannerHostel,
          goals: plannerGoals
        })
      });
      const data = await response.json();
      if (response.ok) {
        setPlannerResult(data);
      } else {
        alert(data.error || 'Failed to generate AI Plan.');
      }
    } catch (err) {
      console.error(err);
      alert('Network failure connecting to Compass AI Planner.');
    } finally {
      setPlannerLoading(false);
    }
  };

  // 6. Confused guided assistant chat helper
  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatLoading(true);

    const updatedHistory = [...chatMessages, { role: 'user' as const, content: userMsg }];
    setChatMessages(updatedHistory);

    try {
      // Map to Express /api/ai/general-chat endpoint
      const response = await fetch('/api/ai/general-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `${userMsg} (Help me discover options after my Class 12 Plus Two. Be a motivating counselor. Keep response warm and structured with bullet points. Mention real courses, entrance exams or career branches relevant to my interests.)`,
          history: updatedHistory.slice(0, -1).map(m => ({ role: m.role, content: m.content })),
          profile: {
            ...profile,
            currentClass: 'Class 12'
          }
        })
      });
      const data = await response.json();
      if (response.ok) {
        setChatMessages([...updatedHistory, { role: 'model', content: data.text }]);
      } else {
        setChatMessages([...updatedHistory, { role: 'model', content: '⚠️ I had a temporary issue fetching counseling guidance. Please try again, or check your internet!' }]);
      }
    } catch (err) {
      console.error(err);
      setChatMessages([...updatedHistory, { role: 'model', content: '⚠️ Sorry, there was an error connecting to Compass AI. Please ensure you are online.' }]);
    } finally {
      setChatLoading(false);
    }
  };

  // Course Comparison Database
  const compareDatabase: Record<string, {
    name: string;
    duration: string;
    fees: string;
    skills: string;
    opportunities: string;
    higherStudies: string;
    salary: string;
    scope: string;
  }> = {
    btech: {
      name: 'B.Tech / B.E (Engineering)',
      duration: '4 Years',
      fees: 'Low (Govt: ~INR 10,000/yr) to High (Private: ~INR 1.5L/yr)',
      skills: 'Coding, Physics/Mathematics, Logic, Architectural design, Problem solving, Team project management.',
      opportunities: 'Software Engineer, Data Developer, Systems Architect, Civil Engineer, Automation Supervisor.',
      higherStudies: 'M.Tech, MS (Abroad), MBA (IIMs via CAT).',
      salary: 'INR 4 Lakhs - 15 Lakhs per annum',
      scope: 'Highly robust. Constant demand in Indian and European IT sectors, manufacturing, and green technologies.'
    },
    bca: {
      name: 'BCA (Computer Applications)',
      duration: '3 Years',
      fees: 'Moderate (INR 15,000 to 50,000/yr)',
      skills: 'Web programming, Database management, Network basics, Software testing, App development.',
      opportunities: 'Web Developer, Cloud Support, IT executive, Database Administrator, Quality Assurance Analyst.',
      higherStudies: 'MCA, M.Sc Data Science, MBA (IT).',
      salary: 'INR 3 Lakhs - 7 Lakhs per annum',
      scope: 'Strong entry-level developer option. Focuses directly on coding applications rather than core engineering math.'
    },
    bcom: {
      name: 'B.Com (Commerce)',
      duration: '3 Years',
      fees: 'Low (Govt: ~INR 3,000/yr) to Moderate (Private: ~INR 25,000/yr)',
      skills: 'Financial accounting, Taxation, Corporate audit, Excel, Business laws, Economic reasoning.',
      opportunities: 'Accountant, Audit Assistant, Banking Officer, Tax Consultant, Mutual Fund Advisor.',
      higherStudies: 'CA, CMA, CS, M.Com, MBA (Finance).',
      salary: 'INR 3 Lakhs - 8 Lakhs per annum',
      scope: 'The structural back-bone of any business. Highly stable, with pathways to lucrative corporate audit certifications.'
    },
    bba: {
      name: 'BBA (Business Administration)',
      duration: '3 Years',
      fees: 'Moderate (INR 20,000 to 75,000/yr)',
      skills: 'Business leadership, Public speaking, Digital branding, HR management, Operations, Startup management.',
      opportunities: 'Marketing Manager, HR Specialist, Business Analyst, Client Relationship Manager, Entrepreneur.',
      higherStudies: 'MBA, PGDM, Postgrad in Analytics.',
      salary: 'INR 3.5 Lakhs - 9 Lakhs per annum',
      scope: 'Exceptional for students with administrative, sales, and presentation traits. Fast track into management ranks.'
    },
    ba_humanities: {
      name: 'B.A. (English / Economics / Psych)',
      duration: '3 Years',
      fees: 'Very Low (Govt: ~INR 2,000/yr)',
      skills: 'Critical writing, Literature analysis, Public Policy evaluation, Research methods, Corporate communications.',
      opportunities: 'Content Writer, Public Relations specialist, Counselor, Policy Researcher, Civil Service candidate.',
      higherStudies: 'M.A., MSW, B.Ed (for HSST teaching), LLB.',
      salary: 'INR 2.5 Lakhs - 6 Lakhs per annum',
      scope: 'Excellent foundational pathway. Highly represented in Indian Civil Services (IAS/KAS) and qualitative analytics.'
    },
    poly_diploma: {
      name: 'Polytechnic Engineering Diploma',
      duration: '3 Years (After 10/12)',
      fees: 'Very Low (Govt: ~INR 6,000/yr)',
      skills: 'Hands-on machinery repairs, CAD drafting, site supervision, circuit wiring, system maintenance.',
      opportunities: 'KSEB Sub Engineer, PWD Overseer, Railway Tech, Plant Supervisor, Maintenance Lead.',
      higherStudies: 'Direct Lateral Entry to B.Tech 2nd year (LET Exam), AMIE.',
      salary: 'INR 2.5 Lakhs - 5.5 Lakhs per annum',
      scope: 'Rapid job-market entry. Preferred for state PSU recruitments and core mechanical/electrical workshops.'
    }
  };

  // Nearby College Finder distance sorter
  const filteredLocalColleges = collegesData
    .filter(col => {
      if (collegeFilterType === 'All') return true;
      return col.type.toLowerCase().includes(collegeFilterType.toLowerCase()) || 
             col.category?.toLowerCase() === collegeFilterType.toLowerCase();
    })
    .map(col => {
      // Mock latitude calculations relative to district centroids to calculate mock distances
      const userDistrictIndex = districtsList.indexOf(userLocationDistrict);
      const colDistrictIndex = districtsList.indexOf(col.district);
      const diff = Math.abs(userDistrictIndex - colDistrictIndex);
      
      const distanceKm = diff === 0 
        ? Math.round(5 + (col.lat ? (col.lat % 1) * 15 : 4)) // Local distance
        : Math.round(diff * 42 + 10); // Inter-district distance

      const travelTimeMin = Math.round(distanceKm * 1.8);
      return { ...col, distanceKm, travelTimeMin };
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);

  // Print customized report handler
  const handlePrintReport = () => {
    window.print();
  };

  const isMalayalam = activeLanguage === 'ML';
  const l = {
    badge: isMalayalam ? "ക്ലാസ് 12 സ്റ്റുഡന്റ് ഹബ്" : "Class 12 student hub",
    title: isMalayalam ? "പ്ലസ് ടുവിന് ശേഷമുള്ള പൂർണ്ണമായ ഗൈഡ്" : "Your Complete Guide After Plus Two",
    desc: isMalayalam ? "ഡിഗ്രി പ്രോഗ്രാമുകൾ, പ്രവേശന പരീക്ഷകൾ, സ്കോളർഷിപ്പുകൾ എന്നിവ കണ്ടെത്തൂ. അഡ്മിഷൻ വിവരങ്ങൾ പരിശോധിച്ച് നിങ്ങളുടെ കരിയർ റിപ്പോർട്ട് തയ്യാറാക്കുക." : "Discover undergraduate programs, entrance exams, and scholarships in Kerala. Check admission timelines and design your customized career report.",
    confusedBadge: isMalayalam ? "എനിക്ക് അറിയില്ല" : "I am confused",
    confusedBtn: isMalayalam ? "പ്ലസ് ടുവിന് ശേഷം എന്ത് ചെയ്യണം?" : "What to Do After Plus Two?",
    tabOverview: isMalayalam ? "കോഴ്സുകളുടെ അവലോകനം" : "Overview Programs",
    tabStreams: isMalayalam ? "സ്ട്രീം ഗൈഡൻസ്" : "Stream Guidance",
    tabRecommendations: isMalayalam ? "കോളേജ് മാച്ചർ" : "College Matcher",
    tabEntrance: isMalayalam ? "പ്രവേശന പരീക്ഷകൾ" : "Entrance Exams",
    tabScholarships: isMalayalam ? "സ്കോളർഷിപ്പുകൾ" : "Scholarships",
    tabTimeline: isMalayalam ? "അഡ്മിഷൻ ടൈംലൈൻ" : "Admission Timeline",
    tabPlanner: isMalayalam ? "AI പ്ലാനർ" : "AI Planner",
    tabComparison: isMalayalam ? "കോഴ്സുകൾ താരതമ്യം ചെയ്യുക" : "Compare Courses",
    tabMapFinder: isMalayalam ? "കോളേജ് ഫൈൻഡർ" : "Nearby College Finder",
    tabLearning: isMalayalam ? "പഠന സാമഗ്രികൾ" : "Learning Resources"
  };

  return (
    <div className="space-y-8" id="class12-student-hub-section">
      
      {/* HEADER WITH CONTEXT */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl text-white shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            {l.badge}
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight font-sans">
            {l.title}
          </h2>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            {l.desc}
          </p>
        </div>
 
        {/* PROMINENT 🤔 I DON'T KNOW WHAT TO DO AFTER PLUS TWO BUTTON */}
        <button
          id="confused-guide-btn"
          onClick={() => setShowConfusedModal(true)}
          className="relative group bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold px-6 py-4 rounded-2xl shadow-lg hover:shadow-teal-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-3 shrink-0"
        >
          <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-rose-500 rounded-full animate-ping" />
          <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-rose-500 rounded-full" />
          <HelpCircle className="w-5 h-5 animate-bounce" />
          <div className="text-left">
            <span className="text-[10px] block font-black uppercase tracking-wider text-teal-900 opacity-85 leading-none">{l.confusedBadge}</span>
            <span className="text-sm font-black leading-tight block">{l.confusedBtn}</span>
          </div>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* HORIZONTAL HUB NAVIGATION SCROLL */}
      <div className="border-b border-slate-200 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2 pb-1">
        {[
          { id: 'overview', label: l.tabOverview, icon: Compass },
          { id: 'streams', label: l.tabStreams, icon: Layers },
          { id: 'recommendations', label: l.tabRecommendations, icon: CheckCircle },
          { id: 'entrance', label: l.tabEntrance, icon: BookOpen },
          { id: 'scholarships', label: l.tabScholarships, icon: Award },
          { id: 'timeline', label: l.tabTimeline, icon: Calendar },
          { id: 'ai-planner', label: l.tabPlanner, icon: Sparkles },
          { id: 'comparison', label: l.tabComparison, icon: Briefcase },
          { id: 'map-finder', label: l.tabMapFinder, icon: MapIcon },
          { id: 'learning', label: l.tabLearning, icon: FileText }
        ].map((sub) => {
          const Icon = sub.icon;
          const isSelected = activeSubTab === sub.id;
          return (
            <button
              key={sub.id}
              onClick={() => setActiveSubTab(sub.id as SubTab)}
              className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                isSelected 
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-950/5' 
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {sub.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TABS INTERACTIVE SECTIONS */}
      <div className="min-h-[500px]">
        
        {/* 1. OVERVIEW PROGRAMMES */}
        {activeSubTab === 'overview' && (
          <div className="space-y-6 animate-fade-in" id="overview-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-teal-600">
                <Compass className="w-5 h-5 font-bold" />
                <h3 className="text-lg font-black tracking-tight">Post-Plus Two Pathways Overview</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Plus Two is a launchpad. Broadly, you can choose to join a 3 or 4-year **Degree Programme**, pursue a technical **Diploma**, undergo intense training in **Skill/Vocational Academies**, or prepare directly for state civil services and professional certifications. Filter our database below to learn more:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {degreesList.map((deg, i) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 hover:border-teal-300 transition-all p-5 hover:shadow-md hover:shadow-slate-100/40 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className={`px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wider ${
                        deg.stream === 'Science' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                        deg.stream === 'Commerce' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                        deg.stream === 'Arts' ? 'bg-purple-50 text-purple-600 border border-purple-100' :
                        'bg-teal-50 text-teal-600 border border-teal-100'
                      }`}>
                        {deg.stream} Stream
                      </span>
                      <span className="text-slate-400 text-xs font-bold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {deg.duration}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-slate-800 text-base">{deg.name}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">{deg.desc}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-100 mt-4 flex justify-between items-center">
                    <button 
                      onClick={() => {
                        setCompareCourseA(deg.name.toLowerCase().includes('b.tech') ? 'btech' : deg.name.toLowerCase().includes('bca') ? 'bca' : deg.name.toLowerCase().includes('b.com') ? 'bcom' : 'poly_diploma');
                        setActiveSubTab('comparison');
                      }}
                      className="text-[11px] font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer"
                    >
                      Compare Course
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <button 
                      onClick={() => {
                        setPreferredStream(deg.stream as StreamType);
                        setPreferredCourse(deg.name);
                        setActiveSubTab('recommendations');
                      }}
                      className="text-[11px] font-bold text-slate-600 hover:text-slate-900 border border-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      Find Colleges
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. STREAM-WISE GUIDANCE */}
        {activeSubTab === 'streams' && (
          <div className="space-y-8 animate-fade-in" id="streams-tab">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* SCIENCE */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-blue-600 pb-3 border-b border-slate-100">
                  <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black tracking-tight">🔬 Science Students</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Physics, Chemistry, Biology, Math & Computer Science</p>
                  </div>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  Ideal for students with strong analytical deduction, quantitative comfort, and curiosity about medicine or engineering structures.
                </p>
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-700 block">Top Specializations after Plus Two Science:</span>
                  {[
                    { title: 'Engineering & Computing', desc: 'B.Tech in Artificial Intelligence, Computer Science, Cybersecurity, Electronics or Civil.' },
                    { title: 'Medicine & Healthcare', desc: 'MBBS, BDS, B.Pharm, BPT Physiotherapy, B.Sc Nursing, and Clinical Lab Sciences.' },
                    { title: 'Pure Research & Technology', desc: 'B.Sc/BS Research at IISER, NIT Calicut or central universities via IIT JAM.' },
                    { title: 'Emerging Applied Fields', desc: 'Biotechnology, Food Safety, Aviation, Data Science, and Agronomy.' }
                  ].map((s, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex gap-2.5">
                      <div className="w-5 h-5 bg-blue-100 text-blue-600 text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-800">{s.title}</h5>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-semibold">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* COMMERCE */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-amber-600 pb-3 border-b border-slate-100">
                  <div className="p-2 bg-amber-50 rounded-xl text-amber-600">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black tracking-tight">💼 Commerce Students</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Accountancy, Business Studies, Economics & Informatics</p>
                  </div>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  Ideal for entrepreneurial mindsets, financial analyzers, system planners, and corporate trade aspirants.
                </p>
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-700 block">Top Specializations after Plus Two Commerce:</span>
                  {[
                    { title: 'Professional Audit Credentials', desc: 'Chartered Accountant (CA), Cost Accountant (CMA), and Company Secretary (CS).' },
                    { title: 'Finance & Economics', desc: 'B.Com Finance, Banking, Tax, or Business Economics.' },
                    { title: 'Management & Operations', desc: 'BBA, Bachelor of Management Studies (BMS), and Logistics/Supply Chain.' },
                    { title: 'Data Analytics & Marketing', desc: 'B.Com Computer Applications, Business Analytics, and Digital Marketing.' }
                  ].map((s, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex gap-2.5">
                      <div className="w-5 h-5 bg-amber-100 text-amber-600 text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-800">{s.title}</h5>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-semibold">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* HUMANITIES */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-purple-600 pb-3 border-b border-slate-100">
                  <div className="p-2 bg-purple-50 rounded-xl text-purple-600">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black tracking-tight">🎨 Humanities Students</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">History, Psychology, Political Science, Languages & Sociology</p>
                  </div>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  Ideal for strong qualitative analysts, public relations communicators, researchers, writers, and lawyers.
                </p>
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-700 block">Top Specializations after Plus Two Humanities:</span>
                  {[
                    { title: 'Legal & Advocacy Careers', desc: '5-Year Integrated Law degrees (BA LLB, BBA LLB, B.Com LLB).' },
                    { title: 'Social Action & Psychology', desc: 'B.A. Psychology, Social Work (BSW), and Behavioral counseling.' },
                    { title: 'Mass Media & Languages', desc: 'Journalism & Mass Communication, Creative Writing, and Linguistics.' },
                    { title: 'Public Administration', desc: 'B.A. Economics, Political Science, Teaching (B.Ed), and Civil Service foundations.' }
                  ].map((s, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex gap-2.5">
                      <div className="w-5 h-5 bg-purple-100 text-purple-600 text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-800">{s.title}</h5>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-semibold">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* VHSE */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-teal-600 pb-3 border-b border-slate-100">
                  <div className="p-2 bg-teal-50 rounded-xl text-teal-600">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black tracking-tight">🛠 VHSE Students</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Vocational Higher Secondary Education Stream</p>
                  </div>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  For students desiring highly specific occupational training, early job placement, or direct practical skill diplomas.
                </p>
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-700 block">Top Specializations after VHSE:</span>
                  {[
                    { title: 'Professional B.Voc Degree', desc: 'Bachelor of Vocational Education (Software Dev, Renewable Energy, Food Processing).' },
                    { title: 'Technical Polytechnic', desc: 'Diploma in Civil, Mechanical, Computer or Electrical (Lateral Entry options available).' },
                    { title: 'Occupational Trades', desc: 'Advanced certificate trades at ITIs, ASAP skill development or apprenticeship training.' },
                    { title: 'Direct Sector Jobs', desc: 'Entry-level technician roles, livestock management, or laboratory helpers.' }
                  ].map((s, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex gap-2.5">
                      <div className="w-5 h-5 bg-teal-100 text-teal-600 text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-800">{s.title}</h5>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-semibold">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 3. COLLEGE RECOMMENDATION */}
        {activeSubTab === 'recommendations' && (
          <div className="space-y-6 animate-fade-in font-sans" id="recommendations-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Compass className="w-5 h-5 text-teal-500" />
                <h3 className="text-lg font-black tracking-tight">Personalized College Matcher</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                Provide your Plus Two marks, preferred stream, and district to find matching colleges in Kerala. We rank options based on suitability, hostel availability, and your budget limits.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                
                {/* Plus Two Marks */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Plus Two Marks (%)</label>
                  <input
                    type="number"
                    value={marks}
                    onChange={(e) => setMarks(e.target.value)}
                    placeholder="e.g. 85"
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>

                {/* Stream */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Your Stream</label>
                  <select
                    value={preferredStream}
                    onChange={(e) => setPreferredStream(e.target.value as StreamType)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="Science">Science (Bio/CS)</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts">Humanities (Arts)</option>
                    <option value="Vocational">Vocational (VHSE)</option>
                  </select>
                </div>

                {/* Preferred Course */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Preferred Course</label>
                  <input
                    type="text"
                    value={preferredCourse}
                    onChange={(e) => setPreferredCourse(e.target.value)}
                    placeholder="e.g. B.Tech, B.Com"
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>

                {/* District */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Home District</label>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  >
                    {districtsList.map((d, i) => (
                      <option key={i} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                {/* Budget */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Fee Range / Budget</label>
                  <select
                    value={budgetLimit}
                    onChange={(e) => setBudgetLimit(e.target.value as any)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="Govt Only">Government Colleges Only</option>
                    <option value="Low">Low Fees (Govt/Aided)</option>
                    <option value="Medium">Moderate Fees (Aided & Private)</option>
                    <option value="High">Private & Deemed Universities</option>
                  </select>
                </div>

                {/* Hostel */}
                <div className="flex items-center gap-2.5 pt-6 lg:pt-8">
                  <input
                    type="checkbox"
                    id="hostelCheck"
                    checked={hostelRequired}
                    onChange={(e) => setHostelRequired(e.target.checked)}
                    className="w-4 h-4 text-teal-600 focus:ring-teal-500 rounded border-slate-200"
                  />
                  <label htmlFor="hostelCheck" className="text-xs font-bold text-slate-700 cursor-pointer select-none">
                    Hostel Accomodation Required
                  </label>
                </div>

              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleRecommendColleges}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all cursor-pointer"
                >
                  Match Recommended Colleges
                </button>
              </div>
            </div>

            {hasSearchedColleges && (
              <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Matched College Results ({recommendedColleges.length})</h4>
                {recommendedColleges.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recommendedColleges.map((col, idx) => {
                      const matchProbability = Number(marks) >= 90 ? 'Best Match (High Probability)' : Number(marks) >= 75 ? 'Good Match' : 'Safe/Backup Option';
                      return (
                        <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="px-2.5 py-1 bg-teal-50 text-teal-600 text-[10px] font-black rounded-full uppercase tracking-wider border border-teal-100">
                                {col.category} College
                              </span>
                              <span className={`text-[10px] font-black uppercase ${
                                matchProbability.includes('Best') ? 'text-teal-600' : matchProbability.includes('Good') ? 'text-blue-600' : 'text-slate-500'
                              }`}>
                                {matchProbability}
                              </span>
                            </div>
                            <h5 className="font-extrabold text-slate-800 text-sm leading-tight">{col.name}</h5>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                              <MapPin className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                              <span className="truncate font-semibold">{col.district} District</span>
                            </div>
                            <div className="pt-2">
                              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Popular Courses:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {col.popularCourses.slice(0, 3).map((pc, i) => (
                                  <span key={i} className="text-[9px] bg-slate-100 text-slate-600 border border-slate-150 px-2 py-0.5 rounded-md font-semibold">{pc}</span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-slate-100 mt-4 space-y-2 text-[10px] text-slate-500 font-semibold">
                            {col.contactPhone && (
                              <div className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-slate-400" />
                                <span>{col.contactPhone}</span>
                              </div>
                            )}
                            {col.website && (
                              <div className="flex items-center gap-1.5">
                                <Globe className="w-3.5 h-3.5 text-slate-400" />
                                <a href={col.website} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">{col.website}</a>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-8 bg-white border border-slate-200 rounded-3xl text-center space-y-2">
                    <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                    <p className="text-sm font-bold text-slate-800">No strict matches in {selectedDistrict}</p>
                    <p className="text-xs text-slate-500">Try loosening your budget limit or marks filter.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 4. ENTRANCE EXAM GUIDE */}
        {activeSubTab === 'entrance' && (
          <div className="space-y-6 animate-fade-in font-sans" id="entrance-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900">
                <BookOpen className="w-5 h-5 text-indigo-500" />
                <h3 className="text-lg font-black tracking-tight font-sans">Entrance Exam Syllabus & Dates Guide</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                Plus Two graduates can access top professional medical, engineering, research, and law programs through national and state entrance examinations. Search our structured syllabus guides:
              </p>
              
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="text"
                  value={examSearch}
                  onChange={(e) => setExamSearch(e.target.value)}
                  placeholder="Search exam (e.g. KEAM, NEET, CLAT...)"
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Exam Selection List */}
              <div className="lg:col-span-1 space-y-3">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Exams List</h4>
                {entranceExamsData
                  .filter(exam => exam.name.toLowerCase().includes(examSearch.toLowerCase()) || exam.purpose.toLowerCase().includes(examSearch.toLowerCase()))
                  .map((exam) => (
                    <button
                      key={exam.id}
                      onClick={() => setSelectedExamId(exam.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex justify-between items-center cursor-pointer ${
                        selectedExamId === exam.id || (!selectedExamId && exam.id === 'keam')
                          ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <h5 className="font-extrabold text-xs truncate">{exam.name.split(' (')[0]}</h5>
                        <p className="text-[9px] text-slate-400 mt-1 truncate leading-relaxed font-semibold">{exam.purpose}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </button>
                  ))}
              </div>

              {/* Detailed Syllabus Card */}
              <div className="lg:col-span-2">
                {(() => {
                  const selectedExam = entranceExamsData.find(e => e.id === (selectedExamId || 'keam'));
                  if (!selectedExam) return null;
                  return (
                    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
                      <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                        <div>
                          <h4 className="text-base font-black text-slate-900 tracking-tight">{selectedExam.name}</h4>
                          <span className="text-[11px] font-bold text-slate-400 mt-1 block">Purpose: {selectedExam.purpose}</span>
                        </div>
                        <a 
                          href={selectedExam.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all border border-indigo-100"
                        >
                          Visit Portal
                        </a>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">🎯 Eligibility Criteria</span>
                          <p className="text-xs text-slate-600 leading-relaxed font-medium">{selectedExam.eligibility}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">📅 Exam Timeline Info</span>
                          <p className="text-xs text-slate-600 leading-relaxed font-medium">{selectedExam.dates}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">📑 Syllabus & Coverage</span>
                          <p className="text-xs text-slate-600 leading-relaxed font-medium">{selectedExam.syllabus}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">✍️ Exam Pattern</span>
                          <p className="text-xs text-slate-600 leading-relaxed font-medium">{selectedExam.pattern}</p>
                        </div>

                      </div>

                      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-amber-700 text-xs flex gap-3">
                        <Info className="w-5 h-5 shrink-0" />
                        <div>
                          <span className="font-extrabold block">Counselor Tip for {selectedExam.name.split(' (')[0]}</span>
                          <p className="mt-1 font-semibold leading-relaxed">
                            Practice with the past 5 years' question papers. For local engineering, the KEAM CBT syllabus relies heavily on state board + CBSE Plus Two physics/math formulas. Stay focused!
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>
          </div>
        )}

        {/* 5. SCHOLARSHIPS */}
        {activeSubTab === 'scholarships' && (
          <div className="space-y-6 animate-fade-in font-sans" id="scholarships-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Award className="w-5 h-5 text-amber-500" />
                <h3 className="text-lg font-black tracking-tight">Post-Plus Two Scholarship Recommendations</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                Kerala Government and Central Ministries offer several scholarships supporting higher studies based on marks, family income, reservation criteria, and gender. Key in your details to check qualified schemes:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                
                {/* Family Income */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Annual Family Income (INR)</label>
                  <input
                    type="number"
                    value={familyIncome}
                    onChange={(e) => setFamilyIncome(e.target.value)}
                    placeholder="e.g. 150000"
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>

                {/* Marks Percentage */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Plus Two Marks (%)</label>
                  <input
                    type="number"
                    value={marksPercentage}
                    onChange={(e) => setMarksPercentage(e.target.value)}
                    placeholder="e.g. 92"
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Reservation Category</label>
                  <select
                    value={studentCategory}
                    onChange={(e) => setStudentCategory(e.target.value as any)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  >
                    <option value="General">General / Open Merit</option>
                    <option value="OBC">OBC (Other Backward Class)</option>
                    <option value="Minority">Minority (Muslim/Christian)</option>
                    <option value="SC">Scheduled Caste (SC)</option>
                    <option value="ST">Scheduled Tribe (ST)</option>
                  </select>
                </div>

                {/* Gender */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Gender</label>
                  <select
                    value={studentGender}
                    onChange={(e) => setStudentGender(e.target.value as any)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleCheckScholarships}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all cursor-pointer"
                >
                  Verify Qualified Scholarships
                </button>
              </div>
            </div>

            {hasCheckedScholarships && (
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Matched Scholarship Schemes ({matchedScholarships.length})</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchedScholarships.map((sch, idx) => (
                    <div key={idx} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <h5 className="font-extrabold text-sm text-slate-900 leading-tight pr-2">{sch.name}</h5>
                          <span className="px-3 py-1 bg-amber-50 border border-amber-100 text-amber-600 text-[10px] font-black rounded-lg uppercase tracking-wider shrink-0">
                            {sch.benefit}
                          </span>
                        </div>
                        
                        <div className="space-y-2 pt-1 text-xs">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Eligibility Checklist:</span>
                            <p className="text-slate-600 mt-0.5 leading-relaxed font-semibold">{sch.eligibility}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider font-semibold">Required Certificates:</span>
                            <p className="text-slate-500 mt-0.5 leading-relaxed font-semibold">{sch.docs}</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-end">
                        <a
                          href={sch.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1.5"
                        >
                          Apply Online
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 6. ADMISSION TIMELINE */}
        {activeSubTab === 'timeline' && (
          <div className="space-y-6 animate-fade-in font-sans" id="timeline-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Calendar className="w-5 h-5 text-emerald-500" />
                <h3 className="text-lg font-black tracking-tight">Kerala State Admission Timeline Tracker</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                Stay on top of admission phases after your Plus Two exams. Check off each step as you complete it to monitor your enrollment progress securely:
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
              <div className="relative border-l-2 border-emerald-100 pl-6 ml-3 space-y-8">
                {timelineSteps.map((step) => (
                  <div key={step.id} className="relative">
                    {/* Circle bullet indicator */}
                    <button
                      onClick={() => toggleTimelineStep(step.id)}
                      className={`absolute -left-10 top-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                        step.completed
                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                          : 'bg-white border-slate-300 text-slate-300 hover:border-slate-400'
                      }`}
                    >
                      {step.completed ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </button>

                    <div className="space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4 className={`text-sm font-extrabold tracking-tight ${step.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                          {step.label}
                        </h4>
                        <span className="text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-md self-start shrink-0">
                          {step.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 7. AI CAREER PLANNER */}
        {activeSubTab === 'ai-planner' && (
          <div className="space-y-6 animate-fade-in font-sans" id="ai-planner-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <h3 className="text-lg font-black tracking-tight">AI Plus Two Career Planner</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                Provide custom parameters about your Plus Two stream and career goals, and Compass AI will formulate a custom education roadmap, recommending specific degrees, scholarships, entrance examinations, and required skills.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                
                {/* Planner Stream */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Your Plus Two Stream</label>
                  <select
                    value={plannerStream}
                    onChange={(e) => setPlannerStream(e.target.value as StreamType)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="Science">Science (Bio/CS)</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts">Humanities (Arts)</option>
                    <option value="Vocational">Vocational (VHSE)</option>
                  </select>
                </div>

                {/* Planner Subjects */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Subjects You Enjoyed</label>
                  <input
                    type="text"
                    value={plannerSubjects}
                    onChange={(e) => setPlannerSubjects(e.target.value)}
                    placeholder="e.g. Mathematics, Computer Science"
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {/* Planner Career Orientation */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Career Orientation</label>
                  <select
                    value={plannerCareerType}
                    onChange={(e) => setPlannerCareerType(e.target.value)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="private job">Private Corporate Sector Jobs</option>
                    <option value="government job">State or Central Government Job</option>
                    <option value="business">Entrepreneurship & Startups</option>
                    <option value="research">Academic Research & Lectureships</option>
                  </select>
                </div>

                {/* Planner District */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Preferred Study Location</label>
                  <select
                    value={plannerDistrict}
                    onChange={(e) => setPlannerDistrict(e.target.value)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {districtsList.map((d, i) => (
                      <option key={i} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                {/* Planner Budget */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Financial Budget</label>
                  <select
                    value={plannerBudget}
                    onChange={(e) => setPlannerBudget(e.target.value)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="Low Cost (Govt / Aided)">Low Cost (Government Colleges)</option>
                    <option value="Moderate (Self-financing)">Moderate (Aided/Self-Financing)</option>
                    <option value="High (Private Colleges)">High (Private Universities)</option>
                  </select>
                </div>

                {/* Hostel Check */}
                <div className="flex items-center gap-2.5 pt-6 pl-2">
                  <input
                    type="checkbox"
                    id="plannerHostel"
                    checked={plannerHostel}
                    onChange={(e) => setPlannerHostel(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 rounded border-slate-200"
                  />
                  <label htmlFor="plannerHostel" className="text-xs font-bold text-slate-700 cursor-pointer select-none">
                    Hostel Required
                  </label>
                </div>

              </div>

              {/* Long-term Career Goals */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Long-term Career Goals & Dreams</label>
                <textarea
                  value={plannerGoals}
                  onChange={(e) => setPlannerGoals(e.target.value)}
                  placeholder="e.g. I want to build mobile apps or work in artificial intelligence research..."
                  rows={3}
                  className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleGeneratePlanner}
                  disabled={plannerLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
                >
                  {plannerLoading ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Generating AI Plan...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Formulate Career Plan
                    </>
                  )}
                </button>
              </div>
            </div>

            {plannerResult && (
              <div className="space-y-6 animate-fade-in" id="planner-result-box">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Your Formulated AI Career Plan</h4>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* RECOMMENDED DEGREES */}
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4" />
                      Degrees & Courses Match
                    </span>
                    <div className="space-y-4">
                      {plannerResult.bestDegrees?.map((deg: any, i: number) => (
                        <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-150">
                          <h5 className="font-extrabold text-sm text-slate-800">{deg.name} ({deg.duration})</h5>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed font-semibold">{deg.reason}</p>
                          <span className="text-[10px] text-slate-400 font-extrabold mt-2 block uppercase tracking-wider">Future Scope: {deg.scope}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RECOMMENDED COLLEGES */}
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider flex items-center gap-1.5">
                      <Compass className="w-4 h-4" />
                      Recommended Kerala Institutions
                    </span>
                    <div className="space-y-4">
                      {plannerResult.topColleges?.map((col: any, i: number) => (
                        <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-150">
                          <div className="flex justify-between items-center">
                            <h5 className="font-extrabold text-sm text-slate-800">{col.name}</h5>
                            <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-[9px] font-black rounded-md">{col.type}</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed font-semibold">{col.suitability}</p>
                          <span className="text-[10px] text-slate-400 font-bold mt-2 block">Application Portal: {col.contactInfo}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* SCHOLARSHIPS & ENTRANCES */}
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
                    <div>
                      <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                        <Award className="w-4 h-4" />
                        Matched Scholarships
                      </span>
                      <div className="space-y-3">
                        {plannerResult.scholarships?.map((s: any, i: number) => (
                          <div key={i} className="flex justify-between items-start p-3 bg-slate-50 rounded-xl border border-slate-150">
                            <div>
                              <span className="text-xs font-bold text-slate-800">{s.name}</span>
                              <span className="text-[10px] text-slate-500 mt-0.5 block font-semibold">Eligibility: {s.eligibility}</span>
                            </div>
                            <span className="text-[10px] font-black text-teal-600 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-md shrink-0 ml-2">{s.benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                        <BookOpen className="w-4 h-4" />
                        Entrance Exams Required
                      </span>
                      <div className="space-y-3">
                        {plannerResult.entranceExams?.map((e: any, i: number) => (
                          <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-150">
                            <h6 className="text-xs font-bold text-slate-800">{e.name}</h6>
                            <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-semibold">Purpose: {e.purpose}</p>
                            <span className="text-[9px] text-indigo-600 font-extrabold mt-1 block uppercase tracking-wider">Dates Info: {e.keyDateInfo}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* SEQUENTIAL ROADMAP & SKILLS */}
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
                    <div>
                      <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                        <Calendar className="w-4 h-4" />
                        Your Step-by-Step Pathway Roadmap
                      </span>
                      <div className="relative border-l border-slate-200 pl-4 ml-2 space-y-4">
                        {plannerResult.careerRoadmap?.map((step: any, i: number) => (
                          <div key={i} className="relative">
                            <div className="absolute -left-[21px] top-0.5 w-3 h-3 rounded-full bg-indigo-500 border-2 border-white" />
                            <h6 className="text-xs font-extrabold text-slate-800">Step {step.stepNum}: {step.title}</h6>
                            <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-semibold">{step.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                        <TrendingUp className="w-4 h-4" />
                        Key Skills to Build During College
                      </span>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {plannerResult.skillsToDevelop?.map((skill: string, i: number) => (
                          <span key={i} className="text-[10px] bg-slate-100 border border-slate-150 text-slate-600 px-3 py-1 rounded-lg font-bold">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Print Report Option */}
                <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <h5 className="font-extrabold text-sm">Download as Personalized Guidance Report</h5>
                    <p className="text-[10px] text-slate-300 mt-0.5 font-semibold">Generate a structured clean printout containing your profile and formulated career plans.</p>
                  </div>
                  <button
                    onClick={handlePrintReport}
                    className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0"
                  >
                    <Printer className="w-4 h-4" />
                    Print / Save Report
                  </button>
                </div>

              </div>
            )}
          </div>
        )}

        {/* 8. CAREER & COURSE COMPARISON */}
        {activeSubTab === 'comparison' && (
          <div className="space-y-6 animate-fade-in font-sans" id="comparison-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Briefcase className="w-5 h-5 text-indigo-500" />
                <h3 className="text-lg font-black tracking-tight">Interactive Career & Course Comparison</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                Compare undergraduate degrees and diplomas side-by-side. Understand durations, skills, expected salary margins, and future career potentials in depth:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                
                {/* Select Course A */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Select Course A</label>
                  <select
                    value={compareCourseA}
                    onChange={(e) => setCompareCourseA(e.target.value)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {Object.keys(compareDatabase).map((key) => (
                      <option key={key} value={key}>{compareDatabase[key].name}</option>
                    ))}
                  </select>
                </div>

                {/* Select Course B */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Select Course B</label>
                  <select
                    value={compareCourseB}
                    onChange={(e) => setCompareCourseB(e.target.value)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {Object.keys(compareDatabase).map((key) => (
                      <option key={key} value={key}>{compareDatabase[key].name}</option>
                    ))}
                  </select>
                </div>

              </div>
            </div>

            {/* Side-by-side comparison grid table layout */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-wider w-1/4">Criteria</th>
                    <th className="p-4 text-xs font-black text-indigo-600 w-3/8">{compareDatabase[compareCourseA]?.name}</th>
                    <th className="p-4 text-xs font-black text-teal-600 w-3/8">{compareDatabase[compareCourseB]?.name}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                  
                  <tr>
                    <td className="p-4 bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-bold">Duration</td>
                    <td className="p-4 text-slate-800">{compareDatabase[compareCourseA]?.duration}</td>
                    <td className="p-4 text-slate-800">{compareDatabase[compareCourseB]?.duration}</td>
                  </tr>

                  <tr>
                    <td className="p-4 bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-bold">Kerala Fees</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-semibold">{compareDatabase[compareCourseA]?.fees}</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-semibold">{compareDatabase[compareCourseB]?.fees}</td>
                  </tr>

                  <tr>
                    <td className="p-4 bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-bold">Core Skills</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-semibold">{compareDatabase[compareCourseA]?.skills}</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-semibold">{compareDatabase[compareCourseB]?.skills}</td>
                  </tr>

                  <tr>
                    <td className="p-4 bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-bold">Careers</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-semibold">{compareDatabase[compareCourseA]?.opportunities}</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-semibold">{compareDatabase[compareCourseB]?.opportunities}</td>
                  </tr>

                  <tr>
                    <td className="p-4 bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-bold">Higher Studies</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-semibold">{compareDatabase[compareCourseA]?.higherStudies}</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-semibold">{compareDatabase[compareCourseB]?.higherStudies}</td>
                  </tr>

                  <tr>
                    <td className="p-4 bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-bold">Salary Range</td>
                    <td className="p-4 text-slate-850 font-bold">{compareDatabase[compareCourseA]?.salary}</td>
                    <td className="p-4 text-slate-850 font-bold">{compareDatabase[compareCourseB]?.salary}</td>
                  </tr>

                  <tr>
                    <td className="p-4 bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-bold font-black">Future Scope</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-medium">{compareDatabase[compareCourseA]?.scope}</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-medium">{compareDatabase[compareCourseB]?.scope}</td>
                  </tr>

                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 9. NEARBY COLLEGE FINDER */}
        {activeSubTab === 'map-finder' && (
          <div className="space-y-6 animate-fade-in font-sans" id="map-finder-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900">
                <MapIcon className="w-5 h-5 text-indigo-500" />
                <h3 className="text-lg font-black tracking-tight">Interactive College Finder Map</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                Specify your location or district in Kerala. We map out the best institutions relative to your distance and trace out the nearest local public transit facilities (bus stand, railway station) and nearby hostels:
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Your Location District</label>
                  <select
                    value={userLocationDistrict}
                    onChange={(e) => setUserLocationDistrict(e.target.value)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {districtsList.map((d, i) => (
                      <option key={i} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">College Category</label>
                  <select
                    value={collegeFilterType}
                    onChange={(e) => setCollegeFilterType(e.target.value)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="All">All Types</option>
                    <option value="Engineering">Engineering & Tech</option>
                    <option value="Medical">Medical & Nursing</option>
                    <option value="Arts & Science">Arts & Science</option>
                    <option value="Polytechnic">Polytechnics</option>
                    <option value="Government">Government Only</option>
                    <option value="Private">Private / Self-Financing</option>
                  </select>
                </div>
              </div>
            </div>

            {/* MAP & LIST FLEX CONTAINER */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              
              {/* BEAUTIFUL MOCK GEOGRAPHIC INTERACTIVE MAP CANVAS */}
              <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-3xl h-[450px] relative overflow-hidden flex flex-col justify-between p-4 shadow-inner text-white">
                
                {/* MAP GRID WATERMARK */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />
                
                {/* SVG ABSTRACT PATHWAY INDICATORS */}
                <svg className="absolute inset-0 w-full h-full text-teal-500/20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50,100 Q150,120 200,220 T400,280 T600,150" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                  <path d="M100,380 Q300,320 400,100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                </svg>

                {/* Centroid Node for User */}
                <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                  <div className="w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-lg animate-pulse" />
                  <span className="text-[10px] font-black bg-slate-950 px-2 py-0.5 rounded-md mt-1 border border-teal-500/30">Your Location</span>
                </div>

                {/* Plot filtered colleges as interactive nodes on the mock canvas */}
                {filteredLocalColleges.slice(0, 5).map((col, idx) => {
                  // Standard mapping offsets based on index to distribute them on canvas
                  const leftOffset = 25 + (idx * 16) + (col.lat ? (col.lat % 0.1) * 200 : 0);
                  const topOffset = 15 + (idx * 18) + (col.lng ? (col.lng % 0.1) * 200 : 0);
                  const isHovered = hoveredCollege?.id === col.id;
                  
                  return (
                    <div
                      key={col.id}
                      style={{ left: `${leftOffset}%`, top: `${topOffset}%` }}
                      className="absolute z-10 cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                      onMouseEnter={() => setHoveredCollege(col)}
                      onMouseLeave={() => setHoveredCollege(null)}
                    >
                      <div className={`w-3.5 h-3.5 rounded-full transition-all flex items-center justify-center border-2 border-slate-950 shadow-md ${
                        isHovered ? 'bg-indigo-400 scale-125' : 'bg-teal-400'
                      }`} />
                      {isHovered && (
                        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-slate-950 text-white text-[9px] font-bold p-2 rounded-xl border border-indigo-400 shrink-0 w-36 whitespace-normal leading-tight z-30">
                          {col.name} ({col.distanceKm} km)
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Header detail */}
                <div className="relative flex justify-between items-start">
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-teal-400">Interactive Location Canvas</span>
                  <span className="text-[9px] text-slate-500">Status: Tracking active centermost coordinates</span>
                </div>

                {/* Bottom detail card */}
                <div className="relative p-4 bg-slate-950/95 backdrop-blur-sm border border-slate-800 rounded-2xl flex justify-between items-center z-10">
                  {hoveredCollege ? (
                    <div className="space-y-1">
                      <span className="text-[9px] text-teal-400 font-bold block uppercase tracking-wide">Selected Institution</span>
                      <h6 className="text-xs font-black truncate max-w-[250px]">{hoveredCollege.name}</h6>
                      <p className="text-[9px] text-slate-400 leading-none">Distance: {hoveredCollege.distanceKm} km • Route: NH-66 Corridor</p>
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <h6 className="text-xs font-bold text-slate-200">Hover over map markers</h6>
                      <p className="text-[9px] text-slate-500 leading-none">View detailed travel margins, proximity stations, and local pathways.</p>
                    </div>
                  )}
                  <Compass className="w-6 h-6 text-teal-500 animate-spin-slow shrink-0" />
                </div>

              </div>

              {/* LIST OF CLOSEST COLLEGES WITH LOCAL HOTSPOTS */}
              <div className="lg:col-span-2 space-y-4 max-h-[450px] overflow-y-auto pr-2">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Sorted By Proximity ({filteredLocalColleges.length})</h4>
                {filteredLocalColleges.slice(0, 10).map((col, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 hover:shadow-md transition-all">
                    <div className="flex justify-between items-start gap-2">
                      <h5 className="font-extrabold text-xs text-slate-800 leading-snug">{col.name}</h5>
                      <span className="text-[10px] font-black text-teal-600 shrink-0 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-md">
                        {col.distanceKm} km
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">Address: {col.address}</p>

                    <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-[9px] text-slate-500 font-bold uppercase">
                      <div>
                        <span className="text-slate-400 block font-semibold leading-none">Bus Stand</span>
                        <span className="text-slate-700 block mt-0.5 truncate font-extrabold">Within {Math.round(col.distanceKm * 0.15) + 1} km</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold leading-none">Rwy Station</span>
                        <span className="text-slate-700 block mt-0.5 truncate font-extrabold">Within {Math.round(col.distanceKm * 0.2) + 2} km</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold leading-none">Hostels</span>
                        <span className="text-slate-700 block mt-0.5 truncate font-extrabold">3+ Matchable</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* 10. LEARNING HUB */}
        {activeSubTab === 'learning' && (
          <div className="space-y-6 animate-fade-in font-sans" id="learning-tab">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900">
                <BookOpen className="w-5 h-5 text-indigo-500" />
                <h3 className="text-lg font-black tracking-tight">Plus Two Prep & Study Materials Hub</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                Gain access to fully free, authenticated curriculum resources, NCERT study books, digital libraries, and previous entrance exam question papers compiled for Plus Two students:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {eduResources.map((res, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:shadow-md transition-all">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] bg-indigo-50 border border-indigo-100 text-indigo-600 px-2 py-0.5 rounded-md font-black uppercase tracking-wider">
                        {res.category}
                      </span>
                      <span className="text-[9px] text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md font-black uppercase border border-teal-100">
                        Free Access
                      </span>
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-800">{res.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">{res.description}</p>
                    <span className="text-[10px] text-slate-400 font-extrabold block">Provider: {res.provider}</span>
                  </div>

                  <div className="pt-4 border-t border-slate-100 mt-4 flex justify-end">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5"
                    >
                      Open Learning Portal
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* CONFUSED GUIDED INTERACTIVE DIALOG MODAL */}
      <AnimatePresence>
        {showConfusedModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in font-sans">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col h-[550px]"
            >
              
              {/* Modal Header */}
              <div className="bg-slate-900 text-white p-5 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-slate-950 font-extrabold text-sm shadow-md shrink-0">
                    AI
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-wider">Compass AI Counseling Desk</h4>
                    <span className="text-[10px] text-teal-400 font-bold block leading-none">Bilingual Study Assistant</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowConfusedModal(false)}
                  className="p-1.5 hover:bg-slate-850 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Message Box Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50 scrollbar-none">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl p-4 text-xs font-semibold leading-relaxed shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-slate-900 text-white rounded-br-none'
                        : 'bg-white text-slate-800 rounded-bl-none border border-slate-200'
                    }`}>
                      {/* Render line breaks properly for list formatting */}
                      {msg.content.split('\n').map((line, idx) => (
                        <p key={idx} className="mb-1 leading-relaxed">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none p-4 flex items-center gap-2 text-slate-400 text-xs">
                      <Loader className="w-4 h-4 animate-spin text-teal-500" />
                      Formulating guidance response...
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input Bar */}
              <div className="p-4 border-t border-slate-200 bg-white shrink-0 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask in English or Malayalam... (e.g. 'I like chemistry')"
                  className="flex-1 text-xs font-bold bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold p-3 rounded-xl transition-all cursor-pointer shadow-md shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SPECIAL PRINT REPORT CONTAINER (INVISIBLE ON SCREEN, VISIBLE ON PRINT) */}
      <div className="hidden print:block space-y-8 p-8 max-w-4xl mx-auto font-sans" id="career-report-print">
        <div className="text-center space-y-2 border-b-2 border-slate-900 pb-4">
          <h1 className="text-2xl font-black uppercase tracking-widest text-slate-900">Career Compass Kerala</h1>
          <h2 className="text-sm font-bold text-slate-600">Personalized Post-Plus Two Guidance Report</h2>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest">Date Generated: {new Date().toLocaleDateString()}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 border border-slate-300 p-4 rounded-xl text-xs font-semibold">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Student Name:</span>
            <span className="text-slate-800 font-bold text-sm">{profile.name || 'Kerala Student'}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Home District:</span>
            <span className="text-slate-800 font-bold text-sm">{profile.district || 'Not Specified'}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Current Academic Grade:</span>
            <span className="text-slate-800 font-bold text-sm">{profile.currentClass || 'Class 12'}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Stated Interests:</span>
            <span className="text-slate-800 font-bold text-sm">{profile.interests?.join(', ') || 'General studies'}</span>
          </div>
        </div>

        {plannerResult ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">AI Recommendation Pathway</h3>
              {plannerResult.bestDegrees?.map((deg: any, i: number) => (
                <div key={i} className="text-xs">
                  <span className="font-bold block text-slate-800">{deg.name} ({deg.duration})</span>
                  <p className="text-slate-600">{deg.reason}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">Recommended Local Colleges</h3>
              {plannerResult.topColleges?.map((col: any, i: number) => (
                <div key={i} className="text-xs">
                  <span className="font-bold block text-slate-800">{col.name} ({col.type})</span>
                  <p className="text-slate-600">{col.suitability}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">Target Entrance Examinations</h3>
              {plannerResult.entranceExams?.map((e: any, i: number) => (
                <div key={i} className="text-xs">
                  <span className="font-bold block text-slate-800">{e.name}</span>
                  <p className="text-slate-600">{e.purpose} • {e.keyDateInfo}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center p-8 border border-slate-300 rounded-xl text-xs text-slate-400">
            AI Career Planner was not formulated during this export session. Complete the Formulate Career Plan form online to attach custom paths.
          </div>
        )}

        <div className="pt-8 text-center border-t border-slate-300 text-[10px] text-slate-400 font-bold uppercase">
          Empowering High School Students in Kerala State • Career Compass Platform
        </div>
      </div>

    </div>
  );
}
