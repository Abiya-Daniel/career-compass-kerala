import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  MapPin, 
  Navigation, 
  Map, 
  Compass, 
  Search, 
  Sparkles, 
  Clock, 
  ArrowRight, 
  Info, 
  Phone, 
  Mail, 
  School,
  CheckCircle,
  Car,
  Heart,
  Share2,
  Building,
  Bus,
  Wifi,
  BookOpen,
  Award,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Trash2,
  SlidersHorizontal,
  X,
  Zap
} from 'lucide-react';
import { College } from '../types';
import { collegesData } from '../data/colleges';

// TRANSLATION ENGINE (EN / ML)
const TRANSLATIONS = {
  EN: {
    title: "Explore Kerala's Educational Ecosystem",
    subTitle: "Kerala Spatial Intelligence Portal",
    desc: "Interact with our state-of-the-art geographical directory. Find colleges in your home district, calculate physical distance and travel times from major train stations, or plan your single-window CAP travel route.",
    searchPlaceholder: "Search colleges, courses, or districts...",
    allDistricts: "All Districts",
    selectDistrict: "Select Your Target District",
    filterType: "Institution Type",
    filterCategory: "Category",
    gpsTracker: "GPS Radial Distance Estimator",
    setStation: "Set GPS Station",
    travelRadius: "Travel Radius (KM)",
    milesAway: "km away",
    minsTravel: "mins travel",
    roadRoute: "Road Route",
    routePlanner: "Single Window CAP Route Planner",
    routeDesc: "Kerala’s CAP (Centralized Admission Process) often requires parents and students to visit colleges physically for option registration, document verification, or hostel verification. Plan your path below:",
    chooseCollege: "Choose your admitted / goal college",
    step1: "STEP 1: TRANSPORT & TRAVEL PATH",
    step1Title: "Arriving at College",
    step1Desc: "To reach this college, take the nearest rail link to the district, then catch a direct state bus (KSRTC) or auto to the local campus.",
    step2: "STEP 2: ALLOTMENT ADMISSION",
    step2Title: "Document Checklist",
    step3: "STEP 3: LOCAL FACILITIES & HOSTELS",
    step3Title: "Accommodation Verify",
    step3Desc: "Verify college-run hostels or neighborhood PG rooms accredited by the collegiate directorate during your physical admission round.",
    popularDegrees: "Popular Degrees Offered",
    visitWebsite: "Visit website →",
    contactDesk: "Admissions Contact Desk",
    compareColleges: "Compare Colleges",
    savedPlaces: "Bookmarked Campus Hub",
    aiSpatialRec: "Compass AI Spatial Matcher",
    askAi: "Ask AI for local matches...",
    findMatches: "Match Campus with AI",
    mapPlotter: "2D Spatial Map Plotter",
    mapScale: "GPS Resolution: 1:1,000,000 scale",
    activeSelected: "Selected Location Active",
    clgDetails: "Institution Specifications",
    facilities: "Campus Facilities",
    placements: "Placement Stats",
    compareBtn: "Add to Compare",
    removeBtn: "Remove",
    viewCompare: "View Side-by-Side Comparison",
    noSaved: "No campuses bookmarked yet. Tap the heart icon on any college specification card!",
    naacGrade: "NAAC Grade",
    address: "Campus Address",
    allTypes: "All Types",
    allCats: "All Categories",
    transitLinks: "Nearby Transit Links",
    landmark: "District Landmark",
    colleges: "Colleges",
    universities: "Universities"
  },
  ML: {
    title: "കേരളത്തിലെ വിദ്യാഭ്യാസ മേഖല പര്യവേക്ഷണം ചെയ്യുക",
    subTitle: "കേരള സ്പേഷ്യൽ ഇന്റലിജൻസ് പോർട്ടൽ",
    desc: "കേരളത്തിലെ പ്രമുഖ കോളേജുകളും സർവ്വകലാശാലകളും മാപ്പിലൂടെ കണ്ടെത്തുക. നിങ്ങളുടെ ജില്ലയിലെ കോളേജുകൾ തിരഞ്ഞെടുക്കുക, റെയിൽവേ സ്റ്റേഷനിൽ നിന്നുള്ള ദൂരവും യാത്രാസമയവും കണക്കാക്കുക, അല്ലെങ്കിൽ നിങ്ങളുടെ പ്രവേശന യാത്ര കൃത്യമായി പ്ലാൻ ചെയ്യുക.",
    searchPlaceholder: "കോളേജുകൾ, കോഴ്സുകൾ, ജില്ലകൾ തിരയുക...",
    allDistricts: "എല്ലാ ജില്ലകളും",
    selectDistrict: "നിങ്ങളുടെ ജില്ല തിരഞ്ഞെടുക്കുക",
    filterType: "സ്ഥാപനത്തിന്റെ തരം",
    filterCategory: "വിഭാഗം",
    gpsTracker: "ജിപിഎസ് റേഡിയസ് ദൂര കണക്കുകൂട്ടൽ",
    setStation: "ജിപിഎസ് സ്റ്റേഷൻ തിരഞ്ഞെടുക്കുക",
    travelRadius: "യാത്രാ പരിധി (കി.മീ)",
    milesAway: "കി.മീ ദൂരം",
    minsTravel: "മിനിറ്റ് യാത്ര",
    roadRoute: "റോഡ് മാർഗ്ഗം",
    routePlanner: "സിംഗിൾ വിൻഡോ ക്യാപ് റൂട്ട് പ്ലാനർ",
    routeDesc: "കേരളത്തിലെ ഏകജാലക പ്രവേശനത്തിൽ രേഖകളുടെ പരിശോധനയ്ക്കോ ഹോസ്റ്റൽ പ്രവേശനത്തിനായോ കോളേജുകൾ സന്ദർശിക്കേണ്ടി വരാം. നിങ്ങളുടെ യാത്ര താഴെ പ്ലാൻ ചെയ്യുക:",
    chooseCollege: "നിങ്ങളുടെ കോളേജ് തിരഞ്ഞെടുക്കുക",
    step1: "ഘട്ടം 1: യാത്രാ മാർഗ്ഗം",
    step1Title: "കോളേജിൽ എത്തിച്ചേരാൻ",
    step1Desc: "ഈ കോളേജിൽ എത്തിച്ചേരാൻ ഏറ്റവും അടുത്തുള്ള റെയിൽവേ സ്റ്റേഷനിൽ ഇറങ്ങി നേരിട്ടുള്ള കെ.എസ്.ആർ.ടി.സി ബസ് അല്ലെങ്കിൽ ഓട്ടോ തിരഞ്ഞെടുക്കുക.",
    step2: "ഘട്ടം 2: അലോട്ട്മെന്റ് പ്രവേശനം",
    step2Title: "ആവശ്യമായ രേഖകൾ",
    step3: "ഘട്ടം 3: താമസ സൗകര്യങ്ങൾ",
    step3Title: "ഹോസ്റ്റൽ സൗകര്യം ഉറപ്പാക്കുക",
    step3Desc: "പ്രവേശന സമയത്ത് തന്നെ കോളേജ് ഹോസ്റ്റലുകളോ മറ്റ് അംഗീകൃത പേയിംഗ് ഗസ്റ്റ് മുറികളോ നേരിട്ട് കണ്ട് ബോധ്യപ്പെടുക.",
    popularDegrees: "പ്രധാന കോഴ്സുകൾ",
    visitWebsite: "വെബ്സൈറ്റ് സന്ദർശിക്കുക →",
    contactDesk: "പ്രവേശന വിഭാഗം കോൺടാക്ട്",
    compareColleges: "കോളേജുകൾ താരതമ്യം ചെയ്യുക",
    savedPlaces: "സേവ് ചെയ്ത കോളേജുകൾ",
    aiSpatialRec: "AI സ്പേഷ്യൽ മാച്ചർ",
    askAi: "AI നിർദ്ദേശങ്ങൾക്കായി...",
    findMatches: "AI ക്യാമ്പസ് മാച്ച് കണ്ടെത്തുക",
    mapPlotter: "2D മാപ്പ് പ്ലോട്ടർ",
    mapScale: "മാപ്പ് സ്കെയിൽ: 1:1,000,000",
    activeSelected: "തിരഞ്ഞെടുത്ത ക്യാമ്പസ് കാണിക്കുന്നു",
    clgDetails: "സ്ഥാപനത്തിന്റെ വിവരങ്ങൾ",
    facilities: "ക്യാമ്പസ് സൗകര്യങ്ങൾ",
    placements: "പ്ലേസ്മെന്റ് വിവരങ്ങൾ",
    compareBtn: "താരതമ്യം ചെയ്യുക",
    removeBtn: "ഒഴിവാക്കുക",
    viewCompare: "താരതമ്യം കാണുക",
    noSaved: "കോളേജുകളൊന്നും ഇതുവരെ സേവ് ചെയ്തിട്ടില്ല. ഇഷ്ടമുള്ള കോളേജ് വിവരങ്ങളിലെ ഹാർട്ട് ഐക്കൺ ക്ലിക്ക് ചെയ്യുക!",
    naacGrade: "നാക്ക് ഗ്രേഡ്",
    address: "വിലാസം",
    allTypes: "എല്ലാ ഇനങ്ങളും",
    allCats: "എല്ലാ വിഭാഗങ്ങളും",
    transitLinks: "അടുത്തുള്ള പ്രധാന സ്റ്റേഷനുകൾ",
    landmark: "പ്രധാന ആകർഷണം",
    colleges: "കോളേജുകൾ",
    universities: "സർവകലാശാലകൾ"
  }
};

// CAMPUS IMAGE GALLERY PROVIDER (6-10 real photographs per layout)
const getCampusGallery = (id: string): string[] => {
  const genericGalleries = [
    [
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523580494863-6f3031224574?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?auto=format&fit=crop&w=800&q=80'
    ],
    [
      'https://images.unsplash.com/photo-1523580494863-6f3031224574?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584515901107-d1796d309225?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80'
    ],
    [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584515901107-d1796d309225?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'
    ]
  ];
  const charSum = id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return genericGalleries[charSum % genericGalleries.length];
};

// METADATA FOR KERALA'S 14 DISTRICTS (images + highlights + educational metrics)
const DISTRICT_META: Record<string, { image: string; tag: string; colleges: number; universities: number; lat: number; lng: number }> = {
  'Thiruvananthapuram': {
    image: 'https://images.unsplash.com/photo-1602216056096-3c40cc0c9944?auto=format&fit=crop&w=600&q=80',
    tag: 'Political & Academic Capital of Kerala',
    colleges: 142,
    universities: 3,
    lat: 8.5241,
    lng: 76.9366
  },
  'Kollam': {
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
    tag: 'Cashew Trade & Scenic Backwaters Heritage',
    colleges: 84,
    universities: 1,
    lat: 8.8932,
    lng: 76.6141
  },
  'Pathanamthitta': {
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80',
    tag: 'Pilgrim Capital of Kerala with Lush Forests',
    colleges: 41,
    universities: 0,
    lat: 9.2648,
    lng: 76.7870
  },
  'Alappuzha': {
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80',
    tag: 'Venice of the East & Coir Industry Hub',
    colleges: 62,
    universities: 0,
    lat: 9.4981,
    lng: 76.3388
  },
  'Kottayam': {
    image: 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=600&q=80',
    tag: 'Land of Letters, Latex, and Majestic Lakes',
    colleges: 95,
    universities: 1,
    lat: 9.5916,
    lng: 76.5222
  },
  'Idukki': {
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    tag: 'Powerhouse of Kerala & Premium Tea Hills',
    colleges: 38,
    universities: 0,
    lat: 9.8500,
    lng: 77.1000
  },
  'Ernakulam': {
    image: 'https://images.unsplash.com/photo-1565017229239-014fcfb2b730?auto=format&fit=crop&w=600&q=80',
    tag: 'Commercial, Port & High-Tech Capital',
    colleges: 168,
    universities: 4,
    lat: 9.9816,
    lng: 76.2999
  },
  'Thrissur': {
    image: 'https://images.unsplash.com/photo-1616611890487-173ee0a82b99?auto=format&fit=crop&w=600&q=80',
    tag: 'Cultural Capital & Ayurvedic Center',
    colleges: 110,
    universities: 2,
    lat: 10.5276,
    lng: 76.2144
  },
  'Palakkad': {
    image: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=600&q=80',
    tag: 'Gateway City, Granary & Wind Power Hills',
    colleges: 76,
    universities: 1,
    lat: 10.7867,
    lng: 76.6547
  },
  'Malappuram': {
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80',
    tag: 'Fast Growing Education & Football Hub',
    colleges: 115,
    universities: 1,
    lat: 11.0510,
    lng: 76.0711
  },
  'Kozhikode': {
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80',
    tag: 'Historic Trade, Spices & Literature Haven',
    colleges: 103,
    universities: 1,
    lat: 11.2588,
    lng: 75.7804
  },
  'Wayanad': {
    image: 'https://images.unsplash.com/photo-1618083707368-b3823daa2726?auto=format&fit=crop&w=600&q=80',
    tag: 'High Altitude Rainforests & Wildlife Haven',
    colleges: 29,
    universities: 0,
    lat: 11.6854,
    lng: 76.1320
  },
  'Kannur': {
    image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&w=600&q=80',
    tag: 'Land of Looms, Folklores and Drive-in Beaches',
    colleges: 78,
    universities: 1,
    lat: 11.8745,
    lng: 75.3704
  },
  'Kasaragod': {
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
    tag: 'Saptabhasha Sangamabhoomi (Seven Languages)',
    colleges: 35,
    universities: 1,
    lat: 12.5102,
    lng: 74.9852
  }
};

const travelSourceCoordinates: Record<string, { lat: number; lng: number }> = {
  'Thiruvananthapuram': { lat: 8.5241, lng: 76.9366 },
  'Kollam': { lat: 8.8932, lng: 76.6141 },
  'Kochi': { lat: 9.9816, lng: 76.2999 },
  'Kottayam': { lat: 9.5916, lng: 76.5222 },
  'Thrissur': { lat: 10.5276, lng: 76.2144 },
  'Palakkad': { lat: 10.7867, lng: 76.6547 },
  'Kozhikode': { lat: 11.2588, lng: 75.7804 },
  'Kannur': { lat: 11.8745, lng: 75.3704 }
};

export default function KeralaExplorerPage({ activeLanguage = 'EN' }: { activeLanguage?: 'EN' | 'ML' }) {
  // Translate helper
  const t = TRANSLATIONS[activeLanguage];

  const [activeTab, setActiveTab] = useState<'map' | 'nearby' | 'routes'>('map');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Ernakulam');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom Filters
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  
  // GPS/Nearby states
  const [gpsSource, setGpsSource] = useState<string>('Kochi');
  const [gpsRadius, setGpsRadius] = useState<number>(50);

  // Focus and Selection
  const [focusedCollege, setFocusedCollege] = useState<College | null>(collegesData[0]);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Bookmark / Save feature
  const [savedColleges, setSavedColleges] = useState<string[]>(() => {
    const local = localStorage.getItem('compass_saved_campuses');
    return local ? JSON.parse(local) : [];
  });

  // Compare College system
  const [compareList, setCompareList] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // AI spatial intelligence matches
  const [aiSelectedStream, setAiSelectedStream] = useState<string>('Engineering');
  const [isAiMatching, setIsAiMatching] = useState(false);
  const [aiMatches, setAiMatches] = useState<College[]>([]);

  // Sync saved to localStorage
  useEffect(() => {
    localStorage.setItem('compass_saved_campuses', JSON.stringify(savedColleges));
  }, [savedColleges]);

  const toggleSave = (id: string) => {
    setSavedColleges(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleCompare = (id: string) => {
    setCompareList(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      } else {
        if (prev.length >= 3) return prev; // max 3
        return [...prev, id];
      }
    });
  };

  // Run mock AI spatial match with rich animation
  const runAiSpatialMatch = () => {
    setIsAiMatching(true);
    setAiMatches([]);
    setTimeout(() => {
      // Find 3 colleges matching the stream type
      const matched = collegesData.filter(c => c.type.toLowerCase().includes(aiSelectedStream.toLowerCase()) || 
                                              c.popularCourses.some(pc => pc.toLowerCase().includes(aiSelectedStream.toLowerCase()))
      ).slice(0, 3);
      setAiMatches(matched);
      setIsAiMatching(false);
    }, 1500);
  };

  // Search, District & Category/Type matching logic
  const filteredColleges = useMemo(() => {
    return collegesData.filter(c => {
      const matchesDistrict = c.district === selectedDistrict;
      const matchesSearch = searchQuery === '' || 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.popularCourses.some(pc => pc.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesType = typeFilter === 'All' || c.type === typeFilter;
      const matchesCat = categoryFilter === 'All' || c.category === categoryFilter;
      return matchesDistrict && matchesSearch && matchesType && matchesCat;
    });
  }, [selectedDistrict, searchQuery, typeFilter, categoryFilter]);

  // Nearby distance formulas
  const nearbyCollegesCalculated = useMemo(() => {
    const coords = travelSourceCoordinates[gpsSource] || travelSourceCoordinates['Kochi'];
    return collegesData.map(c => {
      if (!c.lat || !c.lng) return { ...c, distance: 999, duration: 999 };
      const R = 6371; // Earth radius
      const dLat = (c.lat - coords.lat) * Math.PI / 180;
      const dLng = (c.lng - coords.lng) * Math.PI / 180;
      const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(coords.lat * Math.PI / 180) * Math.cos(c.lat * Math.PI / 180) * 
        Math.sin(dLng/2) * Math.sin(dLng/2);
      const dist = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      const travelMins = Math.round((dist / 35) * 60); // 35 km/h avg

      return {
        ...c,
        distance: parseFloat(dist.toFixed(1)),
        duration: travelMins
      };
    }).filter(c => c.distance <= gpsRadius).sort((a, b) => a.distance - b.distance);
  }, [gpsSource, gpsRadius]);

  const currentGallery = useMemo(() => {
    if (!focusedCollege) return [];
    return getCampusGallery(focusedCollege.id);
  }, [focusedCollege]);

  // Select college from list/pins and auto-reset images
  const selectCollege = (col: College) => {
    setFocusedCollege(col);
    setActiveImageIndex(0);
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans text-slate-800">
      
      {/* 1. PREMIUM HERO WITH LANDSCAPE BACKGROUND */}
      <div className="relative rounded-[32px] overflow-hidden min-h-[340px] flex items-center justify-center border border-slate-850 shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 hover:scale-105"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1600&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 py-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
            {t.subTitle}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {t.title}
          </h1>
          <p className="text-slate-300 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed font-medium">
            {t.desc}
          </p>

          {/* FLOAT SEARCH AND FILTER */}
          <div className="pt-4 max-w-2xl mx-auto">
            <div className="relative flex items-center bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-1.5 shadow-xl">
              <Search className="w-5 h-5 text-slate-400 ml-3.5 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-transparent pl-3 pr-4 py-2 text-xs md:text-sm text-white focus:outline-none focus:ring-0 placeholder-slate-400 font-semibold"
              />
              <SlidersHorizontal className="w-4 h-4 text-slate-400 mr-3 hidden sm:block" />
            </div>
          </div>
        </div>
      </div>

      {/* TABS OVERVIEW BAR */}
      <div className="flex overflow-x-auto gap-2 p-1 bg-slate-100 rounded-2xl w-max scrollbar-none">
        {[
          { id: 'map', label: t.mapPlotter, icon: Map },
          { id: 'nearby', label: t.gpsTracker, icon: Navigation },
          { id: 'routes', label: t.routePlanner, icon: Compass }
        ].map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 2. MAP & PORTAL WORKSPACE */}
      <AnimatePresence mode="wait">
        {activeTab === 'map' && (
          <motion.div
            key="map"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* COLUMN 1: LEFT GLASS SIDEBAR (Col span 3) */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* SAVED PLACES CONTAINER */}
              <div className="bg-slate-50 border border-slate-150 rounded-[24px] p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                    {t.savedPlaces}
                  </h3>
                  <span className="text-[10px] bg-slate-200 text-slate-700 font-black px-2 py-0.5 rounded-md">
                    {savedColleges.length}
                  </span>
                </div>

                {savedColleges.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin pr-1">
                    {collegesData.filter(c => savedColleges.includes(c.id)).map(col => (
                      <div 
                        key={col.id}
                        onClick={() => selectCollege(col)}
                        className="flex items-center gap-2.5 p-2 bg-white hover:bg-indigo-50/50 border border-slate-150 rounded-xl cursor-pointer transition-colors group"
                      >
                        <img 
                          src={col.imageUrl} 
                          alt="" 
                          className="w-8 h-8 rounded-lg object-cover bg-slate-100" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[11px] font-black text-slate-800 truncate group-hover:text-indigo-600 transition-colors">{col.name}</h4>
                          <span className="text-[9px] text-slate-400 font-bold block">{col.district}</span>
                        </div>
                        <Trash2 
                          className="w-3.5 h-3.5 text-slate-300 hover:text-rose-500 transition-colors shrink-0" 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(col.id);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-450 leading-relaxed font-semibold">
                    {t.noSaved}
                  </p>
                )}
              </div>

              {/* AI SPATIAL MATCHING SYSTEM */}
              <div className="bg-slate-900 border border-slate-800 text-white rounded-[24px] p-5 space-y-4 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
                <div className="space-y-1.5 relative z-10">
                  <span className="text-[9px] text-indigo-400 font-black uppercase tracking-widest block flex items-center gap-1">
                    <Zap className="w-3 h-3 text-yellow-400" /> Powered by Compass AI
                  </span>
                  <h3 className="text-sm font-black tracking-tight">{t.aiSpatialRec}</h3>
                </div>

                <div className="space-y-3 relative z-10">
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Select Stream Interest</label>
                    <select
                      value={aiSelectedStream}
                      onChange={(e) => setAiSelectedStream(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-300 font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Engineering">Engineering & Technology</option>
                      <option value="Arts & Science">Arts, Science & Letters</option>
                      <option value="Medical">Medical & Bioscience</option>
                      <option value="Polytechnic">Polytechnic Diplomas</option>
                    </select>
                  </div>

                  <button
                    onClick={runAiSpatialMatch}
                    disabled={isAiMatching}
                    className="w-full py-2 bg-gradient-to-r from-indigo-500 to-emerald-500 text-slate-950 hover:opacity-90 font-black text-[10px] uppercase tracking-wider rounded-xl transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-slate-950 animate-spin" />
                    {isAiMatching ? 'Analyzing Campus Coordinates...' : t.findMatches}
                  </button>
                </div>

                {/* Match result cards */}
                {aiMatches.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-800 relative z-10">
                    {aiMatches.map(col => (
                      <div
                        key={col.id}
                        onClick={() => selectCollege(col)}
                        className="p-2 bg-slate-950/70 hover:bg-slate-950 border border-indigo-500/20 rounded-xl cursor-pointer transition-colors flex items-center gap-2"
                      >
                        <span className="text-xs bg-emerald-950 border border-emerald-500/20 text-emerald-400 font-black px-1.5 py-1 rounded-md shrink-0">
                          98% Match
                        </span>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-[10px] font-black text-white truncate">{col.name}</h4>
                          <span className="text-[9px] text-slate-400 block">{col.district}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* DISTRICT ACCREDITED SCHOOLS SUMMARY PANEL */}
              <div className="bg-slate-50 border border-slate-150 rounded-[24px] p-5 space-y-3.5 shadow-sm">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">{t.selectDistrict}</span>
                <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto scrollbar-thin pr-1">
                  {Object.keys(DISTRICT_META).map((d) => {
                    const isSelected = selectedDistrict === d;
                    return (
                      <button
                        key={d}
                        onClick={() => setSelectedDistrict(d)}
                        className={`px-2.5 py-2 rounded-xl text-[10px] font-black transition-all cursor-pointer text-left border ${
                          isSelected
                            ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-sm'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* COLUMN 2: CENTER MAP VIEWPORT & DISTRICT METRICS (Col span 5) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* ADVANCED FILTERING ACTION BAR */}
              <div className="flex flex-wrap gap-2 items-center bg-slate-50 border border-slate-150 p-2.5 rounded-2xl shadow-sm">
                <div className="flex items-center gap-1 shrink-0 px-2 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filters:
                </div>
                
                {/* Type Selection */}
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-700 focus:outline-none"
                >
                  <option value="All">{t.allTypes}</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Arts & Science">Arts & Science</option>
                  <option value="Medical">Medical</option>
                  <option value="Polytechnic">Polytechnic</option>
                  <option value="Technical/Vocational">Vocational</option>
                </select>

                {/* Category Selection */}
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-700 focus:outline-none"
                >
                  <option value="All">{t.allCats}</option>
                  <option value="Government">Government Only</option>
                  <option value="Private">Private Only</option>
                </select>
              </div>

              {/* 2D VISUAL COORDINATE MAP WITH GRIDLINES */}
              <div className="bg-slate-950 rounded-[32px] p-5 border border-slate-800 shadow-2xl relative overflow-hidden h-[540px] flex flex-col justify-between text-white">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Lat/Lng Technical overlays */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-[20%] left-0 right-0 border-t border-slate-800/40 text-[8px] text-slate-500 pl-3">12.0° N</div>
                  <div className="absolute top-[40%] left-0 right-0 border-t border-slate-800/40 text-[8px] text-slate-500 pl-3">11.0° N</div>
                  <div className="absolute top-[60%] left-0 right-0 border-t border-slate-800/40 text-[8px] text-slate-500 pl-3">10.0° N</div>
                  <div className="absolute top-[80%] left-0 right-0 border-t border-slate-800/40 text-[8px] text-slate-500 pl-3">9.0° N</div>
                </div>

                {/* Map Floating Header */}
                <div className="relative z-10 bg-slate-900/80 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800 text-xs w-full flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h4 className="font-extrabold text-teal-400 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                      <Globe className="w-3.5 h-3.5 animate-spin" />
                      {t.mapPlotter}
                    </h4>
                    <p className="text-[10px] text-slate-350 font-semibold">
                      District Focus: <span className="text-white font-bold">{selectedDistrict}</span> ({filteredColleges.length} campuses plotted)
                    </p>
                  </div>
                  <span className="text-[9px] bg-slate-950 text-emerald-400 font-bold px-2 py-1 rounded-lg border border-emerald-500/20 uppercase">
                    2D Space Live
                  </span>
                </div>

                {/* Live Coastline Map Drawing */}
                <div className="relative z-5 flex-1 flex items-center justify-center p-4">
                  <div className="relative w-full max-w-[260px] h-full flex flex-col items-center justify-around border-l border-r border-dashed border-slate-850/40">
                    
                    {/* Pulsing Highlight on selected District Center */}
                    {(() => {
                      const meta = DISTRICT_META[selectedDistrict];
                      if (meta) {
                        const topPct = ((12.6 - meta.lat) / (12.6 - 8.2)) * 100;
                        const leftPct = ((meta.lng - 74.5) / (77.2 - 74.5)) * 100;
                        const topVal = Math.min(Math.max(topPct, 5), 92);
                        const leftVal = Math.min(Math.max(leftPct, 10), 90);
                        return (
                          <div 
                            style={{ top: `${topVal}%`, left: `${leftVal}%` }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                          >
                            <span className="relative flex h-14 w-14 items-center justify-center">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/20 opacity-75" />
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 border border-white" />
                            </span>
                          </div>
                        );
                      }
                      return null;
                    })()}

                    {/* Coordinates Plotting for filtered colleges */}
                    {filteredColleges.map((col) => {
                      if (!col.lat || !col.lng) return null;
                      const topPct = ((12.6 - col.lat) / (12.6 - 8.2)) * 100;
                      const leftPct = ((col.lng - 74.5) / (77.2 - 74.5)) * 100;
                      const topVal = Math.min(Math.max(topPct, 5), 92);
                      const leftVal = Math.min(Math.max(leftPct, 10), 90);

                      const isCurrentlyFocused = focusedCollege?.id === col.id;

                      return (
                        <button
                          key={col.id}
                          onClick={() => selectCollege(col)}
                          style={{ top: `${topVal}%`, left: `${leftVal}%` }}
                          className="absolute transition-transform duration-300 cursor-pointer focus:outline-none -translate-x-1/2 -translate-y-1/2 group z-20"
                          title={col.name}
                        >
                          <span className="relative flex h-5 w-5 items-center justify-center">
                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${isCurrentlyFocused ? 'bg-indigo-400' : 'bg-emerald-400'}`} />
                            <span className={`relative inline-flex rounded-full h-3 w-3 border border-slate-900 ${isCurrentlyFocused ? 'bg-indigo-400 scale-125' : 'bg-emerald-500 group-hover:bg-emerald-300'}`} />
                          </span>
                        </button>
                      );
                    })}

                    <span className="absolute top-4 left-4 text-[9px] font-black uppercase tracking-widest text-slate-600">North Malabar</span>
                    <span className="absolute top-1/2 left-8 text-[9px] font-black uppercase tracking-widest text-slate-600">Central Kerala</span>
                    <span className="absolute bottom-4 left-4 text-[9px] font-black uppercase tracking-widest text-slate-600">Travancore Coast</span>
                  </div>
                </div>

                {/* Map Footer Bar */}
                <div className="relative z-10 text-[9px] text-slate-400 font-bold bg-slate-900/60 p-3 rounded-xl border border-slate-850 flex items-center justify-between">
                  <span>{t.mapScale}</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /> {t.activeSelected}</span>
                </div>
              </div>

              {/* LISTING OF COLLEGES PLOTTED IN THE SELECTED DISTRICT */}
              <div className="space-y-4">
                <div className="border-b border-slate-150 pb-2">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                    {t.allDistricts} ({filteredColleges.length} {t.colleges})
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {filteredColleges.map((col) => (
                    <div 
                      key={col.id} 
                      onClick={() => selectCollege(col)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 ${
                        focusedCollege?.id === col.id 
                          ? 'bg-slate-50 border-indigo-500/40 shadow-md ring-1 ring-indigo-500/10' 
                          : 'bg-white border-slate-150 hover:border-slate-350'
                      }`}
                    >
                      <div className="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                        <img 
                          src={col.imageUrl} 
                          alt="" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[8px] bg-slate-100 border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded uppercase font-black">
                            {col.type}
                          </span>
                          <span className="text-[8px] bg-emerald-50 border border-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded uppercase font-black">
                            {col.category}
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-slate-900 truncate leading-snug">{col.name}</h4>
                        <p className="text-[10px] text-slate-400 font-bold truncate">📍 {col.address}</p>
                      </div>
                    </div>
                  ))}

                  {filteredColleges.length === 0 && (
                    <div className="text-center py-12 text-slate-400 text-xs font-bold bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                      No colleges matching filters in {selectedDistrict}.
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* COLUMN 3: RIGHT PANEL SLIDE-OUT DETAIL CAP SPECIFICATIONS (Col span 4) */}
            <div className="lg:col-span-4 space-y-6">
              {focusedCollege ? (
                <div className="bg-slate-50 border border-slate-150 rounded-[28px] p-5 space-y-5 shadow-sm sticky top-6">
                  
                  {/* DETAIL BOX TITLES */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] bg-slate-900 text-slate-200 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                        {focusedCollege.district} District
                      </span>
                      <span className="text-[9px] bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full uppercase font-black tracking-widest">
                        {t.naacGrade}: A++
                      </span>
                    </div>
                    <h3 className="text-base font-black text-slate-900 leading-snug pt-1">{focusedCollege.name}</h3>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">{focusedCollege.category} • {focusedCollege.type}</span>
                  </div>

                  {/* CAMPUS ROTATING IMAGE SLIDER (6-10 Photos support) */}
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-200 group shadow-inner">
                    <img 
                      src={currentGallery[activeImageIndex]} 
                      alt="Campus" 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Navigation handles */}
                    <button 
                      onClick={() => setActiveImageIndex(prev => prev > 0 ? prev - 1 : currentGallery.length - 1)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/45 hover:bg-black/70 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setActiveImageIndex(prev => prev < currentGallery.length - 1 ? prev + 1 : 0)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/45 hover:bg-black/70 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Lightbox toggle */}
                    <button 
                      onClick={() => setIsLightboxOpen(true)}
                      className="absolute top-2.5 right-2.5 p-1.5 bg-slate-950/60 hover:bg-slate-950/80 rounded-lg text-white backdrop-blur-xs cursor-pointer text-xs flex items-center gap-1 font-bold"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="absolute bottom-2.5 left-3 text-white text-[9px] font-bold tracking-widest bg-black/40 px-2 py-0.5 rounded-md">
                      {activeImageIndex + 1} / {currentGallery.length} CAMPUS SCENES
                    </div>
                  </div>

                  {/* QUICK ACTIONS ROW: SAVE, COMPARE, ROUTE */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => toggleSave(focusedCollege.id)}
                      className={`py-2 px-3 border rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        savedColleges.includes(focusedCollege.id)
                          ? 'bg-rose-50 border-rose-200 text-rose-600'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${savedColleges.includes(focusedCollege.id) ? 'fill-rose-500' : ''}`} />
                      {savedColleges.includes(focusedCollege.id) ? 'Bookmarked' : 'Bookmark'}
                    </button>

                    <button
                      onClick={() => toggleCompare(focusedCollege.id)}
                      className={`py-2 px-3 border rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        compareList.includes(focusedCollege.id)
                          ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Award className="w-4 h-4" />
                      {compareList.includes(focusedCollege.id) ? 'Compared' : t.compareBtn}
                    </button>
                  </div>

                  {/* COMPARISON QUICK BANNER */}
                  {compareList.length > 0 && (
                    <div className="bg-gradient-to-r from-indigo-950 to-slate-900 border border-indigo-500/20 rounded-xl p-3 text-white flex items-center justify-between text-[11px] font-bold">
                      <span className="flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-emerald-400 animate-bounce" />
                        {compareList.length} / 3 in deck
                      </span>
                      <button 
                        onClick={() => setShowCompareModal(true)}
                        className="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-lg text-[9px] font-black uppercase tracking-wider cursor-pointer transition-colors"
                      >
                        {t.viewCompare}
                      </button>
                    </div>
                  )}

                  {/* ADRESS DETAILS */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">{t.address}</span>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">📍 {focusedCollege.address}</p>
                  </div>

                  {/* TRANSIT & ESTIMATED GPS PATHWAYS TO NEAREST LINES */}
                  <div className="space-y-2 pt-3 border-t border-slate-200">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">{t.transitLinks}</span>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-600 font-bold">
                      <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-150">
                        <Bus className="w-4 h-4 text-slate-400 shrink-0" />
                        <div className="min-w-0">
                          <span className="text-[8px] text-slate-400 block font-bold">BUS STAND</span>
                          <span className="truncate block font-black">Local Terminal (~1.5 km)</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-150">
                        <School className="w-4 h-4 text-slate-400 shrink-0" />
                        <div className="min-w-0">
                          <span className="text-[8px] text-slate-400 block font-bold">RAIL STATION</span>
                          <span className="truncate block font-black">City Junction (~3.5 km)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ADMISSIONS DESK DETAILS */}
                  <div className="bg-slate-100 p-3.5 rounded-2xl space-y-2 border border-slate-200 text-[11px] font-bold text-slate-650">
                    <h4 className="text-[9px] text-slate-400 uppercase font-black">{t.contactDesk}</h4>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-450" />
                      <span>{focusedCollege.contactPhone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-450" />
                      <span>{focusedCollege.contactEmail || 'admissions@college.ac.in'}</span>
                    </div>
                  </div>

                  {/* LISTING COURSES OFFERED */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">{t.popularDegrees}</span>
                    <div className="flex flex-wrap gap-1">
                      {focusedCollege.popularCourses?.map((course, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-200/60 rounded text-[9px] font-bold text-slate-700">
                          🎓 {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CORE FACILITIES (As requested, Hostel, Library, Cafeteria, wifi, sports, lab) */}
                  <div className="space-y-2.5 pt-3 border-t border-slate-200">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">{t.facilities}</span>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-600 font-bold">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Aided Hostel Rooms</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Centenary Library</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Wifi className="w-3.5 h-3.5 text-sky-500" />
                        <span>Gigabit WiFi Campus</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-500" />
                        <span>Sports Turf & Gym</span>
                      </div>
                    </div>
                  </div>

                  {/* PLACEMENT STATS */}
                  <div className="space-y-2 pt-3 border-t border-slate-200">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">{t.placements}</span>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-black text-slate-700">
                        <span>AVERAGE SALARY package</span>
                        <span className="text-indigo-600 font-black">₹6.8 LPA</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-1.5 rounded-full" style={{ width: '82%' }} />
                      </div>
                    </div>
                  </div>

                  {/* OFFICIAL GATEWAY LINK */}
                  <a
                    href={focusedCollege.website}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full py-3 bg-slate-900 hover:bg-slate-950 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Globe className="w-4 h-4 text-emerald-400 animate-pulse" />
                    {t.visitWebsite}
                  </a>

                </div>
              ) : (
                <div className="text-center text-slate-400 font-bold text-xs py-12">
                  Please select any college on the map pin coordinates to show specifications.
                </div>
              )}
            </div>

            {/* DISTRICT CARDS (Direct from District Explorer specification) */}
            <div className="lg:col-span-12 space-y-4 pt-6 border-t border-slate-150">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-wide">
                  District Landmarks & Academic Densities
                </h3>
                <p className="text-xs text-slate-400 font-semibold uppercase">
                  Click on any district card to automatically highlight the coordinate overlays on the visual 2D map.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
                {Object.entries(DISTRICT_META).map(([d, meta]) => {
                  const isSelected = selectedDistrict === d;
                  return (
                    <div
                      key={d}
                      onClick={() => {
                        setSelectedDistrict(d);
                        const list = collegesData.filter(c => c.district === d);
                        if (list.length > 0) selectCollege(list[0]);
                      }}
                      className={`rounded-2xl border overflow-hidden cursor-pointer transition-all group ${
                        isSelected 
                          ? 'border-emerald-500 bg-emerald-50/15 ring-2 ring-emerald-500/20 scale-[1.01]' 
                          : 'border-slate-150 bg-white hover:border-slate-350 hover:shadow-md'
                      }`}
                    >
                      <div className="h-24 relative overflow-hidden bg-slate-100 shrink-0">
                        <img 
                          src={meta.image} 
                          alt={d}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <span className="absolute bottom-2 left-2 text-[11px] font-black text-white">{d}</span>
                      </div>
                      <div className="p-3 space-y-1">
                        <p className="text-[9px] text-slate-450 leading-tight font-semibold min-h-[24px] line-clamp-2">{meta.tag}</p>
                        <div className="flex gap-2 text-[9px] font-bold text-slate-600 pt-1.5 border-t border-slate-100">
                          <span>🎓 {meta.colleges} Colleges</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </motion.div>
        )}

        {/* TAB 2: RADIUS GPS TRACKER SECTION */}
        {activeTab === 'nearby' && (
          <motion.div
            key="nearby"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="p-6 space-y-6 bg-slate-50 border border-slate-150 rounded-[32px] shadow-sm"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-5 border-b border-slate-200 pb-5">
              <div className="space-y-1 text-center md:text-left">
                <h4 className="text-base font-black text-slate-900">{t.gpsTracker}</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Tracks physical road travel coordinates from major hubs to colleges</p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-400 font-black block uppercase tracking-wider">{t.setStation}</span>
                  <select
                    value={gpsSource}
                    onChange={(e) => setGpsSource(e.target.value)}
                    className="px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 shadow-xs"
                  >
                    <option value="Thiruvananthapuram">Trivandrum Central (TVC)</option>
                    <option value="Kochi">Kochi Ernakulam (ERS)</option>
                    <option value="Kollam">Kollam Junction (QLN)</option>
                    <option value="Kottayam">Kottayam Railway Station (KTYM)</option>
                    <option value="Thrissur">Thrissur Railway Station (TCR)</option>
                    <option value="Palakkad">Palakkad Town (PGT)</option>
                    <option value="Kozhikode">Calicut Railway Station (CLT)</option>
                    <option value="Kannur">Kannur Station (CAN)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-slate-400 font-black block uppercase tracking-wider">{t.travelRadius}</span>
                  <select
                    value={gpsRadius}
                    onChange={(e) => setGpsRadius(parseInt(e.target.value))}
                    className="px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 shadow-xs"
                  >
                    <option value="15">15 Kilometers</option>
                    <option value="25">25 Kilometers</option>
                    <option value="50">50 Kilometers</option>
                    <option value="100">100 Kilometers</option>
                    <option value="150">150 Kilometers</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                Institutes within {gpsRadius}km of {gpsSource} ({nearbyCollegesCalculated.length} found)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {nearbyCollegesCalculated.map((col, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => { selectCollege(col); setActiveTab('map'); }}
                    className="p-4 rounded-2xl border border-slate-150 hover:border-indigo-400 hover:shadow-md transition-all bg-white space-y-4 flex flex-col justify-between cursor-pointer group"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[8px] bg-slate-100 border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-black uppercase">
                          {col.type}
                        </span>
                        <span className="text-[10px] text-emerald-700 font-black flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full">
                          🚗 {col.distance} {t.milesAway}
                        </span>
                      </div>
                      <h5 className="font-extrabold text-slate-900 text-xs leading-snug group-hover:text-indigo-600 transition-colors">{col.name}</h5>
                      <p className="text-[10px] text-slate-400 font-semibold leading-relaxed line-clamp-2">📍 {col.address}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-bold">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-indigo-500" />
                        ~{col.duration} {t.minsTravel}
                      </span>
                      <span className="text-slate-400 uppercase tracking-widest text-[8.5px] font-black">{t.roadRoute}</span>
                    </div>
                  </div>
                ))}

                {nearbyCollegesCalculated.length === 0 && (
                  <div className="col-span-4 text-center py-12 text-slate-400 text-xs font-bold bg-white rounded-2xl border border-dashed border-slate-200">
                    No colleges found within {gpsRadius}km from {gpsSource}. Try expanding your search radius limit!
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: SINGLE WINDOW ROUTE PLANNER TIME SCENE */}
        {activeTab === 'routes' && (
          <motion.div
            key="routes"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="p-6 space-y-6 bg-slate-50 border border-slate-150 rounded-[32px] shadow-sm"
          >
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex items-center gap-2 text-indigo-950">
                <Navigation className="w-5 h-5 text-emerald-600 animate-spin" />
                <h3 className="text-sm font-black uppercase tracking-wider">{t.routePlanner}</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                {t.routeDesc}
              </p>

              <div className="space-y-1.5 pt-3 max-w-xl">
                <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider">{t.chooseCollege}</span>
                <select
                  value={focusedCollege?.id}
                  onChange={(e) => {
                    const col = collegesData.find(c => c.id === e.target.value);
                    if (col) selectCollege(col);
                  }}
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 shadow-xs"
                >
                  {collegesData.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.district})</option>
                  ))}
                </select>
              </div>
            </div>

            {focusedCollege && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                
                {/* Step 1 */}
                <div className="p-5 bg-white border border-slate-150 rounded-2xl space-y-3.5 shadow-xs flex flex-col justify-between hover:border-indigo-200 transition-colors">
                  <div className="space-y-3">
                    <span className="text-[8.5px] bg-amber-50 border border-amber-100 text-amber-700 px-2 py-1 rounded-md font-black uppercase tracking-wider block w-max">
                      {t.step1}
                    </span>
                    <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                      <Navigation className="w-4 h-4 text-emerald-600 rotate-45" />
                      {t.step1Title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                      {t.step1Desc}
                    </p>
                  </div>
                  <div className="pt-2 text-[9px] text-slate-400 font-bold uppercase border-t border-slate-100">
                    CAMPUS ADDR: {focusedCollege.address}
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-5 bg-white border border-slate-150 rounded-2xl space-y-3.5 shadow-xs flex flex-col justify-between hover:border-indigo-200 transition-colors">
                  <div className="space-y-3">
                    <span className="text-[8.5px] bg-blue-50 border border-blue-100 text-blue-700 px-2 py-1 rounded-md font-black uppercase tracking-wider block w-max">
                      {t.step2}
                    </span>
                    <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                      <School className="w-4 h-4 text-emerald-600" />
                      {t.step2Title}
                    </h4>
                    <ul className="space-y-1.5 text-[11px] text-slate-500 font-semibold">
                      <li className="flex items-center gap-1.5">✅ CAP Allotment Memo</li>
                      <li className="flex items-center gap-1.5">✅ SSLC & Plus Two Marksheets</li>
                      <li className="flex items-center gap-1.5">✅ TC & Conduct Certificate</li>
                      <li className="flex items-center gap-1.5">✅ Income & Caste Certificate</li>
                    </ul>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-5 bg-white border border-slate-150 rounded-2xl space-y-3.5 shadow-xs flex flex-col justify-between hover:border-indigo-200 transition-colors">
                  <div className="space-y-3">
                    <span className="text-[8.5px] bg-purple-50 border border-purple-100 text-purple-700 px-2 py-1 rounded-md font-black uppercase tracking-wider block w-max">
                      {t.step3}
                    </span>
                    <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                      <Car className="w-4 h-4 text-emerald-600" />
                      {t.step3Title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                      {t.step3Desc}
                    </p>
                  </div>
                  <a
                    href={focusedCollege.website}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-block pt-1.5 text-[11px] text-emerald-600 hover:underline font-black uppercase tracking-wider"
                  >
                    Verify hostel desk link →
                  </a>
                </div>

              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. LIGHTBOX FULLSCREEN SLIDER */}
      <AnimatePresence>
        {isLightboxOpen && focusedCollege && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6"
          >
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 p-2 bg-slate-900 text-slate-400 hover:text-white rounded-full border border-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-w-4xl w-full h-[65vh] flex items-center justify-center">
              <img 
                src={currentGallery[activeImageIndex]} 
                alt="Fullscreen" 
                className="max-h-full max-w-full object-contain rounded-2xl shadow-2xl" 
                referrerPolicy="no-referrer"
              />

              <button 
                onClick={() => setActiveImageIndex(prev => prev > 0 ? prev - 1 : currentGallery.length - 1)}
                className="absolute left-4 p-3 bg-slate-900/60 text-white rounded-full hover:bg-slate-900 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setActiveImageIndex(prev => prev < currentGallery.length - 1 ? prev + 1 : 0)}
                className="absolute right-4 p-3 bg-slate-900/60 text-white rounded-full hover:bg-slate-900 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-6 flex gap-2 overflow-x-auto max-w-2xl scrollbar-none py-2 px-4 bg-slate-900/40 rounded-xl border border-white/5">
              {currentGallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-emerald-400 scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. SIDE-BY-SIDE COLLEGE COMPARISON DIALOG */}
      <AnimatePresence>
        {showCompareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white border border-slate-200 rounded-[32px] p-6 max-w-5xl w-full max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-150 pb-4">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-indigo-600" />
                    <h3 className="text-base font-black uppercase tracking-wider">{t.compareColleges}</h3>
                  </div>
                  <button
                    onClick={() => setShowCompareModal(false)}
                    className="p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {collegesData.filter(c => compareList.includes(c.id)).map((col) => (
                    <div key={col.id} className="border border-slate-150 rounded-2xl p-4 space-y-4 bg-slate-50 flex flex-col justify-between relative">
                      <button
                        onClick={() => toggleCompare(col.id)}
                        className="absolute top-3 right-3 p-1 bg-white hover:bg-rose-50 hover:text-rose-600 rounded-full text-slate-400 transition-colors cursor-pointer border border-slate-200"
                        title={t.removeBtn}
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <div className="space-y-3">
                        <img 
                          src={col.imageUrl} 
                          alt="" 
                          className="w-full h-28 object-cover rounded-xl shadow-inner bg-slate-200" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="space-y-1">
                          <span className="text-[8px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded uppercase font-black">
                            {col.type}
                          </span>
                          <h4 className="text-xs font-black text-slate-900 leading-snug line-clamp-1">{col.name}</h4>
                          <p className="text-[10px] text-slate-400 font-bold">📍 {col.district}</p>
                        </div>

                        <div className="border-t border-slate-200 pt-3.5 space-y-2 text-[11px] text-slate-600 font-semibold">
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-bold uppercase text-[9px]">Category</span>
                            <span className="font-extrabold text-slate-800">{col.category}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-bold uppercase text-[9px]">{t.naacGrade}</span>
                            <span className="font-extrabold text-indigo-600">A++</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-bold uppercase text-[9px]">Average Salary</span>
                            <span className="font-extrabold text-emerald-600">₹6.8 LPA</span>
                          </div>
                        </div>

                        <div className="border-t border-slate-200 pt-3.5 space-y-1 text-[11px]">
                          <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">{t.popularDegrees}</span>
                          <div className="flex flex-wrap gap-1">
                            {col.popularCourses.slice(0, 3).map((course, idx) => (
                              <span key={idx} className="px-1.5 py-0.5 bg-slate-200 rounded text-[9px] font-bold text-slate-700">
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          selectCollege(col);
                          setShowCompareModal(false);
                          setActiveTab('map');
                        }}
                        className="w-full py-2 bg-slate-900 hover:bg-slate-950 text-white font-black text-[10px] uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 mt-4"
                      >
                        <Compass className="w-3.5 h-3.5 text-emerald-400" />
                        Plot on Explorer Map
                      </button>
                    </div>
                  ))}

                  {compareList.length < 3 && (
                    <div className="border border-dashed border-slate-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-2 bg-slate-50/50 min-h-[300px]">
                      <PlusPlaceholder />
                      <h4 className="text-xs font-black text-slate-600">Select another college</h4>
                      <p className="text-[10px] text-slate-400 max-w-[150px] font-semibold">Add up to 3 institutions to compare grades, courses, and placements.</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

function PlusPlaceholder() {
  return (
    <div className="w-10 h-10 bg-slate-200 text-slate-400 rounded-full flex items-center justify-center border border-slate-300">
      <span className="text-lg font-bold">+</span>
    </div>
  );
}
