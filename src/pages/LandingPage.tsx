import { motion } from "motion/react";
import { GraduationCap, Landmark, ArrowRight, Activity, TrendingUp, ShieldCheck } from "lucide-react";
import { UserRole } from "../types";

interface LandingPageProps {
  onNavigate: (route: string, params?: any) => void;
  isFirebaseConnected: boolean;
}

export default function LandingPage({ onNavigate, isFirebaseConnected }: LandingPageProps) {
  const handleRoleSelect = (role: UserRole) => {
    onNavigate("/login", { role });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900 font-sans">
      
      {/* Header */}
      <header className="w-full max-w-5xl mx-auto px-6 py-5 flex justify-between items-center bg-white/80 backdrop-blur-md rounded-b-2xl border-b border-slate-200 shadow-sm">
        <div className="flex items-center gap-3" id="brand-logo">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg text-white">
            <Landmark className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-lg leading-none tracking-tight text-slate-800">
              Investment Sim
            </span>
            <span className="text-[10px] uppercase tracking-widest text-blue-600 font-semibold mt-0.5">
              EdTech Platform
            </span>
          </div>
        </div>
        
        {/* Firebase Connection Status Margin Bar (Clean, Subtle Indicator - Human Centered) */}
        <div className="flex items-center gap-2" id="connection-indicator">
          {isFirebaseConnected ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Firestore: Enabled
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              ระบบสำรอง
            </span>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-lg md:max-w-4xl mx-auto px-6 py-12 flex flex-col justify-center">
        
        {/* Hero Section */}
        <div className="text-center mb-12" id="hero-heading">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full">
              Financial Tech Simulator
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4 leading-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            เกมจำลองการลงทุนเพื่อการวางแผนการเงิน
          </motion.h1>
          
          <motion.p 
            className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-sans"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            เรียนรู้การบริหารความเสี่ยงและผลตอบแทนจากการลงทุนในรูปแบบจำลองสถานการณ์จริง 
            ออกแบบมาเพื่อนักศึกษาและคณาจารย์สำหรับการจัดการเรียนการสอนที่ทันสมัย
          </motion.p>
        </div>

        {/* Roles Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full mb-12" id="roles-grid">
          
          {/* Card 1: Teacher */}
          <motion.div 
            className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xl transition-all border-t-4 border-t-blue-600 flex flex-col justify-between"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            id="role-teacher-card"
          >
            <div>
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">อาจารย์ผู้สอน</h3>
              <ul className="space-y-3 mb-8 text-slate-600">
                <li className="flex items-start text-sm">
                  <svg className="w-5 h-5 text-emerald-500 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
                  สร้างห้องเรียนและกำหนดผลตอบแทน
                </li>
                <li className="flex items-start text-sm">
                  <svg className="w-5 h-5 text-emerald-500 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
                  ควบคุมรอบการแข่งขันและสรุปผลนักศึกษา
                </li>
              </ul>
            </div>
            
            <button 
              onClick={() => handleRoleSelect("teacher")}
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-base hover:bg-slate-800 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer h-[48px]"
              id="btn-teacher-login"
            >
              <span>เข้าสู่ระบบอาจารย์</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Card 2: Student */}
          <motion.div 
            className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xl transition-all border-t-4 border-t-emerald-600 flex flex-col justify-between"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            id="role-student-card"
          >
            <div>
              <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">นักศึกษา</h3>
              <ul className="space-y-3 mb-8 text-slate-600">
                <li className="flex items-start text-sm">
                  <svg className="w-5 h-5 text-emerald-500 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
                  เข้าร่วมห้องเรียนและจัดสรรพอร์ตลงทุน
                </li>
                <li className="flex items-start text-sm">
                  <svg className="w-5 h-5 text-emerald-500 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
                  แข่งขันจัดอันดับ Real-time Leaderboard
                </li>
              </ul>
            </div>
            
            <button 
              onClick={() => handleRoleSelect("student")}
              className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-base hover:bg-emerald-700 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer h-[48px]"
              id="btn-student-login"
            >
              <span>เข้าสู่ระบบนักศึกษา</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
          
        </div>

        {/* Benefits Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-4 text-xs text-slate-500 max-w-xl mx-auto text-center" id="benefits">
          <div className="flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-blue-600" />
            <span>เรียนรู้การวิเคราะห์สินทรัพย์</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>กระบวนการกระจายความเสี่ยง</span>
          </div>
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span>ตารางคะแนนรวมแบบเรียลไทม์</span>
          </div>
        </div>

      </main>

      {/* Integrated Footer / Status Bar style matches the Design exactly */}
      <footer className="w-full border-t border-slate-200 bg-white px-8 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 font-medium gap-4">
        <div className="flex space-x-6">
          <span>Firestore: {isFirebaseConnected ? "Enabled" : "Backup Mode"}</span>
          <span>Auth: Active</span>
          <span>Cloud Storage: Available</span>
        </div>
        <div className="flex items-center space-x-1 text-slate-500">
          <svg className="w-3.5 h-3.5 text-blue-600 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z"></path></svg>
          <span>Optimized for smartphones • Mobile-First Core</span>
        </div>
      </footer>
    </div>
  );
}
