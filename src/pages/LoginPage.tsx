import React, { useState } from "react";
import { motion } from "motion/react";
import { Landmark, Mail, Eye, EyeOff, ShieldAlert, CheckCircle2, User, Sparkles, ArrowLeft } from "lucide-react";
import { UserRole } from "../types";
import { api } from "../services/firebase";

interface LoginPageProps {
  onNavigate: (route: string, params?: any) => void;
  initialRole?: UserRole;
}

export default function LoginPage({ onNavigate, initialRole }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  // Choose role if desired, or support custom view
  const [role, setRole] = useState<UserRole>(initialRole || "student");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email) {
      setError("กรุณากรอกอีเมล");
      return;
    }
    if (!password) {
      setError("กรุณากรอกรหัสผ่าน");
      return;
    }

    setLoading(true);
    try {
      await api.loginUser(email, password);
      setSuccess(true);
      setTimeout(() => {
        onNavigate("/dashboard");
      }, 1000);
    } catch (err: any) {
      console.error(err);
      let translatedErr = "ไม่สามารถเข้าสู่ระบบได้ กรุณาตรวจสอบอีเมลและรหัสผ่าน";
      if (err && err.code) {
        switch (err.code) {
          case "auth/user-not-found":
          case "auth/wrong-password":
          case "auth/invalid-credential":
            translatedErr = "ไม่พบผู้ใช้งาน หรือรหัสผ่านไม่ถูกต้อง";
            break;
          case "auth/invalid-email":
            translatedErr = "รูปแบบอีเมลไม่ยอมรับ";
            break;
        }
      } else if (err && err.message) {
        translatedErr = err.message;
      }
      setError(translatedErr);
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setError(null);
    setGuestLoading(true);
    try {
      await api.loginAnonymously();
      setSuccess(true);
      setTimeout(() => {
        onNavigate("/dashboard");
      }, 1000);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "เข้าสู่ระบบในฐานะผู้เยี่ยมชมล้มเหลว");
    } finally {
      setGuestLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-center px-6 py-12 font-sans selection:bg-blue-100 selection:text-blue-950">
      
      {/* Go Back Link */}
      <div className="absolute top-6 left-6" id="back-button">
        <button
          onClick={() => onNavigate("/")}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>หน้าหลัก</span>
        </button>
      </div>

      <div className="w-full max-w-md mx-auto" id="login-container">
        
        {/* Brand/Header */}
        <div className="text-center mb-8" id="login-header">
          <div className="inline-flex p-3 bg-blue-600 rounded-2xl text-white shadow-lg mb-4">
            <Landmark className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            ยินดีต้อนรับกลับมา
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            เข้าสู่ระบบเพื่อใช้งานห้องเรียน {role === "teacher" ? "อาจารย์ผู้สอน" : "นักศึกษา"}
          </p>
        </div>

        {/* Login Card */}
        <div className={`bg-white p-8 rounded-2xl border border-slate-200 shadow-xl border-t-4 transition-all duration-300 ${role === 'teacher' ? 'border-t-blue-600' : 'border-t-emerald-600'}`} id="login-card">
          {success ? (
            <motion.div 
              className="text-center py-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">เข้าสู่ระบบสำเร็จ!</h3>
              <p className="text-sm text-slate-500 mt-2">กำลังตรวจสอบสถานะระดับคุณ...</p>
            </motion.div>
          ) : (
            <div className="space-y-6">
              
              {/* Error Callout */}
              {error && (
                <motion.div 
                   className="flex items-start gap-2.5 p-3.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-xs"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  id="error-callout"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="font-semibold leading-relaxed">{error}</span>
                </motion.div>
              )}

              {/* Role Toggle Tabs */}
              <div id="role-toggle-tabs">
                <div className="flex border-b border-slate-200 pb-px mb-4">
                  <button
                    type="button"
                    onClick={() => setRole("student")}
                    className={`flex-1 text-center pb-3 text-sm font-bold border-b-2 cursor-pointer transition-all duration-200 ${
                      role === "student"
                        ? "border-emerald-600 text-emerald-600"
                        : "border-transparent text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    นักศึกษา
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("teacher")}
                    className={`flex-1 text-center pb-3 text-sm font-bold border-b-2 cursor-pointer transition-all duration-200 ${
                      role === "teacher"
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    อาจารย์ผู้สอน
                  </button>
                </div>
              </div>

              {/* Form elements */}
              <form onSubmit={handleLogin} className="space-y-4" id="login-form">
                
                {/* Email input */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    อีเมล (Email)
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className={`w-full pl-10 pr-4 py-3 border border-slate-200 outline-none rounded-xl text-sm transition-all bg-slate-50 focus:bg-white focus:ring-1 ${role === 'teacher' ? 'focus:border-blue-500 focus:ring-blue-500' : 'focus:border-emerald-500 focus:ring-emerald-500'}`}
                    />
                  </div>
                </div>

                {/* Password input */}
                <div>
                  <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    รหัสผ่าน (Password)
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="อย่างน้อย 6 ตัวอักษร"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className={`w-full px-4 py-3 border border-slate-200 outline-none rounded-xl text-sm transition-all bg-slate-50 focus:bg-white focus:ring-1 ${role === 'teacher' ? 'focus:border-blue-500 focus:ring-blue-500' : 'focus:border-emerald-500 focus:ring-emerald-500'}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading || guestLoading}
                  className={`w-full flex items-center justify-center py-3.5 px-4 text-white font-bold rounded-xl text-sm transition-all duration-150 cursor-pointer shadow-md h-[48px] ${
                    role === "teacher" 
                      ? "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400" 
                      : "bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400"
                  }`}
                  id="submit-login-btn"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      กำลังเข้าสู่ระบบ...
                    </span>
                  ) : (
                    "เข้าสู่ระบบ"
                  )}
                </button>
              </form>

              {/* Divider lines */}
              <div className="relative flex py-2 items-center" id="divider">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-3 text-xs text-slate-400 font-semibold tracking-wider uppercase">หรือ</span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>

              {/* Guest/Anonymous Access (Students Only) */}
              <div className="text-center" id="anonymous-login-section">
                <button
                  type="button"
                  onClick={handleGuestLogin}
                  disabled={loading || guestLoading}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white hover:bg-slate-50 text-emerald-600 font-bold border border-slate-200 rounded-xl text-sm transition-all duration-150 cursor-pointer shadow-sm disabled:opacity-50 h-[48px]"
                  id="anonymous-login-btn"
                >
                  {guestLoading ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-4 border-2 border-emerald-600/30 border-t-emerald-600 rounded-full animate-spin"></span>
                      กำลังล็อกอินผู้เข้าชม...
                    </span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-500 animate-bounce" />
                      ลองใช้งานแบบจำลองทันที (ผู้เยี่ยมชม)
                    </>
                  )}
                </button>
                <p className="text-[11px] text-slate-400 mt-2">
                  *ข้อมูลจำลองในฐานะผู้เยี่ยมชมจะอิงตามอุปกรณ์ของท่าน (Anonymous)
                </p>
              </div>

            </div>
          )}
        </div>

        {/* Go to register screen footer */}
        <p className="text-center text-sm text-slate-500 mt-6" id="footer-register-redirect">
          ยังไม่มีบัญชีผู้ใช้งานใช่ไหม?{" "}
          <button
            onClick={() => onNavigate("/register", { role })}
            className={`font-bold transition-colors cursor-pointer ${role === 'teacher' ? 'text-blue-600 hover:text-blue-800' : 'text-emerald-600 hover:text-emerald-800'}`}
          >
            สร้างบัญชีใหม่ที่นี่
          </button>
        </p>
      </div>
    </div>
  );
}
