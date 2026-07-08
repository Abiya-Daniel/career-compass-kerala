import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Briefcase, 
  School, 
  GraduationCap, 
  Search, 
  MapPin, 
  Star, 
  ArrowRight, 
  Sparkles, 
  Globe, 
  CheckCircle,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import CareerMapSection from './CareerMapSection';
import CollegeDirectorySection from './CollegeDirectorySection';

const getCareerImage = (title: string) => {
  const images: Record<string, string> = {
    'Full Stack & AI Engineer': 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=400&q=80',
    'Clinical Data Analyst': 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=400&q=80',
    'Investment Banker & Financial Analyst': 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=400&q=80',
    'Digital Marketing & Content Specialist': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80',
    'Aviation & Logistics Manager': 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400&q=80',
    'Sustainable Agriculturist / Farm Manager': 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=400&q=80'
  };
  return images[title] || 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80';
};

interface ExplorePageProps {
  recommendedStream: any;
  activeLanguage?: 'EN' | 'ML';
  initialTab?: 'courses' | 'careers' | 'colleges' | 'universities';
}

export default function ExplorePage({ recommendedStream, activeLanguage = 'EN', initialTab = 'courses' }: ExplorePageProps) {
  const [activeTab, setActiveTab] = useState<'courses' | 'careers' | 'colleges' | 'universities'>(initialTab);
  
  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const [careerSearch, setCareerSearch] = useState('');
  const [univSearch, setUnivSearch] = useState('');

  // Major Kerala Universities Data
  const universities = [
    {
      name: 'University of Kerala',
      short: 'KU',
      location: 'Thiruvananthapuram',
      established: '1937',
      type: 'State University',
      rating: 'NAAC A++',
      portal: 'https://admissions.keralauniversity.ac.in',
      desc: 'One of the oldest universities in India. Known for its exceptional Humanities, Science, and Social Science departments.',
      keyCourses: ['Integrated MS in Sciences', 'M.Sc Archaeology', 'B.Sc Computer Science', 'M.A. Linguistics']
    },
    {
      name: 'Mahatma Gandhi University',
      short: 'MGU',
      location: 'Kottayam',
      established: '1983',
      type: 'State University',
      rating: 'NAAC A',
      portal: 'https://cap.mgu.ac.in',
      desc: 'Highly progressive academic system with cutting-edge research centers and flexible credit semester degree courses.',
      keyCourses: ['Integrated dual degrees', 'B.Voc Food Technology', 'M.Sc Polymer Chemistry', 'BBA Logistics']
    },
    {
      name: 'Cochin University of Science and Technology',
      short: 'CUSAT',
      location: 'Kochi (Kalamassery)',
      established: '1971',
      type: 'State Technical',
      rating: 'NAAC A+',
      portal: 'https://admissions.cusat.ac.in',
      desc: 'Kerala’s premier technical university, acclaimed worldwide for Engineering, Marine Sciences, and Applied Physics.',
      keyCourses: ['B.Tech Safety & Fire Eng.', 'M.Sc Photonics (5-Yr)', 'B.Tech Naval Architecture', 'MCA / MBA']
    },
    {
      name: 'University of Calicut',
      short: 'Calicut',
      location: 'Malappuram (Thenhipalam)',
      established: '1968',
      type: 'State University',
      rating: 'NAAC A+',
      portal: 'https://cuonline.ac.in',
      desc: 'The largest university in Kerala by number of affiliated colleges, serving the education needs of North Malabar.',
      keyCourses: ['B.Sc Biotechnology', 'B.Com Professional', 'M.A. Journalism', 'B.Ed Teacher Education']
    },
    {
      name: 'Kerala Agricultural University',
      short: 'KAU',
      location: 'Thrissur (Vellanikkara)',
      established: '1971',
      type: 'Agricultural State',
      rating: 'ICAR Accredited',
      portal: 'https://admissions.kau.in',
      desc: 'Primary university delivering specialized degrees in Agriculture, Forestry, and Agricultural Engineering.',
      keyCourses: ['B.Sc (Hons.) Agriculture', 'B.Sc (Hons.) Forestry', 'B.Tech Agricultural Eng.', 'MBA Agri-Business']
    },
    {
      name: 'APJ Abdul Kalam Technological University',
      short: 'KTU',
      location: 'Thiruvananthapuram',
      established: '2014',
      type: 'Technical Board',
      rating: 'State Board',
      portal: 'https://ktu.edu.in',
      desc: 'The single-window monitoring university for all engineering and MBA colleges in the state of Kerala.',
      keyCourses: ['B.Tech Computer Science', 'B.Tech Electronics & Comm', 'B.Arch Architecture', 'M.Tech Applied Research']
    }
  ];

  // Detailed High-Demand Careers List
  const careers = [
    {
      title: 'Full Stack & AI Engineer',
      stream: 'Science',
      demand: 'Critically High',
      salary: '₹6L - ₹18L per year',
      difficulty: 'Medium-High',
      pathway: 'Class 12 PCMB/C -> B.Tech CSE / BCA -> Tech Internship -> Full-time role',
      desc: 'Designs scalable web structures and integrates modern Gemini AI models to build responsive tools.'
    },
    {
      title: 'Clinical Data Analyst',
      stream: 'Science',
      demand: 'High Growth',
      salary: '₹4.5L - ₹9L per year',
      difficulty: 'Medium',
      pathway: 'Class 12 Science -> B.Sc Allied Health Sciences / B.Pharm -> SAS Certification -> Analyst Role',
      desc: 'Synthesizes clinical datasets for pharmaceuticals and hospital networks across Kochi and Bangalore.'
    },
    {
      title: 'Investment Banker & Financial Analyst',
      stream: 'Commerce',
      demand: 'Extremely High',
      salary: '₹8L - ₹24L per year',
      difficulty: 'High',
      pathway: 'Class 12 Commerce -> B.Com Finance / BBA -> MBA Finance / CA -> Global Bank desk',
      desc: 'Structures corporate assets, manages capital portfolios, and advises on investment strategies.'
    },
    {
      title: 'Digital Marketing & Content Specialist',
      stream: 'Humanities / Arts',
      demand: 'Very High',
      salary: '₹3.5L - ₹8L per year',
      difficulty: 'Low-Medium',
      pathway: 'Class 12 Any Stream -> B.A. Journalism / BBA -> Digital Marketing Certificate -> Brand Specialist',
      desc: 'Crafts elegant online branding campaigns, manages visual engagement metrics, and copywrites media.'
    },
    {
      title: 'Aviation & Logistics Manager',
      stream: 'Vocational / Commerce',
      demand: 'High',
      salary: '₹5L - ₹11L per year',
      difficulty: 'Medium',
      pathway: 'Class 12 Any Stream / VHSE -> BMS Logistics / BBA Aviation -> Airport Internship',
      desc: 'Coordinates international cargo freight operations, warehousing, and customs single-window clearance.'
    },
    {
      title: 'Sustainable Agriculturist / Farm Manager',
      stream: 'Vocational / Science',
      demand: 'High Growth',
      salary: '₹4L - ₹8L per year',
      difficulty: 'Medium',
      pathway: 'Class 12 Science -> B.Sc (Hons) Agriculture (KAU) -> Agrotech consultant',
      desc: 'Applies automated organic soil science and high-yield climate technologies to crop sectors in Kerala.'
    }
  ];

  const filteredCareers = careers.filter(c => 
    c.title.toLowerCase().includes(careerSearch.toLowerCase()) ||
    c.stream.toLowerCase().includes(careerSearch.toLowerCase()) ||
    c.desc.toLowerCase().includes(careerSearch.toLowerCase())
  );

  const filteredUnivs = universities.filter(u => 
    u.name.toLowerCase().includes(univSearch.toLowerCase()) ||
    u.location.toLowerCase().includes(univSearch.toLowerCase()) ||
    u.short.toLowerCase().includes(univSearch.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in font-sans">
      
      {/* HEADER HERO */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white rounded-3xl p-6 md:p-8 border border-indigo-950 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -z-10" />
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider border border-indigo-500/20">
            <Sparkles className="w-3 h-3 animate-pulse" />
            Discover Your Academic Options
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
            Kerala Higher Education Explorer
          </h1>
          <p className="text-slate-300 text-xs md:text-sm max-w-3xl leading-relaxed">
            Search thousands of state courses, high-paying career profiles, accredited engineering/arts colleges, and central/state universities. Find where you naturally belong.
          </p>
        </div>

        {/* TABS SELECTOR */}
        <div className="flex overflow-x-auto gap-2 pt-6 border-t border-slate-800/60 mt-6 scrollbar-none">
          {[
            { id: 'courses', label: 'Explore Courses', icon: BookOpen },
            { id: 'careers', label: 'Career Dictionary', icon: Briefcase },
            { id: 'colleges', label: 'College Directory', icon: School },
            { id: 'universities', label: 'Universities Board', icon: GraduationCap }
          ].map((t) => {
            const Icon = t.icon;
            const isSelected = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap border ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg'
                    : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* RENDER CHOSEN TAB */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs p-1">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: COURSES (REUSE EXCELLENT SYSTEM IMPLEMENTATION) */}
          {activeTab === 'courses' && (
            <motion.div
              key="courses"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-5"
            >
              <CareerMapSection recommendedStream={recommendedStream} />
            </motion.div>
          )}

          {/* TAB 2: CAREER DICTIONARY */}
          {activeTab === 'careers' && (
            <motion.div
              key="careers"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-5 space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-800">High-Demand Career Dictionary</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase mt-0.5">Updated hourly based on state employment reports & industrial hubs</p>
                </div>
                <div className="relative w-full md:w-80">
                  <input
                    type="text"
                    value={careerSearch}
                    onChange={(e) => setCareerSearch(e.target.value)}
                    placeholder="Search careers or streams..."
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-500 text-slate-700"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {filteredCareers.map((c, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-150 hover:border-indigo-200 hover:shadow-lg transition-all overflow-hidden flex flex-col sm:flex-row bg-white group">
                    <div className="w-full sm:w-1/3 h-40 sm:h-auto relative overflow-hidden shrink-0 bg-slate-50">
                      <img 
                        src={getCareerImage(c.title)} 
                        alt={c.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-550"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/60 to-transparent" />
                      <span className="absolute bottom-2.5 left-3 px-2 py-0.5 bg-black/45 backdrop-blur-md rounded-md text-[8.5px] font-black uppercase tracking-wider text-white">
                        {c.stream} Stream
                      </span>
                    </div>
                    
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-black text-slate-900 group-hover:text-indigo-650 transition-colors leading-tight">{c.title}</h4>
                          <span className="text-[8px] bg-rose-50 text-rose-600 border border-rose-100 font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider shrink-0">
                            {c.demand}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">{c.desc}</p>
                      </div>

                      <div className="space-y-2.5">
                        <div className="grid grid-cols-2 gap-2 text-[10px] bg-slate-50 p-2 rounded-xl border border-slate-100/50">
                          <div>
                            <span className="text-slate-400 font-bold block uppercase text-[8px] leading-none mb-0.5">Salary</span>
                            <span className="font-extrabold text-slate-800">{c.salary}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block uppercase text-[8px] leading-none mb-0.5">Difficulty</span>
                            <span className="font-extrabold text-slate-800">{c.difficulty}</span>
                          </div>
                        </div>

                        <div className="bg-slate-50/50 p-2 rounded-xl text-[9.5px] leading-normal border border-slate-100">
                          <strong className="text-slate-400 block uppercase font-bold text-[8px] mb-0.5">Sequential Pathway</strong>
                          <span className="text-slate-600 font-semibold">{c.pathway}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {filteredCareers.length === 0 && (
                  <div className="col-span-2 text-center py-12 text-slate-400 text-xs font-bold">
                    No career paths found matching "{careerSearch}". Try another search term!
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 3: COLLEGE DIRECTORY (REUSE ADVANCED SYSTEM DIRECTORY) */}
          {activeTab === 'colleges' && (
            <motion.div
              key="colleges"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-5"
            >
              <CollegeDirectorySection />
            </motion.div>
          )}

          {/* TAB 4: UNIVERSITIES BOARD */}
          {activeTab === 'universities' && (
            <motion.div
              key="universities"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-5 space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-800">Kerala State & Central Universities</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase mt-0.5">Official monitoring boards, UGC recognized, and CAP registration portals</p>
                </div>
                <div className="relative w-full md:w-80">
                  <input
                    type="text"
                    value={univSearch}
                    onChange={(e) => setUnivSearch(e.target.value)}
                    placeholder="Search universities or locations..."
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-500 text-slate-700"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-4">
                {filteredUnivs.map((u, idx) => (
                  <div key={idx} className="p-6 rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-xs transition-all bg-slate-50/10 flex flex-col md:flex-row gap-5 items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center font-black text-xs shrink-0 border border-teal-100">
                          {u.short}
                        </span>
                        <div>
                          <h4 className="text-base font-black text-slate-800 leading-tight">{u.name}</h4>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{u.type} • Estd. {u.established}</span>
                        </div>
                        <span className="ml-auto md:ml-2 text-[9px] bg-teal-500/10 text-teal-700 border border-teal-500/20 px-2 py-0.5 rounded-full font-black uppercase">
                          {u.rating}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">{u.desc}</p>

                      <div className="space-y-1">
                        <span className="text-[9px] text-slate-400 font-black uppercase block">Highlighted Specialized Programs</span>
                        <div className="flex flex-wrap gap-1.5">
                          {u.keyCourses.map((c, i) => (
                            <span key={i} className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-700">
                              🎓 {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="md:w-48 w-full border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-5 flex flex-col gap-2 shrink-0">
                      <div className="text-xs space-y-1">
                        <span className="text-slate-400 font-bold block uppercase text-[9px]">Main Campus</span>
                        <span className="font-extrabold text-slate-800 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                          {u.location}
                        </span>
                      </div>
                      <a
                        href={u.portal}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="mt-2 py-2.5 px-4 bg-teal-500 hover:bg-teal-600 text-slate-950 font-black text-center rounded-xl text-[10px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        CAP Single-Window
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}

                {filteredUnivs.length === 0 && (
                  <div className="text-center py-12 text-slate-400 text-xs font-bold">
                    No academic boards found matching "{univSearch}".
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
