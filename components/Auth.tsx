
import React, { useState } from 'react';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) return;
    onLogin({ name: isLogin ? 'Hello' : name, email });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#fcfdfe] font-inter">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgb(0,0,0,0.05)] p-12 space-y-10 border border-slate-50">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">LinguistAI</h1>
          <p className="text-slate-400 font-medium">
            {isLogin ? 'Hisobingizga kiring' : 'Yangi hisob yarating'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Ism</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ismingizni kiriting"
                className="w-full px-6 py-4 rounded-2xl border border-slate-100 focus:border-violet-300 focus:ring-4 focus:ring-violet-50 transition-all bg-slate-50/50 text-slate-700 placeholder:text-slate-300"
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Emailingiz"
              className="w-full px-6 py-4 rounded-2xl border border-slate-100 focus:border-violet-300 focus:ring-4 focus:ring-violet-50 transition-all bg-slate-50/50 text-slate-700 placeholder:text-slate-300"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Parol</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-6 py-4 rounded-2xl border border-slate-100 focus:border-violet-300 focus:ring-4 focus:ring-violet-50 transition-all bg-slate-50/50 text-slate-700 placeholder:text-slate-300"
            />
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-[#7c3aed] text-white font-bold rounded-2xl hover:bg-[#6d28d9] transition-all active:scale-[0.98] shadow-xl shadow-violet-100 mt-6"
          >
            {isLogin ? 'Kirish' : "Ro'yxatdan o'tish"}
          </button>
        </form>

        <div className="text-center pt-2">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm font-semibold text-slate-400 hover:text-[#7c3aed] transition-colors"
          >
            {isLogin ? "Hisobingiz yo'qmi? Ro'yxatdan o'ting" : "Hisobingiz bormi? Kiring"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
