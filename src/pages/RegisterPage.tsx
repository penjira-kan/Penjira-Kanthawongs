import React, { useState } from "react";
import { motion } from "motion/react";
import { Landmark, Eye, EyeOff, User, Mail, ShieldAlert, CheckCircle2, ArrowLeft } from "lucide-react";
import { UserRole } from "../types";
import { api } from "../services/firebase";

interface RegisterPageProps {
  onNavigate: (route: string, params?: any) => void;
  initialRole?: UserRole;
}

export default function RegisterPage({ onNavigate, initialRole }: RegisterPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<UserRole>(initialRole || "student");
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    if (!email) return "กรุณากรอกอีเมล";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "รูปแบบอีเมลไม่ถูกต้อง";
    if (!password) return "กรุณากรอกรหัสผ่าน";
    if (password.length < 6) return "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร";
    if (password !== confirmPassword) return "รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน";
    if (!role) return "กรุณาเลือกประเภทผู้ใช้งาน";
    return null;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await api.registerUser(email, password, role);
      setSuccess(true);
      setTimeout(() => {
        onNavigate("/dashboard");
      }, 1500);
    } catch (err: any) {
      console.error(err);
      let translatedErr = "ไม่สามารถลงทะเบียนได้ กรุณาลองใหม่อีกครั้ง";
      if (err && err.code) {
        switch (err.code) {
          case "auth/email-already-in-use":
            translatedErr = "อีเมลนี้ถูกใช้งานในระบบแล้ว";
            break;
          case "auth/invalid-email":
            translatedErr = "รูปแบบอีเมลไม่ถูกต้อง";
            break;
          case "auth/weak-password":
            translatedErr = "รหัสผ่านไม่ปลอดภัย กรุณาใช้รหัสผ่านที่รัดกุมขึ้น";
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

      <div className="w-full max-w-md mx-auto" id="register-container">
        
        {/* Brand/Header */}
        <div className="text-center mb-8" id="register-header">
          <div className="inline-flex p-3 bg-blue-600 rounded-2xl text-white shadow-lg mb-4">
            <Landmark className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            สร้างบัญชีใหม่
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            เพื่อเข้าร่วมหรือบริหารห้องเรียนจำลองการลงทุน
          </p>
        </div>

        {/* Register Card */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl border-t-4 border-t-blue-600" id="register-card">
          {success ? (
            <motion.div 
              className="text-center py-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">ลงทะเบียนสำเร็จ!</h3>
              <p className="text-sm text-slate-500 mt-2">
                กำลังนำคุณเข้าสู่แดชบอร์ดการแข่งขัน...
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-5" id="register-form">
              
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

              {/* Role Select Buttons */}
              <div id="role-selector">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                  ประเภทผู้ใช้งาน
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("student")}
                    className={`flex items-center justify-center gap-2 py-3 px-4 border rounded-xl font-semibold text-sm transition-all duration-150 cursor-pointer ${
                      role === "student"
                        ? "border-emerald-600 bg-emerald-50/50 text-emerald-700 font-bold shadow-sm"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                    }`}
                    id="role-student-btn"
                  >
                    <User className="w-4 h-4" />
                    นักศึกษา
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("teacher")}
                    className={`flex items-center justify-center gap-2 py-3 px-4 border rounded-xl font-semibold text-sm transition-all duration-150 cursor-pointer ${
                      role === "teacher"
                        ? "border-blue-600 bg-blue-50/50 text-blue-700 font-bold shadow-sm"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                    }`}
                    id="role-teacher-btn"
                  >
                    <Landmark className="w-4 h-4" />
                    อาจารย์ผู้สอน
                  </button>
                </div>
              </div>

              {/* Email */}
              <div id="email-field-container">
                <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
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
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none rounded-xl text-sm transition-all bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              {/* Password */}
              <div id="password-field-container">
                <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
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
                    className="w-full px-4 py-3 border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none rounded-xl text-sm transition-all bg-slate-50 focus:bg-white"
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

              {/* Confirm Password */}
              <div id="confirm-password-field-container">
                <label htmlFor="confirmPassword" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  ยืนยันรหัสผ่าน (Confirm Password)
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="กรอกรหัสผ่านอีกครั้งเพื่อตรวจสอบ"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none rounded-xl text-sm transition-all bg-slate-50 focus:bg-white"
                />
              </div>

              {/* Register Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center py-3.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl text-sm transition-all duration-150 cursor-pointer shadow-md h-[48px]"
                id="submit-register-btn"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    กำลังลงทะเบียน...
                  </span>
                ) : (
                  "สร้างบัญชี"
                )}
              </button>
            </form>
          )}
        </div>

        {/* Already have account footer link */}
        <p className="text-center text-sm text-slate-500 mt-6" id="footer-login-redirect">
          มีบัญชีอยู่แล้ว?{" "}
          <button
            onClick={() => onNavigate("/login", { role })}
            className="font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
          >
            เข้าสู่ระบบที่นี่
          </button>
        </p>
      </div>
    </div>
  );
}
