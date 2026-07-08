import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  HelpCircle, 
  Send, 
  Loader, 
  BookOpen, 
  Compass,
  Award
} from 'lucide-react';
import { StudentProfile } from '../types';

interface ParentPortalProps {
  profile: StudentProfile;
  onNavigateToTab: (tabId: string) => void;
  activeLanguage?: 'EN' | 'ML';
}

const TRANSLATIONS = {
  EN: {
    badge: 'Bilingual Parent Desk • Parent Advisory',
    title: 'Securing Your Child’s Future Together',
    subtitle: 'Understand academic pathways, explore government college fees, admission processes, and discover scholarship programs tailored for your child.',
    askButton: 'Ask AI Guidance Coach',
    faqTitle: 'Frequently Asked Parent Queries',
    supportTitle: 'How to Support Your Child?',
    supportItems: [
      'Understand Aptitude: Prioritize your child’s raw interests over rigid engineering/medical paths.',
      'Remember Key Dates: Registrations start from March onwards. Keep certificate spellings correct.',
      'Prepare Certificates Early: Ensure Income, Caste, and Community certificates are ready ahead of time.'
    ],
    chatTitle: 'Live Parent AI Advisor',
    chatSubtitle: 'Bilingual AI Coach ready to clarify career and scholarship questions.',
    chatPlaceholder: 'Ask a question about courses, admission trials, or financial aids...',
    chatLoading: 'AI Coach is crafting a response...',
    faqs: [
      {
        q: 'Is PCMB Science mandatory for Engineering/Medicine in Kerala?',
        a: 'Yes. To enter B.Tech, MBBS, or BDS courses in Kerala, students must select Physics, Chemistry, Mathematics, or Biology (PCMB/PCMC) at the higher secondary level. Admissions are decided via State (KEAM) or National (NEET) entrance exam scores.'
      },
      {
        q: 'Are there alternative high-paying careers other than Engineering or Medicine?',
        a: 'Absolutely! Commerce students can pursue elite paths like Chartered Accountancy (CA), Cost & Management Accountancy (CMA), Corporate Investment Banking, and Company Secretary (CS). Humanities students excel in Integrated Corporate Law (5-year LLB), Clinical Psychology, and specialized Digital UI/UX design, yielding excellent international opportunities without stressful science burdens.'
      },
      {
        q: 'Are fee waivers and government financial aid available for underprivileged students?',
        a: 'Yes! Government and aided colleges in Kerala offer highly subsidized, nominal tuition fees. Furthermore, OBC/EWS students with annual family incomes under ₹8 Lakhs are eligible for major post-metric scholarship initiatives. Ensure income and community certificates are issued early.'
      },
      {
        q: 'When do college admission trials start, and how do we apply safely?',
        a: 'University admission trials start immediately after higher secondary results are declared (typically May/June) via unified Single-Window admission portals (HSCAP, CAP). We recommend completing registration through certified school labs or public service centers to prevent structural data entry errors.'
      }
    ]
  },
  ML: {
    badge: 'രക്ഷിതാക്കളുടെ സഹായകേന്ദ്രം • ഗൈഡൻസ് ഡെസ്ക്',
    title: 'കുട്ടികളുടെ ഭാവി സുരക്ഷിതമാക്കാം.',
    subtitle: 'പഠന തിരഞ്ഞെടുപ്പുകൾ ലളിതമായി മനസ്സിലാക്കാം. അഡ്മിഷൻ പ്രക്രിയകൾ, കുറഞ്ഞ ഫീസ് നിരക്കുകൾ, കുട്ടികൾക്കായുള്ള സ്കോളർഷിപ്പ് വിവരങ്ങൾ എന്നിവ ഇവിടെ വായിച്ചറിയാം.',
    askButton: 'സംശയങ്ങൾ ചോദിക്കാം (AI Coach)',
    faqTitle: 'രക്ഷിതാക്കളുടെ പ്രധാന സംശയങ്ങൾ',
    supportTitle: 'കുട്ടിയെ എങ്ങനെ പിന്തുണക്കാം?',
    supportItems: [
      'അഭിരുചി മനസ്സിലാക്കുക: കുട്ടിയുടെ താല്പര്യങ്ങൾക്ക് മുൻഗണന നൽകുക. നിർബന്ധിച്ച് എൻജിനീയറിങ്/മെഡിസിൻ പഠിപ്പിക്കാതിരിക്കുക.',
      'തീയതികൾ ഓർത്തു വെക്കുക: പ്രവേശന അപേക്ഷകൾ മാർച്ച് മുതൽ തുടങ്ങും. സ്കൂളിലെ രേഖകളിലെ പേരും വിവരങ്ങളും തെറ്റില്ലാതെ സൂക്ഷിക്കുക.',
      'സർട്ടിഫിക്കറ്റുകൾ റെഡിയാക്കുക: വരുമാന സർട്ടിഫിക്കറ്റ്, ജാതി സർട്ടിഫിക്കറ്റ് എന്നിവ മുൻകൂട്ടി വാങ്ങുക. അഡ്മിഷൻ സമയത്ത് ഇവ വലിയ ഗുണം ചെയ്യും.'
    ],
    chatTitle: 'രക്ഷിതാക്കൾക്കുള്ള ലൈവ് മെയ്ന്റർ (Live Parent AI Coach)',
    chatSubtitle: 'കുട്ടിയുടെ പഠനത്തെക്കുറിച്ചുള്ള നിങ്ങളുടെ സംശയങ്ങൾ ലളിതമായി ചോദിച്ചറിയാം.',
    chatPlaceholder: 'കുട്ടിയുടെ ഭാവി തിരഞ്ഞെടുപ്പുകൾ, സ്കോളർഷിപ്പുകൾ എന്നിവയെക്കുറിച്ച് ചോദിക്കാം...',
    chatLoading: 'AI മറുപടി തയ്യാറാക്കുന്നു...',
    faqs: [
      {
        q: 'സയൻസ് എടുത്താൽ മാത്രമേ എൻജിനീയറിങ് / മെഡിസിൻ പഠിക്കാൻ സാധിക്കൂ?',
        a: 'അതെ. കേരളത്തിലെ B.Tech, MBBS, BDS കോഴ്സുകൾക്ക് പ്രവേശനം നേടാൻ പ്ലസ് ടു തലത്തിൽ ഫിസിക്സ്, കെമിസ്ട്രി, മാത്തമാറ്റിക്സ് അല്ലെങ്കിൽ ബയോളജി (PCMB/PCMC) വിഷയങ്ങൾ പഠിച്ചിരിക്കണം. കീം (KEAM) അല്ലെങ്കിൽ നീറ്റ് (NEET) എൻട്രൻസ് പരീക്ഷകൾ വഴിയാണ് അഡ്മിഷൻ ലഭിക്കുക.'
      },
      {
        q: 'മക്കൾക്ക് സയൻസ് അല്ലെങ്കിൽ ഉയർന്ന ശമ്പളം നേടിക്കൊടുക്കുന്ന മറ്റു മേഖലകൾ ഏവ?',
        a: 'കോമേഴ്‌സ് പഠിച്ച കുട്ടികൾക്ക് ചാർട്ടേഡ് അക്കൗണ്ടന്റ് (CA), കോസ്റ്റ് മാനേജ്മെന്റ് അക്കൗണ്ടന്റ് (CMA), ഇൻവെസ്റ്റ്മെന്റ് ബാങ്കിങ്, കമ്പനി സെക്രട്ടറി (CS) എന്നിവയിലൂടെയും; ഹ്യുമാനിറ്റീസ് പഠിച്ച കുട്ടികൾക്ക് ഇന്റഗ്രേറ്റഡ് കോർപ്പറേറ്റ് ലോ (Integrated LLB), ക്ലിനിക്കൽ സൈക്കോളജി, ഫാഷൻ & വെബ് ഡിസൈനിങ് എന്നിവയിലൂടെയും ഉയർന്ന അന്താരാഷ്ട്ര ശമ്പളം നേടാൻ സാധിക്കും. നിർബന്ധിച്ച് സയൻസ് എടുപ്പിക്കുന്നത് കുട്ടിയുടെ മാർക്ക് കുറയാൻ കാരണമായേക്കാം.'
      },
      {
        q: 'സാമ്പത്തികമായി പിന്നോക്കം നിൽക്കുന്ന കുട്ടികൾക്ക് ഫീസ് ഇളവുകൾ ലഭ്യമാണോ?',
        a: 'അതെ! കേരളത്തിലെ സർക്കാർ/എയ്ഡഡ് കോളേജുകളിൽ വളരെ കുറഞ്ഞ ട്യൂഷൻ ഫീസ് മാത്രമേയുള്ളൂ. കൂടാതെ, കുടുംബ വാർഷിക വരുമാനം 8 ലക്ഷത്തിൽ താഴെയുള്ള ഒബിസി (OBC) കുട്ടികൾക്കും ജനറൽ വിഭാഗത്തിലെ പിന്നോക്കക്കാർക്കും (EWS) നിരവധി സ്കോളർഷിപ്പുകളും ഫീസ് ഇളവുകളും അർഹതയുണ്ട്. വരുമാന സർട്ടിഫിക്കറ്റ് യഥാസമയം വാങ്ങി വെക്കുക.'
      },
      {
        q: 'കോളേജ് അഡ്മിഷനുകൾ എന്ന് മുതലാണ് ആരംഭിക്കുക?',
        a: 'പ്ലസ് ടു ഫലം വന്നയുടൻ (മേയ്/ജൂൺ മാസങ്ങളിൽ) കേരളത്തിലെ സർവ്വകലാശാലകൾ അതത് വെബ്സൈറ്റുകൾ വഴി സിംഗിൾ വിൻഡോ (Single Window Admission) രജിസ്ട്രേഷൻ ആരംഭിക്കും. അപേക്ഷകൾ നൽകുമ്പോൾ തെറ്റുകൾ വരാതിരിക്കാൻ കമ്പ്യൂട്ടർ സെന്റർ സഹായത്തോടെയോ സ്കൂൾ സഹായത്തോടെയോ അപേക്ഷിക്കുക.'
      }
    ]
  }
};

export default function ParentPortal({ profile, onNavigateToTab, activeLanguage = 'EN' }: ParentPortalProps) {
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);

  // Dynamic content based on language
  const t = TRANSLATIONS[activeLanguage];

  // AI Mentor state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: activeLanguage === 'ML' 
        ? `👋 നമസ്കാരം! രക്ഷിതാക്കൾക്കായുള്ള കരിയർ ഗൈഡൻസ് ഡെസ്കിലേക്ക് സ്വാഗതം.\n\nകുട്ടിയുടെ അഡ്മിഷൻ സംശയങ്ങൾ, വിവിധ കോഴ്സുകളുടെ ഫീസ് നിരക്കുകൾ, സ്കോളർഷിപ്പുകൾ, അല്ലെങ്കിൽ പ്ലസ് വൺ സയൻസ്/കോമേഴ്‌സ്/ഹ്യുമാനിറ്റീസ് ഗ്രൂപ്പ് തിരഞ്ഞെടുപ്പുകൾ എന്നിവ ചോദിച്ചറിയാം.`
        : `👋 Hello! Welcome to the Parent Career Guidance Desk.\n\nI can assist you with your child's stream selection, admission details, scholarship criteria, or public exam timelines. Feel free to ask!`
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
          message: `[PARENT context: Parent is asking career advice for their child in Kerala. Respect selected language: ${activeLanguage}. Inform them clearly about low government fees, reservation quotas, and support their child's natural interests.] Parent says: ${userMsg}`,
          history: chatMessages.slice(-6).map(m => ({ role: m.role, content: m.content })),
          profile
        })
      });
      const data = await response.json();
      setChatMessages(prev => [...prev, { role: 'model', content: data.text || 'Sorry, I couldn\'t fetch a response.' }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { 
        role: 'model', 
        content: activeLanguage === 'ML' 
          ? 'ബന്ധപ്പെടാൻ സാങ്കേതിക തടസ്സമുണ്ട്. ദയവായി അല്പം കഴിഞ്ഞ് ശ്രമിക്കുക.' 
          : 'A technical issue occurred. Please try again soon.' 
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div id="parent-portal-hub" className="space-y-6">
      
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-700 via-rose-800 to-indigo-950 text-white p-8 border border-rose-900 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl -z-10" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-400/20 text-xs font-bold text-pink-200 uppercase tracking-widest">
            <Users className="w-3.5 h-3.5 text-pink-300" />
            {t.badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            {t.title}
          </h1>
          <p className="text-sm md:text-base text-pink-100/90 leading-relaxed max-w-2xl font-medium">
            {t.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                const promptMsg = activeLanguage === 'ML'
                  ? "എന്റെ കുട്ടിക്ക് മികച്ച മാർക്കുണ്ട്, പക്ഷേ ഉയർന്ന ഫീസ് നൽകാൻ കഴിയില്ല. എന്തൊക്കെയാണ് കേരളത്തിലെ സ്കോളർഷിപ്പ് സാധ്യതകൾ?"
                  : "What are the major scholarships in Kerala for high-performing students who need financial support?";
                handleSendChat(promptMsg);
              }}
              className="bg-white text-slate-950 hover:bg-slate-50 transition-all font-black text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-pink-600 animate-bounce" />
              {t.askButton}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* FAQs */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-black text-slate-850">{t.faqTitle}</h3>
          <div className="space-y-3">
            {t.faqs.map((faq, idx) => (
              <div key={idx} className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-xs">
                <button
                  onClick={() => setSelectedFaq(selectedFaq === idx ? null : idx)}
                  className="w-full text-left p-4.5 font-black text-slate-700 text-xs hover:bg-slate-50 flex justify-between items-center cursor-pointer transition-all"
                >
                  <span className="leading-normal">{faq.q}</span>
                  <span className="text-pink-600 font-extrabold text-lg shrink-0 ml-3">{selectedFaq === idx ? '−' : '+'}</span>
                </button>
                {selectedFaq === idx && (
                  <div className="p-4.5 bg-slate-50 border-t border-slate-150 text-slate-600 text-xs leading-relaxed whitespace-pre-line font-semibold">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actionable points */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-sm h-max">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Award className="w-4 h-4 text-emerald-500" />
              {t.supportTitle}
            </h4>
            <ul className="text-xs text-slate-600 space-y-3.5 font-bold leading-relaxed">
              {t.supportItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* AI Chat section */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-black text-slate-800">{t.chatTitle}</h3>
          <p className="text-xs text-slate-500 font-medium">{t.chatSubtitle}</p>
        </div>

        {/* Chat Canvas */}
        <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 scrollbar-thin">
          {chatMessages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed font-semibold whitespace-pre-line shadow-xs ${
                msg.role === 'user' 
                  ? 'bg-pink-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {chatLoading && (
            <div className="flex justify-start">
              <div className="p-3.5 rounded-2xl bg-white text-slate-400 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs">
                <Loader className="w-3.5 h-3.5 animate-spin text-pink-600" />
                {t.chatLoading}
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
            placeholder={t.chatPlaceholder}
            className="flex-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none"
          />
          <button
            onClick={() => handleSendChat()}
            disabled={chatLoading || !chatInput.trim()}
            className="bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white px-4.5 rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-pink-500/10"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
