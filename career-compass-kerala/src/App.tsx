import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, seedDatabase } from './lib/firebase';
import { StudentProfile, StreamType, AdmissionDeadline } from './types';
import { baselineDeadlines } from './data/resources';
import ProfileSection from './components/ProfileSection';
import QuizSection from './components/QuizSection';
import CareerMapSection from './components/CareerMapSection';
import CollegeDirectorySection from './components/CollegeDirectorySection';
import ResourceSection from './components/ResourceSection';
import FeatureListSection from './components/FeatureListSection';
import HomeDashboardSection from './components/HomeDashboardSection';
import DiscoveryWizardSection from './components/DiscoveryWizardSection';
import CompassAICoach from './components/CompassAICoach';
import EducationJourneyHub from './components/EducationJourneyHub';
import ExplorePage from './components/ExplorePage';
import KeralaExplorerPage from './components/KeralaExplorerPage';
import ParentPortal from './components/ParentPortal';
import CounselorPortal from './components/CounselorPortal';
import AuthScreen from './components/AuthScreen';
import AdminChangePassword from './components/AdminChangePassword';
import AdminPanel from './components/AdminPanel';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  BrainCircuit, 
  Map, 
  School, 
  Calendar, 
  Compass, 
  Sparkles,
  CheckCircle,
  Menu,
  X,
  MapPin,
  GraduationCap,
  Shield,
  LogOut,
  Clock,
  Bot,
  Layers,
  Globe,
  Heart,
  Bell,
  Users,
  Sun,
  Moon
} from 'lucide-react';

export default function App() {
  // Firebase Auth & User States
  const [firebaseUser, setFirebaseUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [authChecking, setAuthChecking] = useState(true);

  // Active Navigation Tab (Defaults to Home Dashboard)
  const [activeTab, setActiveTab] = useState<string>('home');
  const [resourceSubTab, setResourceSubTab] = useState<'scholarships' | 'admissions' | 'learning' | 'compare' | 'portals' | 'saved_feedback'>('scholarships');
  const [journeyStage, setJourneyStage] = useState<any>('dashboard');

  // Active language state across application
  const [activeLanguage, setActiveLanguage] = useState<'EN' | 'ML'>('EN');

  // Theme state ('light' | 'dark')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('career_compass_theme') as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('career_compass_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Logout confirmation state
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Synchronize active tab based on user role when profile loads
  useEffect(() => {
    if (userProfile) {
      if (userProfile.role === 'admin') {
        setActiveTab('admin_panel');
      } else {
        if (!['home', 'wizard', 'journey', 'chat', 'explore', 'kerala', 'resources', 'parent', 'teacher', 'saved', 'notifications', 'settings', 'profile', 'quiz'].includes(activeTab)) {
          setActiveTab('home');
        }
      }
    }
  }, [userProfile]);

  // Local state fallbacks mapped to student profiles
  const [profile, setProfile] = useState<StudentProfile>({
    name: '',
    age: '',
    currentClass: '',
    district: '',
    interests: []
  });

  const [recommendedStream, setRecommendedStream] = useState<StreamType | null>(null);

  // Seed the database with the admin account and baseline documents on initial boot
  useEffect(() => {
    seedDatabase();
  }, []);

  // Listen to Firebase Authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setAuthChecking(true);
      if (user) {
        setFirebaseUser(user);
        
        // Fetch user profile document from Firestore
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUserProfile(data);
            
            // Sync values with the app's local section states
            setProfile({
              name: data.name || '',
              age: data.age || '',
              currentClass: data.currentClass || '',
              district: data.district || '',
              interests: data.interests || [],
              photoURL: data.photoURL || ''
            });
            if (data.recommendedStream) {
              setRecommendedStream(data.recommendedStream);
            }
          } else {
            // Document does not exist yet (e.g. newly created OAuth or partial registration)
            const fallbackProfile = {
              uid: user.uid,
              name: user.displayName || '',
              email: user.email || '',
              role: 'student',
              age: '',
              district: '',
              interests: [],
              currentClass: '',
              isFirstLogin: false
            };
            await setDoc(docRef, fallbackProfile);
            setUserProfile(fallbackProfile);
            setProfile({
              name: fallbackProfile.name,
              age: '',
              currentClass: '',
              district: '',
              interests: [],
              photoURL: ''
            });
          }
        } catch (err) {
          console.error('Error fetching student profile from Firestore:', err);
        }
      } else {
        setFirebaseUser(null);
        setUserProfile(null);
      }
      setAuthChecking(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSaveProfile = async (updatedProfile: StudentProfile) => {
    setProfile(updatedProfile);
    
    // Persist to Firestore under current user's UID
    if (firebaseUser) {
      try {
        const userRef = doc(db, 'users', firebaseUser.uid);
        await setDoc(userRef, {
          name: updatedProfile.name,
          age: updatedProfile.age,
          district: updatedProfile.district,
          currentClass: updatedProfile.currentClass,
          interests: updatedProfile.interests,
          photoURL: updatedProfile.photoURL || ''
        }, { merge: true });
        
        // Update userProfile state
        setUserProfile((prev: any) => ({
          ...prev,
          ...updatedProfile
        }));
      } catch (err) {
        console.error('Error saving profile to Firestore:', err);
        alert('Failed to save profile to cloud storage. Please check connectivity.');
      }
    }
  };

  const handleQuizCompleted = async (stream: StreamType) => {
    setRecommendedStream(stream);
    
    // Persist recommended stream to Firestore
    if (firebaseUser) {
      try {
        const userRef = doc(db, 'users', firebaseUser.uid);
        await setDoc(userRef, {
          recommendedStream: stream
        }, { merge: true });
        
        setUserProfile((prev: any) => ({
          ...prev,
          recommendedStream: stream
        }));
      } catch (err) {
        console.error('Error updating quiz stream recommendation in Firestore:', err);
      }
    }
  };

  const handleLogout = async () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = async () => {
    try {
      await signOut(auth);
      setFirebaseUser(null);
      setUserProfile(null);
      setActiveTab('profile');
    } catch (err) {
      console.error('Error signing out:', err);
    } finally {
      setShowLogoutConfirm(false);
    }
  };

  const handlePasswordChanged = async () => {
    // Reload user profile to fetch isFirstLogin = false
    if (firebaseUser) {
      try {
        const docRef = doc(db, 'users', firebaseUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserProfile(docSnap.data());
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Custom Avatar Emoji resolver
  const avatarEmoji = () => {
    if (userProfile?.role === 'admin') return '⚙️';
    const storedAvatar = localStorage.getItem('career_compass_avatar') || 'student1';
    switch (storedAvatar) {
      case 'student1': return '🧑‍🎓';
      case 'student2': return '👩‍🎓';
      case 'student3': return '🎨';
      case 'student4': return '🔬';
      case 'student5': return '💻';
      case 'student6': return '🌱';
      default: return '🧑‍🎓';
    }
  };

  // Translation dictionary for global layout
  const translations = {
    EN: {
      title: 'Career Compass',
      subtitle: 'Kerala State',
      admin: 'Administrator',
      student: 'Current Student',
      themeDark: 'Theme: Dark Mode',
      themeLight: 'Theme: Light Mode',
      themeSwitch: 'Switch',
      logout: 'Secure Log Out',
      empowering: 'Empowering Kerala Students',
      version: 'Version 1.0 (Bilingual Hub)',
      confirmLogoutTitle: 'Sign Out',
      confirmLogoutDesc: 'Are you sure you want to sign out of Career Compass Kerala?',
      cancel: 'Cancel',
      confirmLogoutBtn: 'Log Out',
      establishingCreds: 'Establishing Secure Credentials...',
      adminChangePass: 'Change Admin Password',
      mobileHome: 'Home',
      mobileFind: 'Find',
      mobileHub: 'Hub',
      mobileAI: 'AI',
      mobileResources: 'Resources',
      mobileParent: 'Parent',
      mobileTeacher: 'Teacher',
      mobileAccount: 'Account'
    },
    ML: {
      title: 'കരിയർ കോമ്പസ്',
      subtitle: 'കേരള സംസ്ഥാനം',
      admin: 'അഡ്മിനിസ്ട്രേറ്റർ',
      student: 'വിദ്യാർത്ഥി',
      themeDark: 'തീം: ഡാർക്ക് മോഡ്',
      themeLight: 'തീം: ലൈറ്റ് മോഡ്',
      themeSwitch: 'മാറ്റുക',
      logout: 'സുരക്ഷിതമായി പുറത്തുകടക്കുക',
      empowering: 'കേരളത്തിലെ വിദ്യാർത്ഥികളെ ശാക്തീകരിക്കുന്നു',
      version: 'പതിപ്പ് 1.0 (ദ്വിഭാഷാ ഹബ്)',
      confirmLogoutTitle: 'പുറത്തുകടക്കുക',
      confirmLogoutDesc: 'കരിയർ കോമ്പസ് കേരളയിൽ നിന്ന് നിങ്ങൾക്ക് പുറത്തുകടക്കണമെന്ന് ഉറപ്പാണോ?',
      cancel: 'റദ്ദാക്കുക',
      confirmLogoutBtn: 'പുറത്തുകടക്കുക',
      establishingCreds: 'സുരക്ഷിതമായ ക്രെഡൻഷ്യലുകൾ സ്ഥാപിക്കുന്നു...',
      adminChangePass: 'അഡ്മിൻ പാസ്‌വേഡ് മാറ്റുക',
      mobileHome: 'ഹോം',
      mobileFind: 'കണ്ടെത്തുക',
      mobileHub: 'ഹബ്',
      mobileAI: 'AI',
      mobileResources: 'വിഭവങ്ങൾ',
      mobileParent: 'രക്ഷിതാവ്',
      mobileTeacher: 'അധ്യാപകൻ',
      mobileAccount: 'അക്കൗണ്ട്'
    }
  };

  const t = translations[activeLanguage];

  // Build navigation items based on user authentication and role
  const getNavItems = () => {
    if (userProfile?.role === 'admin') {
      return [
        {
          id: 'admin_panel',
          label: activeLanguage === 'ML' ? 'അഡ്മിൻ പാനൽ' : 'Admin Control Panel',
          icon: Shield,
          status: activeLanguage === 'ML' ? 'മാനേജ്മെന്റ് ഡെസ്ക്' : 'Management Desk',
          category: activeLanguage === 'ML' ? 'അഡ്മിൻ' : 'ADMIN'
        }
      ];
    }

    if (activeLanguage === 'ML') {
      return [
        { id: 'home', label: 'ഡാഷ്‌ബോർഡ്', icon: Compass, status: 'വിദ്യാർത്ഥി കേന്ദ്രം', category: '🏠 സിസ്റ്റം' },
        { id: 'wizard', label: 'കരിയർ കണ്ടെത്തുക', icon: Sparkles, status: 'AI പാത കണ്ടെത്തൽ', category: '🏠 സിസ്റ്റം' },
        { id: 'journey', label: 'എഡ്യൂക്കേഷൻ ഹബ്', icon: GraduationCap, status: 'വിദ്യാലയ റോഡ്മാപ്പ്', category: '📘 ഹബ്' },
        { id: 'chat', label: 'കോമ്പസ്സ് AI', icon: Bot, status: 'കൗൺസിലർ സഹായി', category: '📘 ഹബ്' },
        { id: 'resources', label: 'വിഭവങ്ങൾ', icon: Calendar, status: 'സ്കോളർഷിപ്പും കാപ്പും', category: '📍 പ്രദേശം' },
        { id: 'parent', label: 'രക്ഷാകർതൃ കോർണർ', icon: Users, status: 'രക്ഷിതാക്കളുടെ കേന്ദ്രം', category: '👨‍👩‍👧 കമ്മ്യൂണിറ്റി' },
        { id: 'teacher', label: 'അധ്യാപക പോർട്ടൽ', icon: User, status: 'ക്ലാസ്സ് റൂം സഹായി', category: '👨‍👩‍👧 കമ്മ്യൂണിറ്റി' },
        { id: 'settings', label: 'അക്കൗണ്ട്', icon: User, status: 'പ്രൊഫൈലും അലേർട്ടുകളും', category: '⚙️ അക്കൗണ്ട്' },
        { id: 'logout_item', label: 'ലോഗൗട്ട്', icon: LogOut, status: 'സുരക്ഷിതമായ ലോഗൗട്ട്', category: '⚙️ അക്കൗണ്ട്' }
      ];
    }

    return [
      { id: 'home', label: 'Dashboard', icon: Compass, status: 'Student Center', category: '🏠 SYSTEM' },
      { id: 'wizard', label: 'Find My Path', icon: Sparkles, status: 'AI Discovery', category: '🏠 SYSTEM' },
      { id: 'journey', label: 'Education Hub', icon: GraduationCap, status: 'Stage Roadmap', category: '📘 HUB' },
      { id: 'chat', label: 'Compass AI', icon: Bot, status: '24/7 Counselor', category: '📘 HUB' },
      { id: 'resources', label: 'Resources', icon: Calendar, status: 'Scholarships & CAP', category: '📍 REGION' },
      { id: 'parent', label: 'Parent Corner', icon: Users, status: 'Bilingual Care', category: '👨‍👩‍👧 COMMUNITY' },
      { id: 'teacher', label: 'Teacher Portal', icon: User, status: 'Classroom Desk', category: '👨‍👩‍👧 COMMUNITY' },
      { id: 'settings', label: 'Account', icon: User, status: 'Profile & Alerts', category: '⚙️ ACCOUNT' },
      { id: 'logout_item', label: 'Logout', icon: LogOut, status: 'Secure Exit', category: '⚙️ ACCOUNT' }
    ];
  };

  const navItems = getNavItems();

  const handleNavItemClick = (item: any) => {
    if (item.id === 'logout_item') {
      handleLogout();
      return;
    }
    setActiveTab(item.id);
    if (item.subTab) {
      setResourceSubTab(item.subTab);
    }
    if (item.subStage) {
      setJourneyStage(item.subStage);
    }
  };

  // Loading indicator for Firebase authentication state verification
  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-teal-400 font-bold uppercase tracking-widest animate-pulse">Establishing Secure Credentials...</p>
        </div>
      </div>
    );
  }

  // FORCE AUTHENTICATION SCREEN FOR UNAUTHENTICATED USERS
  if (!firebaseUser) {
    return <AuthScreen onAuthSuccess={() => {}} />;
  }

  // FORCE FIRST-TIME ADMIN PASSWORD RESET BLOCK
  if (userProfile?.role === 'admin' && userProfile?.isFirstLogin === true) {
    return <AdminChangePassword onPasswordChanged={handlePasswordChanged} />;
  }

  return (
    <div className={`min-h-screen flex flex-col md:flex-row font-sans transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0B0F19] text-slate-100' : 'bg-slate-50 text-slate-800'
    }`}>
      
      {/* 1. SIDEBAR NAVIGATION - DESKTOP ONLY */}
      <aside id="desktop-sidebar" className="hidden md:flex flex-col w-64 lg:w-72 bg-[#0F172A] border-r border-slate-800 shrink-0 sticky top-0 h-screen p-6 justify-between text-slate-300">
        <div className="space-y-6 overflow-y-auto pr-1 select-none scrollbar-thin">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-sm tracking-wide shadow-lg shadow-indigo-500/10 shrink-0">
              CC
            </div>
            <div>
              <h1 className="text-xs font-black text-white uppercase tracking-[0.15em] leading-none">{t.title}</h1>
              <span className="text-[9px] font-bold text-indigo-400 tracking-[0.2em] uppercase mt-1 block">{t.subtitle}</span>
            </div>
          </div>

          {/* User Profile Info Card */}
          <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800/80 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="text-2xl bg-slate-800 w-10 h-10 rounded-xl flex items-center justify-center shadow-inner border border-slate-700/50 shrink-0">
                {avatarEmoji()}
              </div>
              <div className="min-w-0">
                <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-[0.15em]">
                  {userProfile?.role === 'admin' ? t.admin : t.student}
                </span>
                <span className="text-xs font-bold text-white truncate block">
                  {userProfile?.role === 'admin' ? (activeLanguage === 'ML' ? 'സിസ്റ്റം അഡ്മിനിസ്ട്രേറ്റർ' : 'System Administrator') : (profile.name || userProfile?.email)}
                </span>
              </div>
            </div>
            {profile.district && userProfile?.role !== 'admin' && (
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium pt-2 border-t border-slate-800/60">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span className="truncate">{profile.district}</span>
                {profile.currentClass && (
                  <span className="flex items-center gap-1 pl-1.5 border-l border-slate-800 ml-1 shrink-0">
                    <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                    {profile.currentClass}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Categorized Navigation Links */}
          <div className="space-y-6">
            {Object.entries(
              navItems.reduce((acc, item) => {
                const cat = item.category || 'OTHER';
                if (!acc[cat]) acc[cat] = [];
                acc[cat].push(item);
                return acc;
              }, {} as Record<string, typeof navItems>)
            ).map(([category, items]) => {
              const isStartHereCategory = category.includes('START HERE') || category.includes('കണ്ടെത്തുക');
              return (
                <div key={category} className="space-y-2">
                  <span className={`text-[9.5px] font-black uppercase tracking-widest pl-2 flex items-center gap-1 ${
                    isStartHereCategory ? 'text-teal-400 animate-pulse' : 'text-slate-500'
                  }`}>
                    {category}
                  </span>
                  <div className="space-y-1">
                    {items.map((item) => {
                      const Icon = item.icon;
                      const isSelected = activeTab === item.id;

                      return (
                        <button
                          key={item.id}
                          onClick={() => handleNavItemClick(item)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all group cursor-pointer ${
                            isSelected
                              ? isStartHereCategory
                                ? 'bg-gradient-to-r from-teal-500/25 to-emerald-500/15 text-teal-300 border-l-4 border-teal-400 font-extrabold shadow-sm'
                                : 'bg-indigo-600/15 text-indigo-400 border-l-4 border-indigo-500 font-bold shadow-xs'
                              : isStartHereCategory
                                ? 'text-teal-400/90 hover:text-white bg-teal-500/5 hover:bg-teal-500/10 font-bold border border-teal-500/15 rounded-xl shadow-xs'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800/30 font-medium'
                          }`}
                        >
                          <Icon className={`w-4 h-4 transition-all ${
                            isSelected 
                              ? isStartHereCategory ? 'text-teal-400' : 'text-indigo-400' 
                              : isStartHereCategory ? 'text-teal-500/70 group-hover:text-teal-300' : 'text-slate-500 group-hover:text-slate-300'
                          }`} />
                          <div className="min-w-0">
                            <span className="text-xs block leading-none">{item.label}</span>
                            <span className={`text-[8.5px] block mt-0.5 font-semibold ${
                              isSelected 
                                ? isStartHereCategory ? 'text-teal-400/80' : 'text-indigo-400/80' 
                                : isStartHereCategory ? 'text-teal-500/50' : 'text-slate-500'
                            }`}>
                              {item.status}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer info */}
        <div className="border-t border-slate-850 pt-4 shrink-0">
          <div className="text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.1em] flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-teal-400 fill-teal-400" />
              {t.empowering}
            </p>
            <span className="text-[9px] text-slate-500 block mt-0.5">{t.version}</span>
          </div>
        </div>
      </aside>

      {/* 2. MOBILE TOP HEADER */}
      <header id="mobile-header" className="md:hidden bg-[#0F172A] border-b border-slate-800 px-4 py-3 shrink-0 flex items-center justify-between sticky top-0 z-30 shadow-sm text-slate-300">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shrink-0">
            CC
          </div>
          <div>
            <h1 className="text-xs font-black text-white uppercase tracking-wider leading-none">{t.title}</h1>
            <span className="text-[9px] font-bold text-indigo-400 tracking-wider uppercase">{t.subtitle}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-300 bg-slate-900 px-2.5 py-1 rounded-full flex items-center gap-1 border border-slate-800">
            <span className="text-base leading-none">{avatarEmoji()}</span>
            <span className="max-w-[80px] truncate font-bold text-slate-200">
              {userProfile?.role === 'admin' ? (activeLanguage === 'ML' ? 'അഡ്മിൻ' : 'Admin') : (profile.name ? profile.name.split(' ')[0] : (activeLanguage === 'ML' ? 'വിദ്യാർത്ഥി' : 'Student'))}
            </span>
          </span>
          <button
            onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
            className="p-2 text-slate-400 hover:text-indigo-400 rounded-xl hover:bg-slate-900 cursor-pointer"
            title={activeLanguage === 'ML' ? 'തീം മാറ്റുക' : 'Toggle theme'}
          >
            {theme === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>
          <button
            onClick={handleLogout}
            className="p-2 text-slate-400 hover:text-rose-400 rounded-xl hover:bg-slate-900 cursor-pointer"
            title={activeLanguage === 'ML' ? 'ലോഗൗട്ട്' : 'Log out'}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 3. MOBILE TAB SCROLLABLE CAROUSEL */}
      {userProfile?.role !== 'admin' && (
        <div id="mobile-tab-carousel" className="md:hidden bg-[#0F172A] border-b border-slate-800 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5 px-4 py-2 sticky top-[53px] z-20">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* 4. MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto px-4 py-6 md:p-8 lg:p-10 max-w-7xl mx-auto w-full flex flex-col">
        {/* TOP NAVIGATION BAR - DESKTOP ONLY */}
        <header id="desktop-top-nav" className="hidden md:flex items-center justify-between pb-6 mb-6 border-b border-slate-200 dark:border-slate-800/80 shrink-0">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {activeTab === 'home' && (activeLanguage === 'ML' ? 'കരിയർ ഡാഷ്‌ബോർഡ്' : 'Career Dashboard')}
              {activeTab === 'journey' && (activeLanguage === 'ML' ? 'വിദ്യാലയ റോഡ്മാപ്പ്' : 'Education Hub')}
              {activeTab === 'wizard' && (activeLanguage === 'ML' ? 'കരിയർ കണ്ടെത്തുക' : 'Find My Path')}
              {activeTab === 'chat' && (activeLanguage === 'ML' ? 'കോമ്പസ്സ് AI' : 'Compass AI Coach')}
              {activeTab === 'explore' && (activeLanguage === 'ML' ? 'കരിയർ ലൈബ്രറി' : 'Explore Careers')}
              {activeTab === 'kerala' && (activeLanguage === 'ML' ? 'കേരളം എക്സ്പ്ലോറർ' : 'Kerala Explorer')}
              {activeTab === 'resources' && (activeLanguage === 'ML' ? 'വിഭവങ്ങളും അലേർട്ടുകളും' : 'Resources & Alerts')}
              {activeTab === 'parent' && (activeLanguage === 'ML' ? 'രക്ഷാകർതൃ കേന്ദ്രം' : 'Parent Portal')}
              {activeTab === 'teacher' && (activeLanguage === 'ML' ? 'അധ്യാപക ഡെസ്ക്' : 'Teacher Portal')}
              {activeTab === 'settings' && (activeLanguage === 'ML' ? 'അക്കൗണ്ട് ക്രമീകരണങ്ങൾ' : 'Account Settings')}
              {activeTab === 'profile' && (activeLanguage === 'ML' ? 'പ്രൊഫൈൽ' : 'Profile')}
              {activeTab === 'quiz' && (activeLanguage === 'ML' ? 'അഭിരുചി പരീക്ഷ' : 'Aptitude Assessment')}
              {activeTab === 'admin_panel' && (activeLanguage === 'ML' ? 'അഡ്മിൻ പാനൽ' : 'Admin Control Panel')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
              {activeLanguage === 'ML' ? 'കരിയർകോമ്പസ് കേരള • സ്മാർട്ട് ഗൈഡൻസ്' : 'CareerCompass Kerala • Intelligent Career Guidance'}
            </p>
          </div>

          <div className="flex items-center gap-4 relative">
            {/* Language Toggle */}
            <button
              onClick={() => setActiveLanguage(prev => prev === 'EN' ? 'ML' : 'EN')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer text-slate-700 dark:text-slate-300"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-500" />
              {activeLanguage === 'EN' ? 'Malayalam (ML)' : 'English (EN)'}
            </button>

            {/* Theme Toggle (Moved from sidebar to top-nav) */}
            <button
              onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
              title={theme === 'dark' ? t.themeLight : t.themeDark}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
            </button>

            {/* User Profile dropdown wrapper */}
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer text-slate-700 dark:text-slate-300"
              >
                <span className="text-xl leading-none">{avatarEmoji()}</span>
                <span className="text-xs font-extrabold max-w-[120px] truncate">
                  {userProfile?.role === 'admin' ? t.admin : (profile.name || userProfile?.email)}
                </span>
                <span className="text-[10px] text-slate-400 font-bold">▼</span>
              </button>

              {/* Dropdown Menu (Logout moved here!) */}
              <AnimatePresence>
                {showProfileDropdown && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowProfileDropdown(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 shadow-xl py-2 z-50 text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {userProfile?.role !== 'admin' && (
                        <button
                          onClick={() => {
                            setActiveTab('settings');
                            setShowProfileDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center gap-2 cursor-pointer"
                        >
                          <User className="w-4 h-4 text-indigo-500" />
                          {activeLanguage === 'ML' ? 'അക്കൗണ്ട് ക്രമീകരണങ്ങൾ' : 'Account Settings'}
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setShowProfileDropdown(false);
                          handleLogout();
                        }}
                        className="w-full text-left px-4 py-2.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all flex items-center gap-2 cursor-pointer border-t border-slate-100 dark:border-slate-800/80"
                      >
                        <LogOut className="w-4 h-4" />
                        {t.logout}
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className={`w-full h-full ${userProfile?.role === 'admin' ? 'pb-4' : 'pb-16'} md:pb-0`}
          >
            {activeTab === 'home' && (
              <HomeDashboardSection 
                profile={profile} 
                userProfile={userProfile}
                recommendedStream={recommendedStream}
                activeLanguage={activeLanguage}
                onLanguageToggle={() => setActiveLanguage(prev => prev === 'EN' ? 'ML' : 'EN')}
                onNavigateToTab={(tabId) => setActiveTab(tabId)}
              />
            )}

            {activeTab === 'journey' && (
              <EducationJourneyHub 
                profile={profile}
                recommendedStream={recommendedStream}
                onNavigateToTab={(tabId) => setActiveTab(tabId)}
                initialStage={journeyStage}
                activeLanguage={activeLanguage}
              />
            )}

            {activeTab === 'wizard' && (
              <DiscoveryWizardSection 
                profile={profile}
                userProfile={userProfile}
                onNavigateToTab={(tabId) => setActiveTab(tabId)}
                onQuizCompleted={handleQuizCompleted}
              />
            )}

            {activeTab === 'chat' && (
              <CompassAICoach 
                profile={profile}
                activeLanguage={activeLanguage}
              />
            )}

            {activeTab === 'explore' && (
              <ExplorePage recommendedStream={recommendedStream} activeLanguage={activeLanguage} />
            )}

            {activeTab === 'kerala' && (
              <KeralaExplorerPage activeLanguage={activeLanguage} />
            )}

            {activeTab === 'resources' && (
              <ResourceSection initialSubTab={resourceSubTab} activeLanguage={activeLanguage} />
            )}

            {activeTab === 'parent' && (
              <ParentPortal profile={profile} onNavigateToTab={(tabId) => setActiveTab(tabId)} activeLanguage={activeLanguage} />
            )}

            {activeTab === 'teacher' && (
              <CounselorPortal profile={profile} activeLanguage={activeLanguage} />
            )}

            {activeTab === 'saved' && (
              <ResourceSection initialSubTab="saved_feedback" />
            )}

            {activeTab === 'settings' && (
              <ProfileSection 
                profile={profile} 
                onSave={handleSaveProfile} 
                activeLanguage={activeLanguage}
                onLanguageToggle={() => setActiveLanguage(prev => prev === 'EN' ? 'ML' : 'EN')}
                theme={theme}
                setTheme={setTheme}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileSection 
                profile={profile} 
                onSave={handleSaveProfile} 
                activeLanguage={activeLanguage}
                onLanguageToggle={() => setActiveLanguage(prev => prev === 'EN' ? 'ML' : 'EN')}
                theme={theme}
                setTheme={setTheme}
              />
            )}
            
            {activeTab === 'quiz' && (
              <QuizSection 
                profile={profile} 
                onNavigateToTab={(tabId) => setActiveTab(tabId)}
                onQuizCompleted={handleQuizCompleted}
              />
            )}

            {activeTab === 'admin_panel' && userProfile?.role === 'admin' && (
              <AdminPanel />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. MOBILE ERGONOMIC STICKY BOTTOM NAVIGATION BAR */}
      {userProfile?.role !== 'admin' && (
        <nav id="mobile-bottom-nav" className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0F172A] border-t border-slate-800/80 shadow-2xl py-2 px-3 z-30 flex items-center justify-around text-slate-400">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all cursor-pointer ${
                  isSelected ? 'text-indigo-400 scale-105' : 'text-slate-400 hover:text-slate-300'
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="text-[9px] font-semibold mt-0.5 truncate max-w-[65px]">
                  {item.id === 'home' ? t.mobileHome :
                   item.id === 'wizard' ? t.mobileFind :
                   item.id === 'journey' ? t.mobileHub :
                   item.id === 'chat' ? t.mobileAI :
                   item.id === 'resources' ? t.mobileResources : 
                   item.id === 'parent' ? t.mobileParent : 
                   item.id === 'teacher' ? t.mobileTeacher : t.mobileAccount}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {/* 6. LOGOUT CONFIRMATION MODAL */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 text-center space-y-4"
          >
            <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mx-auto">
              <LogOut className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">{t.confirmLogoutTitle}</h3>
              <p className="text-xs text-slate-500 font-medium">{t.confirmLogoutDesc}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                {t.cancel}
              </button>
              <button
                onClick={confirmLogout}
                className="flex-1 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                {t.confirmLogoutBtn}
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
