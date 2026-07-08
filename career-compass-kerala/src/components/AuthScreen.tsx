import React, { useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { 
  Sparkles, Mail, Lock, User, Calendar, MapPin, 
  Compass, ArrowRight, Eye, EyeOff, Shield, ArrowLeft 
} from 'lucide-react';

const KERALA_DISTRICTS = [
  'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam', 
  'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad', 'Malappuram', 
  'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod'
];

const CAREER_INTERESTS = [
  'Engineering & Tech', 'Medicine & Healthcare', 'Arts & Humanities', 
  'Business & Finance', 'Pure Sciences', 'Coding & Software', 
  'Social Work & Teaching', 'Design & Creativity', 'Agriculture & Farming'
];

interface AuthScreenProps {
  onAuthSuccess: () => void;
}

export default function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [currentClass, setCurrentClass] = useState<'Class 10' | 'Class 12' | ''>('');
  const [district, setDistrict] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const handleInterestToggle = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest) 
        : [...prev, interest]
    );
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const isDemo = email.endsWith('.demo');
      
      if (isDemo) {
        // Intercept and auto-create demo users if they don't exist
        try {
          await signInWithEmailAndPassword(auth, email, password);
        } catch (signInErr: any) {
          if (signInErr.code === 'auth/user-not-found' || signInErr.code === 'auth/invalid-credential') {
            // Auto register the demo user
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            let demoProfile: any = {
              uid: user.uid,
              email,
              createdAt: new Date().toISOString().split('T')[0]
            };

            if (email.startsWith('student')) {
              demoProfile = {
                ...demoProfile,
                name: 'Demo Student',
                role: 'student',
                age: '17',
                district: 'Ernakulam',
                interests: ['Engineering & Tech', 'Coding & Software'],
                currentClass: 'Class 12',
                isFirstLogin: false
              };
            } else if (email.startsWith('parent')) {
              demoProfile = {
                ...demoProfile,
                name: 'Demo Parent',
                role: 'parent',
                age: '45',
                district: 'Kozhikode',
                interests: ['Pure Sciences'],
                currentClass: '',
                isFirstLogin: false
              };
            } else if (email.startsWith('teacher')) {
              demoProfile = {
                ...demoProfile,
                name: 'Demo Teacher',
                role: 'teacher',
                age: '35',
                district: 'Thiruvananthapuram',
                interests: ['Arts & Humanities'],
                currentClass: '',
                isFirstLogin: false
              };
            } else if (email.startsWith('admin')) {
              demoProfile = {
                ...demoProfile,
                name: 'System Admin',
                role: 'admin',
                isFirstLogin: false,
                age: 'N/A',
                district: 'Thiruvananthapuram',
                interests: ['Administration'],
                currentClass: ''
              };
            }

            await setDoc(doc(db, 'users', user.uid), demoProfile);
          } else {
            throw signInErr;
          }
        }
      } else {
        if (isAdminMode) {
          // Admin Sign In
          if (!email || !password) {
            throw new Error('Please enter both your administrator email and password.');
          }
          await signInWithEmailAndPassword(auth, email, password);
        } else if (isLogin) {
          // Student Sign In
          if (!email || !password) {
            throw new Error('Please fill in all credentials.');
          }
          await signInWithEmailAndPassword(auth, email, password);
        } else {
          // Student Sign Up
          if (!email || !password || !name || !age || !district || !currentClass) {
            throw new Error('Please fill in all registration fields.');
          }
          if (password.length < 6) {
            throw new Error('Password must be at least 6 characters long.');
          }

          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          const user = userCredential.user;

          // Save student profile to Firestore
          await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            name,
            email,
            role: 'student',
            age,
            district,
            interests: selectedInterests,
            currentClass,
            isFirstLogin: false,
            createdAt: new Date().toISOString().split('T')[0]
          });
        }
      }
      onAuthSuccess();
    } catch (err: any) {
      console.error(err);
      let errMsg = err.message || 'An error occurred during authentication.';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        errMsg = 'Invalid email or password combination.';
      } else if (err.code === 'auth/email-already-in-use') {
        errMsg = 'This email is already registered.';
      } else if (err.code === 'auth/invalid-email') {
        errMsg = 'Please enter a valid email address.';
      } else if (err.code === 'auth/weak-password') {
        errMsg = 'The password is too weak. Choose at least 6 characters.';
      }
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = (role: 'student' | 'parent' | 'teacher' | 'admin') => {
    setError(null);
    if (role === 'admin') {
      setIsAdminMode(true);
      setEmail('admin@careercompass.demo');
      setPassword('Admin@123');
    } else {
      setIsAdminMode(false);
      setIsLogin(true);
      if (role === 'student') {
        setEmail('student@careercompass.demo');
        setPassword('Student@123');
      } else if (role === 'parent') {
        setEmail('parent@careercompass.demo');
        setPassword('Parent@123');
      } else if (role === 'teacher') {
        setEmail('teacher@careercompass.demo');
        setPassword('Teacher@123');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col lg:flex-row p-0 selection:bg-teal-500 selection:text-slate-900 relative overflow-hidden">
      
      {/* LEFT COLUMN: HERO PANEL */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative p-16 flex-col justify-between overflow-hidden border-r border-slate-800">
        {/* Background Visual Effects */}
        <div className="absolute top-[-20%] left-[-20%] w-[50vw] h-[50vw] rounded-full bg-teal-500/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-indigo-500/10 blur-[130px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
        
        {/* Branding */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-lg tracking-wider shadow-lg shadow-indigo-600/20">
            CC
          </div>
          <div>
            <h1 className="text-sm font-black text-white uppercase tracking-[0.2em] leading-none">Career Compass</h1>
            <span className="text-[10px] font-bold text-indigo-400 tracking-[0.2em] uppercase mt-1.5 block">Kerala State</span>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-6 max-w-lg">
          <span className="text-[10px] bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 font-extrabold px-3 py-1 rounded-full uppercase tracking-widest inline-block">
            ★ Official Higher Studies Navigator
          </span>
          <h2 className="text-4xl xl:text-5xl font-black text-white leading-tight tracking-tight">
            Charting Kerala's Next Generation of Success.
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed font-semibold">
            Unlock student potential with personalized career roadmaps, AI counselling assistants, and direct integration with Single-Window allotment databases. Empowering parents, teachers, and students simultaneously.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-slate-800">
            <div>
              <span className="block text-2xl font-black text-teal-400">14</span>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Districts</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-indigo-400">200+</span>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Colleges</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-pink-400">24/7</span>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">AI Coach</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-[11px] text-slate-500 font-medium">
          © 2026 Department of Higher Education, Government of Kerala. All rights reserved.
        </div>
      </div>

      {/* RIGHT COLUMN: LOGIN FORM & DEMO PORTAL */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 lg:p-16 relative">
        <div className="w-full max-w-md space-y-8 relative z-10">
          
          {/* Logo on mobile only */}
          <div className="flex lg:hidden items-center gap-3 mb-6 justify-center">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xs tracking-wider">
              CC
            </div>
            <div className="text-left">
              <h1 className="text-xs font-black text-white uppercase tracking-[0.2em] leading-none">Career Compass</h1>
              <span className="text-[9px] font-bold text-indigo-400 tracking-[0.2em] uppercase mt-1 block">Kerala State</span>
            </div>
          </div>

          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              {isAdminMode ? 'Administrator Console' : (isLogin ? 'Sign In to Your Hub' : 'Create Student Profile')}
            </h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              {isAdminMode 
                ? 'Authorized credentials required to configure allotment trends and system settings.'
                : (isLogin 
                    ? 'Enter your student credentials or use a preset demo account below to log in.'
                    : 'Establish your state-wide academic profile to get customized course matching.')}
            </p>
          </div>

          {/* Demo Login Selector (Beautiful Bento Card) */}
          <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 space-y-3.5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-[10px] font-black uppercase text-teal-400 tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 fill-teal-400 text-teal-400" />
                🎯 Quick Demo Logins
              </span>
              <span className="text-[8.5px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded-md font-bold uppercase">
                One-Click Autofill
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { role: 'student', label: 'Student', emoji: '🧑‍🎓', color: 'border-l-indigo-500' },
                { role: 'parent', label: 'Parent', emoji: '👨‍👩‍👧', color: 'border-l-pink-500' },
                { role: 'teacher', label: 'Teacher', emoji: '👩‍🏫', color: 'border-l-teal-500' },
                { role: 'admin', label: 'Admin', emoji: '⚙️', color: 'border-l-yellow-500' }
              ].map(item => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => handleFillDemo(item.role as any)}
                  className={`p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl text-left transition-all cursor-pointer border-l-4 ${item.color} flex items-center justify-between group`}
                >
                  <div className="min-w-0">
                    <span className="text-[11px] font-black text-white block truncate">{item.emoji} {item.label}</span>
                    <span className="text-[8.5px] text-slate-500 block truncate group-hover:text-slate-400">Autofill credentials</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-300 text-xs font-bold leading-relaxed flex items-start gap-2.5 animate-pulse">
              <span className="shrink-0 bg-rose-500 text-slate-950 w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-black">!</span>
              <span>{error}</span>
            </div>
          )}

          {/* Actual Login Form */}
          <form onSubmit={handleAuth} className="space-y-4">
            
            {/* Registration specific fields */}
            {!isAdminMode && !isLogin && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 border-b border-slate-800/50 mb-2">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Nair"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-xs font-semibold text-white outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>

                {/* Age */}
                <div className="space-y-1">
                  <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">Age</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="number"
                      min="10"
                      max="30"
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 17"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-xs font-semibold text-white outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>

                {/* District */}
                <div className="space-y-1">
                  <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">District</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <select
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-xs font-semibold text-white outline-none transition-all"
                    >
                      <option value="">District</option>
                      {KERALA_DISTRICTS.map(dist => (
                        <option key={dist} value={dist} className="bg-slate-900">{dist}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Class */}
                <div className="space-y-1">
                  <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">Grade Level</label>
                  <div className="relative">
                    <Compass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <select
                      required
                      value={currentClass}
                      onChange={(e) => setCurrentClass(e.target.value as any)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-xs font-semibold text-white outline-none transition-all"
                    >
                      <option value="">Grade</option>
                      <option value="Class 10">Class 10 (Secondary)</option>
                      <option value="Class 12">Class 12 (Higher Secondary)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@careercompass.demo"
                  className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-xs font-bold text-white outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">Password</label>
                {isLogin && (
                  <span 
                    onClick={() => alert('Demo account password helper: Student@123, Parent@123, Teacher@123, Admin@123')}
                    className="text-[9px] text-slate-500 hover:text-indigo-400 font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Need Help?
                  </span>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-xs font-bold text-white outline-none transition-all placeholder:text-slate-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Student interests if registration */}
            {!isAdminMode && !isLogin && (
              <div className="space-y-2">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Academic/Career Interests</label>
                <div className="flex flex-wrap gap-1.5">
                  {CAREER_INTERESTS.map(interest => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => handleInterestToggle(interest)}
                        className={`px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all border ${
                          isSelected 
                            ? 'bg-indigo-600 border-indigo-600 text-white' 
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Action Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 py-3.5 px-6 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-black uppercase tracking-wider text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/10"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {isAdminMode ? 'Authenticate Administrator' : (isLogin ? 'Secure Sign In' : 'Create Profile & Login')}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footnotes & Navigation Options */}
          <div className="pt-6 border-t border-slate-800 text-center space-y-4">
            {!isAdminMode ? (
              <>
                <p className="text-xs text-slate-500 font-semibold">
                  {isLogin ? "New student? Set up an academic profile:" : "Already set up an academic profile?"}{' '}
                  <button
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setError(null);
                    }}
                    className="text-indigo-400 hover:text-indigo-300 font-bold hover:underline transition-all cursor-pointer"
                  >
                    {isLogin ? 'Create Account' : 'Sign In Now'}
                  </button>
                </p>
                <button
                  onClick={() => {
                    setIsAdminMode(true);
                    setError(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <Shield className="w-3.5 h-3.5 text-yellow-500" />
                  Access Administration Desk
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setIsAdminMode(false);
                  setError(null);
                }}
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Return to Student Portal
              </button>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
