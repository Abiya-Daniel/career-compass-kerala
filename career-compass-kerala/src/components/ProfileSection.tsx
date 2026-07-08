import React, { useState, useEffect } from 'react';
import { StudentProfile } from '../types';
import { districtsList } from '../data/colleges';
import { 
  Save, User, GraduationCap, MapPin, Heart, Sparkles, 
  CheckCircle2, Edit3, Trash2, Upload, X, ArrowRight, Info, Bell, Settings, Moon, Sun, Shield
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileSectionProps {
  profile: StudentProfile;
  onSave: (updated: StudentProfile) => void;
  activeLanguage?: string;
  onLanguageToggle?: () => void;
  theme?: string;
  setTheme?: (t: 'light' | 'dark') => void;
}

const INTEREST_OPTIONS_EN = [
  'Coding & Computers',
  'Writing & Journalism',
  'Painting & Sketching',
  'Math & Logical Puzzles',
  'Scientific Experiments',
  'Repairing Devices & Tinkering',
  'Cooking & Baking',
  'Agriculture & Gardening',
  'Business & Selling Things',
  'Public Speaking & Debating',
  'Helping People & Social Work',
  'Designing Graphics & UI/UX'
];

const INTEREST_OPTIONS_ML = [
  'കോഡിംഗ് & കമ്പ്യൂട്ടറുകൾ',
  'എഴുത്ത് & ജേണലിസം',
  'ചിത്രരചന & സ്കെച്ചിംഗ്',
  'കണക്ക് & യുക്തി പസിലുകൾ',
  'ശാസ്ത്ര പരീക്ഷണങ്ങൾ',
  'ഉപകരണങ്ങൾ നന്നാക്കൽ',
  'പാചകം',
  'കൃഷി & പൂന്തോട്ടപരിപാലനം',
  'ബിസിനസ്സ്',
  'പ്രസംഗം & സംവാദം',
  'സാമൂഹിക സേവനം',
  'ഗ്രാഫിക്സ് & UI/UX ഡിസൈൻ'
];

const AVATARS = [
  { id: 'student1', emoji: '🧑‍🎓', labelEN: 'Student', labelML: 'വിദ്യാർത്ഥി' },
  { id: 'student2', emoji: '👩‍🎓', labelEN: 'Scholar', labelML: 'പണ്ഡിതൻ' },
  { id: 'student3', emoji: '🎨', labelEN: 'Artist', labelML: 'കലാകാരൻ' },
  { id: 'student4', emoji: '🔬', labelEN: 'Researcher', labelML: 'ഗവേഷകൻ' },
  { id: 'student5', emoji: '💻', labelEN: 'Coder', labelML: 'കോഡർ' },
  { id: 'student6', emoji: '🌱', labelEN: 'Grower', labelML: 'കർഷകൻ' }
];

// Canvas-based image compression to fit base64 in Firestore comfortably
const compressAndGetBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 250;
        const MAX_HEIGHT = 250;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        // Compress quality at 0.7 to generate extremely lightweight payload (<15KB)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        resolve(dataUrl);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};

const lDict = {
  EN: {
    heroTag: 'Kerala Higher Ed Guide',
    heroWelcome: 'Welcome back, ',
    heroSetup: 'Set Up Your Career Profile',
    heroDesc: 'Unlock highly personalized career maps, entrance exam schedules, and colleges recommendation filters aligned to Kerala\'s competitive workspace.',
    alertSaved: 'Awesome! Your updated student profile has been synced with Career Compass Kerala.',
    
    tabProfile: 'My Profile',
    tabAlerts: 'Live Bulletins',
    tabSettings: 'App Settings',
    
    formName: 'Full Name',
    formAge: 'Age',
    formClass: 'Current Academic Class / Status',
    formDistrict: 'Home District (Kerala)',
    formInterests: 'What are you interested in?',
    formInterestsDesc: 'Select all hobbies, skills, or topics that you love. This helps us understand your natural inclination.',
    formAvatar: 'Choose Avatar Character',
    formPhoto: 'Upload Custom Photo',
    photoDrag: 'Drag and drop your photo here, or click to upload',
    photoUploading: 'Compressing image...',
    photoRemove: 'Remove Photo',
    
    overviewTitle: 'Academic Profile Overview',
    overviewDesc: 'Review your configured details and region status',
    btnEdit: 'Edit Profile',
    btnSave: 'Save Configuration',
    btnCancel: 'Cancel',
    
    verifiedStudent: 'Verified Student',
    yearsOld: 'Years Old',
    selectClass: 'Select Class/Status',
    selectDistrict: 'Select District',
    syncMsg: 'Your profile is synchronized with Career Compass Kerala.',
    
    // Stats
    statProfile: 'Active Profile',
    statRegion: 'Native Region',
    statInterests: 'Areas of Interest',
    statFields: 'Fields',
    statCurated: 'Curated Selection',
    statKerala: 'Kerala State',
    statNotSet: 'Not Set',
    
    // Alerts
    alertsTitle: 'Admissions & Scholarship Alerts',
    alertsDesc: 'Stay updated with the latest centralized Single-Window deadlines, entrance exams, and government scholarships monitored live.',
    officialLink: 'Official Link',
    
    // Settings
    settingsTitle: 'Global App Preferences',
    settingsDesc: 'Configure theme layouts, language presets, and cloud server status.',
    themeLabel: 'Application Theme',
    themeSub: 'Select your preferred layout appearance',
    langLabel: 'Bilingual Preset Language',
    langSub: 'Instant toggling between English and Malayalam',
    themeDark: 'Dark Mode',
    themeLight: 'Light Mode',
    switchLabel: 'Switch Theme',
    activeLang: 'Active Language: English',
    switchLang: 'മലയാളത്തിലേക്ക് മാറ്റുക',
    accountTier: 'Account Tier',
    tierDesc: 'Standard Student Level (Free Access)',
    dataCenter: 'Data Centers',
    dataDesc: 'Kerala State Wide Cloud Run Nodes (Active)',
  },
  ML: {
    heroTag: 'കേരള ഹയർ എഡ്യൂക്കേഷൻ ഗൈഡ്',
    heroWelcome: 'സ്വാഗതം, ',
    heroSetup: 'നിങ്ങളുടെ കരിയർ പ്രൊഫൈൽ സജ്ജമാക്കുക',
    heroDesc: 'കേരളത്തിലെ മത്സര കരിയർ മേഖലകളുമായി പൊരുത്തപ്പെടുന്ന വ്യക്തിഗതമാക്കിയ കരിയർ മാപ്പുകൾ, പ്രവേശന പരീക്ഷാ ഷെഡ്യൂളുകൾ, കോളേജ് ശുപാർശകൾ എന്നിവ അൺലോക്ക് ചെയ്യുക.',
    alertSaved: 'അതിശയകരം! നിങ്ങളുടെ അപ്‌ഡേറ്റ് ചെയ്ത പ്രൊഫൈൽ വിജയകരമായി സമന്വയിപ്പിച്ചു.',
    
    tabProfile: 'എന്റെ പ്രൊഫൈൽ',
    tabAlerts: 'തത്സമയ അറിയിപ്പുകൾ',
    tabSettings: 'ആപ്പ് ക്രമീകരണങ്ങൾ',
    
    formName: 'പൂർണ്ണമായ പേര്',
    formAge: 'പ്രായം',
    formClass: 'നിലവിലെ അക്കാദമിക് ക്ലാസ്സ് / പദവി',
    formDistrict: 'സ്വന്തം ജില്ല (കേരളം)',
    formInterests: 'നിങ്ങളുടെ താൽപ്പര്യ മേഖലകൾ',
    formInterestsDesc: 'നിങ്ങൾ ഇഷ്ടപ്പെടുന്ന ഹോബികൾ, കഴിവുകൾ അല്ലെങ്കിൽ വിഷയങ്ങൾ തിരഞ്ഞെടുക്കുക. നിങ്ങളുടെ താൽപ്പര്യങ്ങൾ മനസ്സിലാക്കാൻ ഇത് ഞങ്ങളെ സഹായിക്കും.',
    formAvatar: 'അവതാർ കഥാപാത്രം തിരഞ്ഞെടുക്കുക',
    formPhoto: 'ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക',
    photoDrag: 'ഫോട്ടോ ഇവിടെ ഡ്രാഗ് ചെയ്യുക, അല്ലെങ്കിൽ ക്ലിക്ക് ചെയ്യുക',
    photoUploading: 'ചിത്രം കംപ്രസ് ചെയ്യുന്നു...',
    photoRemove: 'ഫോട്ടോ നീക്കംചെയ്യുക',
    
    overviewTitle: 'അക്കാദമിക് പ്രൊഫൈൽ അവലോകനം',
    overviewDesc: 'നിങ്ങളുടെ വിവരങ്ങളും നിലവിലെ അവസ്ഥയും പരിശോധിക്കുക',
    btnEdit: 'പ്രൊഫൈൽ തിരുത്തുക',
    btnSave: 'വിവരങ്ങൾ സംരക്ഷിക്കുക',
    btnCancel: 'റദ്ദാക്കുക',
    
    verifiedStudent: 'സ്ഥിരീകരിച്ച വിദ്യാർത്ഥി',
    yearsOld: 'വയസ്സ്',
    selectClass: 'ക്ലാസ്സ് തിരഞ്ഞെടുക്കുക',
    selectDistrict: 'ജില്ല തിരഞ്ഞെടുക്കുക',
    syncMsg: 'നിങ്ങളുടെ പ്രൊഫൈൽ കരിയർ കോമ്പസ് കേരളയുമായി സമന്വയിപ്പിച്ചിരിക്കുന്നു.',
    
    // Stats
    statProfile: 'സജീവ പ്രൊഫൈൽ',
    statRegion: 'സ്വന്തം പ്രദേശം',
    statInterests: 'താൽപ്പര്യ മേഖലകൾ',
    statFields: 'മേഖലകൾ',
    statCurated: 'തിരഞ്ഞെടുത്തവ',
    statKerala: 'കേരള സംസ്ഥാനം',
    statNotSet: 'രേഖപ്പെടുത്തിയിട്ടില്ല',
    
    // Alerts
    alertsTitle: 'അഡ്മിഷൻ & സ്കോളർഷിപ്പ് അറിയിപ്പുകൾ',
    alertsDesc: 'തത്സമയം നിരീക്ഷിക്കുന്ന പ്രവേശന പരീക്ഷകൾ, സ്കോളർഷിപ്പുകൾ, അലോട്ട്മെന്റ് വിവരങ്ങൾ എന്നിവ പരിശോധിക്കുക.',
    officialLink: 'ഔദ്യോഗിക വെബ്സൈറ്റ്',
    
    // Settings
    settingsTitle: 'ആപ്പ് മുൻഗണനകൾ',
    settingsDesc: 'തീം ലേഔട്ടുകൾ, ഭാഷാ ക്രമീകരണങ്ങൾ, ക്ലൗഡ് സെർവർ അവസ്ഥകൾ എന്നിവ ക്രമീകരിക്കുക.',
    themeLabel: 'ആപ്ലിക്കേഷൻ തീം',
    themeSub: 'നിങ്ങൾക്ക് താൽപ്പര്യമുള്ള ഡിസ്പ്ലേ രൂപം തിരഞ്ഞെടുക്കുക',
    langLabel: 'ഭാഷാ ക്രമീകരണം',
    langSub: 'ഇംഗ്ലീഷും മലയാളവും തമ്മിൽ ഉടനടി മാറ്റുക',
    themeDark: 'ഡാർക്ക് മോഡ്',
    themeLight: 'ലൈറ്റ് മോഡ്',
    switchLabel: 'തീം മാറ്റുക',
    activeLang: 'സജീവമായ ഭാഷ: മലയാളം',
    switchLang: 'Switch to English',
    accountTier: 'അക്കൗണ്ട് ലെവൽ',
    tierDesc: 'വിദ്യാർത്ഥി ലെവൽ (സൗജന്യ പ്രവേശനം)',
    dataCenter: 'ഡാറ്റാ സെന്ററുകൾ',
    dataDesc: 'കേരള സംസ്ഥാന ക്ലൗഡ് റൺ നോഡുകൾ (സജീവം)',
  }
};

export default function ProfileSection({ 
  profile, 
  onSave, 
  activeLanguage = 'EN', 
  onLanguageToggle, 
  theme = 'dark', 
  setTheme 
}: ProfileSectionProps) {
  
  const isMalayalam = activeLanguage === 'ML';
  const t = lDict[isMalayalam ? 'ML' : 'EN'];

  // Current sub-tab of the Account page
  const [currentSubTab, setCurrentSubTab] = useState<'profile' | 'alerts' | 'settings'>('profile');

  // Mode states
  const [isEditing, setIsEditing] = useState(!profile.name);

  // Form Field States
  const [name, setName] = useState(profile.name || '');
  const [age, setAge] = useState(profile.age || '');
  const [currentClass, setCurrentClass] = useState<StudentProfile['currentClass']>(profile.currentClass || '');
  const [district, setDistrict] = useState(profile.district || '');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(profile.interests || []);
  const [photoURL, setPhotoURL] = useState(profile.photoURL || '');
  const [selectedAvatar, setSelectedAvatar] = useState(() => {
    return localStorage.getItem('career_compass_avatar') || 'student1';
  });

  // UI States
  const [isSavedSuccessfully, setIsSavedSuccessfully] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Synchronize with async profile updates from parent/database
  useEffect(() => {
    setName(profile.name || '');
    setAge(profile.age || '');
    setCurrentClass(profile.currentClass || '');
    setDistrict(profile.district || '');
    
    // Map existing interests gracefully
    setSelectedInterests(profile.interests || []);
    setPhotoURL(profile.photoURL || '');
    
    if (profile.name) {
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  }, [profile]);

  const handleInterestToggle = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert(isMalayalam ? 'ദയവായി ഒരു ചിത്ര ഫയൽ തിരഞ്ഞെടുക്കുക.' : 'Please select a valid image file.');
      return;
    }

    try {
      setUploading(true);
      const compressedBase64 = await compressAndGetBase64(file);
      setPhotoURL(compressedBase64);
    } catch (err) {
      console.error('Error compressing image:', err);
      alert(isMalayalam ? 'ചിത്രം പ്രോസസ്സ് ചെയ്യുന്നതിൽ പരാജയപ്പെട്ടു.' : 'Failed to process image. Please try another file.');
    } finally {
      setUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert(isMalayalam ? 'ചിത്രങ്ങൾ മാത്രമേ പിന്തുണയ്ക്കുന്നുള്ളൂ.' : 'Only images are supported for profile photos.');
      return;
    }

    try {
      setUploading(true);
      const compressedBase64 = await compressAndGetBase64(file);
      setPhotoURL(compressedBase64);
    } catch (err) {
      console.error('Error processing dropped image:', err);
      alert(isMalayalam ? 'ചിത്രം ലോഡ് ചെയ്യുന്നതിൽ പരാജയപ്പെട്ടു.' : 'Failed to process the dropped image.');
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = () => {
    setPhotoURL('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile: StudentProfile = {
      name: name.trim(),
      age: age,
      currentClass: currentClass,
      district: district,
      interests: selectedInterests,
      photoURL: photoURL
    };
    onSave(updatedProfile);
    localStorage.setItem('career_compass_avatar', selectedAvatar);
    setIsSavedSuccessfully(true);
    setIsEditing(false);
    
    setTimeout(() => {
      setIsSavedSuccessfully(false);
    }, 3000);
  };

  const handleCancel = () => {
    setName(profile.name || '');
    setAge(profile.age || '');
    setCurrentClass(profile.currentClass || '');
    setDistrict(profile.district || '');
    setSelectedInterests(profile.interests || []);
    setPhotoURL(profile.photoURL || '');
    setIsEditing(false);
  };

  const currentAvatarEmoji = AVATARS.find(a => a.id === selectedAvatar)?.emoji || '🧑‍🎓';

  const interestOptions = isMalayalam ? INTEREST_OPTIONS_ML : INTEREST_OPTIONS_EN;

  // Static Translated bulletins
  const localNotifications = isMalayalam ? [
    {
      title: 'സി.എച്ച്. മുഹമ്മദ് കോയ സ്കോളർഷിപ്പ്',
      category: 'സ്കോളർഷിപ്പ്',
      time: '6 ദിവസത്തിനുള്ളിൽ അവസാനിക്കും',
      desc: 'കേരളത്തിലെ ബിരുദ/ബിരുദാനന്തര അല്ലെങ്കിൽ പ്രൊഫഷണൽ കോഴ്സുകളിൽ പഠിക്കുന്ന ന്യൂനപക്ഷ വിഭാഗങ്ങളിലെ പെൺകുട്ടികൾക്കായി അപേക്ഷകൾ ക്ഷണിക്കുന്നു. യോഗ്യതാ പരീക്ഷയിൽ കുറഞ്ഞത് 50% മാർക്ക് ആവശ്യമാണ്.',
      link: 'https://scholarship.collegiateeducation.kerala.gov.in/'
    },
    {
      title: 'KEAM എൻട്രൻസ് ട്രയൽ ഓപ്ഷൻ എൻട്രി',
      category: 'പ്രവേശന പരീക്ഷകൾ',
      time: 'ഇപ്പോൾ തത്സമയം',
      desc: 'എൻജിനീയറിങ്/ഫാർമസി പ്രവേശനത്തിനുള്ള ട്രയൽ ഓപ്ഷൻ എൻട്രി കാൻഡിഡേറ്റ് പോർട്ടലിൽ സജീവമാണ്. ആദ്യ ഘട്ടം അവസാനിക്കുന്നതിന് മുമ്പ് കോളേജ് മുൻഗണനാ ലിസ്റ്റുകൾ നൽകുക.',
      link: 'https://cee.kerala.gov.in/'
    },
    {
      title: 'LBS നഴ്സിംഗ് & പാരാമെഡിക്കൽ സിംഗിൾ വിൻഡോ CAP',
      category: 'അഡ്മിഷൻ',
      time: 'നാളെ ആരംഭിക്കുന്നു',
      desc: 'സർക്കാർ നിയന്ത്രിത സ്വാശ്രയ സ്ഥാപനങ്ങളിലെ നഴ്സിംഗ് (ബി.എസ്.സി), ഫിസിയോതെറാപ്പി, അനുബന്ധ കോഴ്സുകളിലേക്കുള്ള ഏകജാലക രജിസ്ട്രേഷൻ നാളെ മുതൽ സജീവമാകും.',
      link: 'https://lbscentre.kerala.gov.in/'
    },
    {
      title: 'കേരള പി.എസ്.സി എൽ.ഡി.സി ജനറൽ വിജ്ഞാപനം 2026',
      category: 'സർക്കാർ ജോലികൾ',
      time: 'മാസാവസാനത്തിന് മുൻപ് അപേക്ഷിക്കുക',
      desc: 'വിവിധ സർക്കാർ വകുപ്പുകളിലെ ലോവർ ഡിവിഷൻ ക്ലർക്ക് (എൽ.ഡി.സി) തസ്തികയിലേക്ക് വിജ്ഞാപനം പുറപ്പെടുവിച്ചു. കുറഞ്ഞ യോഗ്യത: SSLC ജയം.',
      link: 'https://thulasi.psc.kerala.gov.in/'
    }
  ] : [
    {
      title: 'C.H. Muhammed Koya Scholarship Alert',
      category: 'SCHOLARSHIP',
      time: 'Expires in 6 days',
      desc: 'Applications open for female minority students in Kerala studying under UG/PG or Professional programs. Minimum marks criteria: 50% in the qualifying examination.',
      link: 'https://scholarship.collegiateeducation.kerala.gov.in/'
    },
    {
      title: 'KEAM Entrance Trial Option Entry',
      category: 'ENTRANCE EXAMS',
      time: 'Live Now',
      desc: 'Trial option entry for KEAM Engineering/Pharmacy admissions is now active in the candidate portal. Log in to fill your college priority lists before the closure of trial phase.',
      link: 'https://cee.kerala.gov.in/'
    },
    {
      title: 'LBS Nursing & Paramedical Single-Window CAP',
      category: 'ADMISSIONS',
      time: 'Active Tomorrow',
      desc: 'Registrations for single-window allotment of Nursing (B.Sc), Physiotherapy, and Allied Sciences in government-controlled self-financing institutes will go live tomorrow.',
      link: 'https://lbscentre.kerala.gov.in/'
    },
    {
      title: 'Kerala PSC LDC General Notification 2026',
      category: 'GOVERNMENT JOBS',
      time: 'Apply before end of month',
      desc: 'Notification released for Lower Division Clerk (LDC) statewide exam in multiple government department branches. Minimum qualification: SSLC clear.',
      link: 'https://thulasi.psc.kerala.gov.in/'
    }
  ];

  return (
    <div id="profile-container" className="w-full max-w-4xl mx-auto space-y-8 pb-10">
      
      {/* Introduction Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-indigo-600 to-indigo-850 rounded-[32px] p-6 md:p-8 text-white shadow-xl relative overflow-hidden border border-indigo-700/50"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-300/10 rounded-full -ml-20 -mb-20 blur-xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          {photoURL ? (
            <div className="relative w-24 h-24 rounded-[24px] overflow-hidden border-2 border-white/40 shadow-lg group shrink-0">
              <img src={photoURL} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          ) : (
            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-[24px] flex items-center justify-center text-5xl shadow-inner border border-white/20 shrink-0">
              {currentAvatarEmoji}
            </div>
          )}
          <div className="text-center md:text-left flex-1">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-indigo-200 fill-indigo-200 animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.2em] uppercase bg-white/15 px-3 py-1 rounded-full">{t.heroTag}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
              {profile.name ? `${t.heroWelcome}${profile.name}.` : t.heroSetup}
            </h1>
            <p className="mt-2 text-indigo-100 text-xs md:text-sm max-w-xl font-medium opacity-90 leading-relaxed">
              {t.heroDesc}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Sub-Navigation Tabs inside Account portal */}
      <div className="flex bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800/60 max-w-md mx-auto justify-around gap-2">
        <button
          onClick={() => setCurrentSubTab('profile')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            currentSubTab === 'profile'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
          }`}
        >
          <User className="w-4 h-4" />
          {t.tabProfile}
        </button>
        <button
          onClick={() => setCurrentSubTab('alerts')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            currentSubTab === 'alerts'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
          }`}
        >
          <Bell className="w-4 h-4" />
          {t.tabAlerts}
        </button>
        <button
          onClick={() => setCurrentSubTab('settings')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            currentSubTab === 'settings'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
          }`}
        >
          <Settings className="w-4 h-4" />
          {t.tabSettings}
        </button>
      </div>

      {/* SUCCESS ALERTS */}
      {isSavedSuccessfully && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3 text-emerald-400 text-xs font-bold shadow-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{t.alertSaved}</span>
        </motion.div>
      )}

      {/* RENDER ACTIVE TAB */}

      {/* 1. PROFILE SECTION VIEW */}
      {currentSubTab === 'profile' && (
        <>
          {!isEditing && profile.name ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-[#0F172A] rounded-[32px] border border-slate-100 dark:border-slate-850 shadow-sm overflow-hidden"
            >
              <div className="p-6 md:p-8 space-y-8">
                {/* Header with edit button */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-5">
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-white">{t.overviewTitle}</h2>
                    <p className="text-xs text-slate-400">{t.overviewDesc}</p>
                  </div>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-black transition-all cursor-pointer border border-transparent dark:border-slate-700"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    {t.btnEdit}
                  </button>
                </div>

                {/* Profile Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Profile Image View */}
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col items-center justify-center text-center space-y-3">
                    {photoURL ? (
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-indigo-500 shadow-sm">
                        <img src={photoURL} alt={name} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-indigo-50/20 border border-indigo-500/20 flex items-center justify-center text-4xl">
                        {currentAvatarEmoji}
                      </div>
                    )}
                    <div>
                      <h4 className="text-sm font-bold text-slate-850 dark:text-white">{name}</h4>
                      <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-0.5">{t.verifiedStudent}</p>
                    </div>
                  </div>

                  {/* Bio Stats Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-1">{t.formAge}</span>
                      <p className="text-sm font-bold text-slate-750 dark:text-slate-200">{age} {t.yearsOld}</p>
                    </div>
                    
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-1">{t.formClass}</span>
                      <p className="text-sm font-bold text-slate-750 dark:text-slate-200">
                        {isMalayalam 
                          ? (currentClass === 'Class 10' ? 'പത്താം ക്ലാസ്' : currentClass === 'Class 11' ? 'പ്ലസ് വൺ' : currentClass === 'Class 12' ? 'പ്ലസ് ടു' : currentClass === 'ITI' ? 'ITI വിദ്യാർത്ഥി' : currentClass === 'Polytechnic' ? 'പോളിടെക്നിക്' : currentClass === 'Graduate' ? 'ബിരുദ വിദ്യാർത്ഥി' : 'ബിരുദാനന്തര ബിരുദധാരി') 
                          : currentClass}
                      </p>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-850 col-span-2">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-1">{t.formDistrict}</span>
                      <p className="text-sm font-bold text-slate-750 dark:text-slate-200 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-indigo-500" />
                        {district}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Saved Interests tags */}
                <div className="border-t border-slate-100 dark:border-slate-850 pt-6">
                  <span className="text-xs font-bold text-slate-400 block uppercase tracking-wider mb-3">{t.formInterests}</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedInterests.length > 0 ? (
                      selectedInterests.map((interest) => (
                        <span key={interest} className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold rounded-xl">
                          {interest}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400 font-semibold italic">{isMalayalam ? 'താൽപ്പര്യങ്ങളൊന്നും തിരഞ്ഞെടുത്തിട്ടില്ല.' : 'No interests configured yet.'}</span>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-[#0F172A] rounded-[32px] border border-slate-100 dark:border-slate-850 shadow-sm"
            >
              <form onSubmit={handleSave} className="p-6 md:p-8 space-y-8 text-slate-700 dark:text-slate-300">
                <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-850 pb-5">
                  <h2 className="text-lg font-bold text-slate-850 dark:text-white">{t.heroSetup}</h2>
                  <p className="text-xs text-slate-400">{t.overviewDesc}</p>
                </div>

                {/* Text fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="student-name" className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      {t.formName}
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isMalayalam ? 'ഉദാഹരണത്തിന്: രാഹുൽ കെ.' : 'e.g. Rahul K.'}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-850 dark:text-white text-sm font-semibold"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="student-age" className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      {t.formAge}
                    </label>
                    <input
                      id="student-age"
                      type="number"
                      required
                      min="12"
                      max="40"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 17"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-850 dark:text-white text-sm font-semibold"
                    />
                  </div>
                </div>

                {/* Avatar and photo selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-850 pt-6">
                  {/* Emoji selector */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      {t.formAvatar}
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {AVATARS.map((av) => (
                        <button
                          key={av.id}
                          type="button"
                          onClick={() => setSelectedAvatar(av.id)}
                          className={`p-3 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                            selectedAvatar === av.id
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 ring-2 ring-indigo-500/10'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-650 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-3xl">{av.emoji}</span>
                          <span className="text-[10px] font-bold mt-1.5">{isMalayalam ? av.labelML : av.labelEN}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Photo Drag Drop */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      {t.formPhoto}
                    </label>
                    
                    {photoURL ? (
                      <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-300">
                            <img src={photoURL} alt="Profile preview" className="w-full h-full object-cover" />
                          </div>
                          <span className="text-xs text-slate-400 font-bold">{isMalayalam ? 'കസ്റ്റം ഫോട്ടോ അപ്‌ലോഡ് ചെയ്തു' : 'Custom image configured'}</span>
                        </div>
                        <button
                          type="button"
                          onClick={removePhoto}
                          className="p-2 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-lg transition-all cursor-pointer"
                          title={t.photoRemove}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all relative cursor-pointer ${
                          isDragging
                            ? 'border-indigo-500 bg-indigo-500/10'
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-350 bg-slate-50 dark:bg-slate-900'
                        }`}
                      >
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoChange}
                          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                        />
                        <div className="space-y-2">
                          <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mx-auto">
                            {uploading ? (
                              <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <Upload className="w-5 h-5" />
                            )}
                          </div>
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {uploading ? t.photoUploading : t.photoDrag}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Class Status and District Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-850 pt-6">
                  {/* Custom Styled Select Class */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      {t.formClass}
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { id: 'Class 10', label: isMalayalam ? 'പത്താം ക്ലാസ്' : 'Class 10', desc: isMalayalam ? 'എസ്.എസ്.എൽ.സി കഴിഞ്ഞവർ' : 'Completed SSLC' },
                        { id: 'Class 12', label: isMalayalam ? 'പ്ലസ് ടു' : 'Class 12', desc: isMalayalam ? 'ഹയർ സെക്കൻഡറി കഴിഞ്ഞവർ' : 'Completed HSE' },
                        { id: 'ITI', label: isMalayalam ? 'ITI വിദ്യാർത്ഥി' : 'ITI Student', desc: isMalayalam ? 'സാങ്കേതിക പരിശീലനം' : 'Technical Trade' },
                        { id: 'Polytechnic', label: isMalayalam ? 'പോളിടെക്നിക്' : 'Polytechnic', desc: isMalayalam ? 'ഡിപ്ലോമ കോഴ്സുകൾ' : 'Diploma Seekers' },
                        { id: 'Graduate', label: isMalayalam ? 'ബിരുദധാരി' : 'Graduate', desc: isMalayalam ? 'ഡിഗ്രി പൂർത്തിയാക്കിയവർ' : 'Undergraduate' },
                        { id: 'Postgraduate', label: isMalayalam ? 'ബിരുദാനന്തര ബിരുദധാരി' : 'Postgraduate', desc: isMalayalam ? 'ഉന്നത വിദ്യാഭ്യാസം' : 'Master Degree' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCurrentClass(item.id as any)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            currentClass === item.id
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 ring-2 ring-indigo-500/10'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-650 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-xs font-bold">{item.label}</span>
                          <span className="text-[9px] text-slate-400 font-normal mt-1 block leading-relaxed">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Kerala District Selector */}
                  <div className="space-y-3">
                    <label htmlFor="student-district" className="block text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-indigo-500" />
                      {t.formDistrict}
                    </label>
                    <select
                      id="student-district"
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-850 dark:text-white text-sm font-bold"
                    >
                      <option value="">{t.selectDistrict}</option>
                      {districtsList.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Interests section */}
                <div className="border-t border-slate-100 dark:border-slate-850 pt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                      <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      {t.formInterests}
                    </label>
                    <p className="text-xs text-slate-400">{t.formInterestsDesc}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {interestOptions.map((interest) => {
                      const isSelected = selectedInterests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => handleInterestToggle(interest)}
                          className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 font-bold'
                              : 'bg-white dark:bg-slate-900 border-slate-150 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all shrink-0 ${
                            isSelected ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950'
                          }`}>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="truncate">{interest}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Actions row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-850 pt-6">
                  <div className="text-xs text-slate-400 font-medium">
                    {t.syncMsg}
                  </div>
                  
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    {profile.name && (
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="px-5 py-3 bg-slate-150 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition-all cursor-pointer w-full sm:w-auto text-center border border-transparent dark:border-slate-700"
                      >
                        {t.btnCancel}
                      </button>
                    )}
                    
                    <button
                      type="submit"
                      id="save-profile-btn"
                      className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20 active:scale-95 transition-all w-full sm:w-auto text-sm cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      {t.btnSave}
                    </button>
                  </div>
                </div>

              </form>
            </motion.div>
          )}

          {/* Core Profile Overview Badges */}
          {profile.name && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div className="bg-white dark:bg-[#0F172A] p-5 rounded-[24px] border border-slate-100 dark:border-slate-850 text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">{t.statProfile}</span>
                <div className="text-lg font-bold text-slate-800 dark:text-white">{profile.name}</div>
                <span className="inline-block mt-2 bg-indigo-500/10 text-indigo-400 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  {profile.currentClass || t.statNotSet}
                </span>
              </div>

              <div className="bg-white dark:bg-[#0F172A] p-5 rounded-[24px] border border-slate-100 dark:border-slate-850 text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">{t.statRegion}</span>
                <div className="text-lg font-bold text-slate-800 dark:text-white">{profile.district || t.statNotSet}</div>
                <span className="inline-block mt-2 bg-indigo-500/10 text-indigo-400 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  {t.statKerala}
                </span>
              </div>

              <div className="bg-white dark:bg-[#0F172A] p-5 rounded-[24px] border border-slate-100 dark:border-slate-850 text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">{t.statInterests}</span>
                <div className="text-lg font-bold text-slate-800 dark:text-white">{selectedInterests.length} {t.statFields}</div>
                <span className="inline-block mt-2 bg-indigo-500/10 text-indigo-400 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  {t.statCurated}
                </span>
              </div>
            </motion.div>
          )}
        </>
      )}

      {/* 2. ADMISSIONS ALERTS / LIVE BULLETINS */}
      {currentSubTab === 'alerts' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-slate-950 text-white rounded-[32px] p-6 md:p-8 border border-slate-900 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="space-y-1.5 relative z-10">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-500/25 text-indigo-300 text-[10px] font-black uppercase tracking-wider">
                🔔 Live Allotment & CAP Bulletins
              </span>
              <h2 className="text-xl md:text-3xl font-extrabold tracking-tight">{t.alertsTitle}</h2>
              <p className="text-slate-300 text-xs max-w-2xl font-semibold leading-relaxed">
                {t.alertsDesc}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {localNotifications.map((notif, idx) => (
              <div key={idx} className="p-5 bg-white dark:bg-[#0F172A] border border-slate-100 dark:border-slate-850 rounded-2xl flex flex-col md:flex-row items-start justify-between gap-4 hover:border-slate-200 dark:hover:border-slate-800 transition-all shadow-xs">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-[9px] bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 text-indigo-700 dark:text-indigo-400 font-black px-2 py-0.5 rounded-full uppercase">
                      {notif.category}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">{notif.time}</span>
                  </div>
                  <h4 className="text-sm font-black text-slate-850 dark:text-white">{notif.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">{notif.desc}</p>
                </div>
                <a
                  href={notif.link}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="py-2.5 px-4 bg-slate-950 dark:bg-indigo-600 dark:hover:bg-indigo-700 hover:bg-slate-900 text-white font-black text-[10px] rounded-xl uppercase tracking-wider shrink-0 transition-all cursor-pointer text-center"
                >
                  {t.officialLink}
                </a>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 3. APP SETTINGS VIEW */}
      {currentSubTab === 'settings' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#0F172A] rounded-[32px] border border-slate-100 dark:border-slate-850 shadow-sm p-6 md:p-8 space-y-8"
        >
          <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-850 pb-5">
            <h2 className="text-lg font-bold text-slate-850 dark:text-white">{t.settingsTitle}</h2>
            <p className="text-xs text-slate-400">{t.settingsDesc}</p>
          </div>

          <div className="space-y-6">
            {/* Theme selector */}
            {setTheme && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-850 rounded-2xl gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">{t.themeLabel}</h4>
                  <p className="text-[11px] text-slate-400 font-medium">{t.themeSub}</p>
                </div>
                <button
                  onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                  className="px-4 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center gap-2 shrink-0 justify-center cursor-pointer shadow-xs"
                >
                  {theme === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
                  {theme === 'dark' ? t.themeDark : t.themeLight}
                </button>
              </div>
            )}

            {/* Language Toggle */}
            {onLanguageToggle && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-850 rounded-2xl gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">{t.langLabel}</h4>
                  <p className="text-[11px] text-slate-400 font-medium">{t.langSub}</p>
                </div>
                <button
                  onClick={onLanguageToggle}
                  className="px-4 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shrink-0 cursor-pointer shadow-md shadow-indigo-600/10 flex items-center gap-1.5 justify-center"
                >
                  <span>🌐</span>
                  <span>{t.switchLang}</span>
                </button>
              </div>
            )}

            {/* Simulated Architecture status (no logs or telemetry, humble status display) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-850">
              <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">{t.accountTier}</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{t.tierDesc}</p>
              </div>
              
              <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">{t.dataCenter}</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{t.dataDesc}</p>
              </div>
            </div>

          </div>
        </motion.div>
      )}

    </div>
  );
}
