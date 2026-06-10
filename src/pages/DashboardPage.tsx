import React, { useState } from "react";
import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { 
  LogOut, 
  User, 
  Mail, 
  Fingerprint, 
  Shield, 
  KeyRound, 
  HelpCircle,
  PlusCircle, 
  DoorOpen, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Calendar,
  CheckCircle
} from "lucide-react";

interface DashboardPageProps {
  onNavigate: (route: string) => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { currentUser, userRole, authType, logout } = useAuth();
  const [classCode, setClassCode] = useState("");
  const [className, setClassName] = useState("");
  const [simMessage, setSimMessage] = useState<string | null>(null);

  const handleLogout = async () => {
    await logout();
    onNavigate("/");
  };

  const handleJoinClassSim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classCode) return;
    setSimMessage(`จำลองการเข้าร่วมกลุ่มรหัส: [ ${classCode} ] สำเร็จ! ระบบกำลังเตรียมการเชื่อมต่อรอบการเล่น...`);
    setTimeout(() => setSimMessage(null), 4000);
    setClassCode("");
  };

  const handleCreateClassSim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!className) return;
    const generatedCode = Math.random().toString(36).substr(2, 6).toUpperCase();
    setSimMessage(`จำลองสร้างวิชา: [ ${className} ] สำเร็จ! รหัสเข้าร่วมคลาส: [ ${generatedCode} ] ได้ถูกกำหนดเรียบร้อย`);
    setTimeout(() => setSimMessage(null), 5000);
    setClassName("");
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const isTeacher = userRole === "teacher";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-blue-100 selection:text-blue-950">
      
      {/* Navbar Dashboard */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50 shadow-sm" id="dashboard-nav">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg text-white">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-800 block leading-none">Investment Sim</span>
              <span className="text-[9px] uppercase tracking-widest text-blue-600 font-semibold mt-0.5 block">EdTech Platform</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-semibold text-slate-600 rounded-xl transition-all cursor-pointer h-[40px]"
            id="nav-logout-btn"
          >
            <LogOut className="w-4 h-4" />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-8">
        
        {/* Welcome Section */}
        <div className="mb-8" id="welcome-banner">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-2xl text-white shadow-xl relative overflow-hidden border border-slate-700/50"
          >
            <div className="relative z-10">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-blue-200 bg-blue-950/50 border border-blue-700/50 mb-3">
                Live Simulator Panel
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
                ยินดีต้อนรับ, {currentUser.displayName || "ท่านผู้เล่น"}! 👋
              </h1>
              <p className="text-xs md:text-sm text-slate-300 max-w-lg">
                ระบบจัดการจำลองพอร์ตและแข่งขันการเงินเสมือนจริงของท่าน คุณถูกระบุตัวตนและตรวจสอบสิทธิ์เรียบร้อยแล้ว
              </p>
            </div>
            
            {/* Background absolute decorative blur circles */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/25 rounded-full blur-[64px]" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-600/20 rounded-full blur-[48px]" />
          </motion.div>
        </div>

        {/* Action Simulated Message */}
        {simMessage && (
          <motion.div 
            className="mb-6 flex items-start gap-2.5 p-4 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-sm"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            id="sim-alert-message"
          >
            <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
            <span className="font-semibold leading-relaxed">{simMessage}</span>
          </motion.div>
        )}

        {/* Dashboard Panels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start" id="dashboard-grid">
          
          {/* User Profile Details Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xl flex flex-col justify-between" id="profile-card">
            <div>
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-200">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isTeacher ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"}`}>
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">ข้อมูลส่วนตัว</h3>
                  <p className="text-xs text-slate-400">การระบุตัวตนในระบบ</p>
                </div>
              </div>

              {/* Attributes block */}
              <div className="space-y-4">
                
                {/* Email */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold mb-1 uppercase tracking-wider">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    บัญชีผู้ใช้งาน
                  </span>
                  <div className="text-sm font-semibold text-slate-800 break-all bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    {currentUser.email || "Guest (Anonymous)"}
                  </div>
                </div>

                {/* Role Badge */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold mb-1 uppercase tracking-wider">
                    <Shield className="w-3.5 h-3.5 text-slate-400" />
                    สิทธิ์บทบาท (Role)
                  </span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg border uppercase tracking-wider ${
                    isTeacher 
                      ? "bg-blue-50 text-blue-700 border-blue-200" 
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`} id="role-badge">
                    {isTeacher ? "อาจารย์ผู้สอน (TEACHER)" : "นักศึกษา (STUDENT)"}
                  </span>
                </div>

                {/* Authentication Type */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold mb-1 uppercase tracking-wider">
                    <KeyRound className="w-3.5 h-3.5 text-slate-400" />
                    วิธีการลงชื่อเข้าใช้ (Auth Type)
                  </span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg border ${
                    authType === "Anonymous Account" 
                      ? "bg-amber-50 text-amber-700 border-amber-200" 
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`} id="auth-type-badge">
                    {authType || "Email Account"}
                  </span>
                </div>

                {/* Unique ID */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold mb-1 uppercase tracking-wider">
                    <Fingerprint className="w-3.5 h-3.5 text-slate-400" />
                    UID
                  </span>
                  <div className="text-[11px] font-mono select-all break-all bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-slate-500">
                    {currentUser.uid || "anon-guest-mode-local"}
                  </div>
                </div>

              </div>
            </div>
            
            {/* Quick helper note */}
            <div className="mt-6 p-3 bg-blue-50/50 rounded-xl text-xs text-blue-700 font-medium flex items-start gap-1.5 border border-blue-100">
              <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
              <span>รหัส UID นี้ใช้ในการจับคู่ข้อมูลพอร์ตกับฐานข้อมูล Cloud Firestore</span>
            </div>
          </div>

          {/* Interactive Simulated Classroom Card (Primary Context Action) */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xl flex flex-col justify-between" id="action-panel">
            <div>
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-200">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isTeacher ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"}`}>
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">
                    {isTeacher ? "บริการรายวิชาและการแข่งขัน" : "เข้าร่วมห้องเรียนและการลงทุน"}
                  </h3>
                  <p className="text-xs text-slate-400">ควบคุมและจัดสรรข้อมูลพอร์ตจำลอง</p>
                </div>
              </div>

              {isTeacher ? (
                // Teacher Action Area
                <div className="space-y-6" id="teacher-view">
                  <p className="text-sm text-slate-500 leading-relaxed">
                    ในฐานะอาจารย์ผู้สอน ท่านสามารถสร้างห้องเรียนจำลองเพื่อให้นักศึกษสามารถกรอกรหัสและเข้าร่วมพอร์ตจำลอง โดยในแผงจัดการจริงท่านจะควบคุมการเปิด/ปิด สถิติแต่ละรอบผลประกอบการได้
                  </p>
                  
                  {/* Create Class Sim Form */}
                  <form onSubmit={handleCreateClassSim} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3.5">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="className" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        ชื่อคลาสเรียนจำลองใหม่
                      </label>
                      <input
                        id="className"
                        name="className"
                        type="text"
                        placeholder="เช่น การวางแผนการเงิน FIN201"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 focus:border-blue-500 outline-none rounded-lg text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!className}
                      className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 font-bold text-sm text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4" />
                      สร้างห้องเรียน (Simulated)
                    </button>
                  </form>
                </div>
              ) : (
                // Student Action Area
                <div className="space-y-6" id="student-view">
                  <p className="text-sm text-slate-500 leading-relaxed">
                    ค้นหาและเข้าร่วมห้องเรียนจำลองของอาจารย์ด้วยรหัสห้องเรียน 6 หลักเพื่อจำลองสัดส่วนพอร์ตและวางแผนกระจายความเสี่ยงไปพร้อมกับเพื่อนนักศึกษาในเซกชัน
                  </p>

                  <form onSubmit={handleJoinClassSim} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3.5">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="classCode" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        รหัสห้องเรียน 6 หลัก (Class Code)
                      </label>
                      <input
                        id="classCode"
                        name="classCode"
                        type="text"
                        placeholder="ระบุรหัสคลาสเรียนจำลอง เช่น FD3B7A"
                        value={classCode}
                        onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                        maxLength={20}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 focus:border-emerald-500 outline-none rounded-lg text-sm font-semibold uppercase tracking-wider text-center"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!classCode}
                      className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 font-bold text-sm text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <DoorOpen className="w-4 h-4" />
                      มีรหัสแล้ว เข้าร่วมคลาสตอนนี้
                    </button>
                  </form>
                </div>
              )}

              {/* Mock Dashboard stats modules */}
              <div className="grid grid-cols-2 gap-4 mt-6" id="mock-stats">
                <div className="p-4 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    <Users className={`w-3.5 h-3.5 ${isTeacher ? 'text-blue-500' : 'text-emerald-500'}`} />
                    จำนวนการแข่งขัน
                  </div>
                  <div className="text-lg font-extrabold text-slate-800">1 เกมส์ปัจจุบัน</div>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    วันที่อัปเดตล่าสุด
                  </div>
                  <div className="text-sm font-semibold text-slate-800 py-0.5">วันนี้ (เซสชันล่าสุด)</div>
                </div>
              </div>

            </div>

            {/* Bottom Disclaimer */}
            <div className="pt-4 border-t border-slate-200 mt-6 text-xs text-slate-400 flex items-center justify-between">
              <span>ฐานข้อมูลคอลเลกชัน Firestore ทำงานเบื้องหลังพร้อมรองรับสแกนสถิติ</span>
              <span className="font-semibold text-blue-600">v1.0.0 Stable</span>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white px-8 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 font-medium gap-4">
        <p>Investment Sim - เกมจำลองการลงทุนเพื่อการวางแผนการเงิน</p>
        <div className="flex gap-4">
          <span>ความปลอดภัย: เข้ารหัส SSL & Firebase Auth: Active</span>
        </div>
      </footer>
    </div>
  );
}
