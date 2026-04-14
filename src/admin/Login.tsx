import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, User, ShieldCheck } from 'lucide-react';
import { storage } from '../services/storage';
import { useTranslation } from '../hooks/useTranslation';

export const Login: React.FC = () => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Updated password as per request
    if (username === 'root' && password === 'secure_custom_password') {
      localStorage.setItem('mai_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-[2.5rem] bg-white/5 border border-white/10 p-10 backdrop-blur-2xl shadow-[0_0_100px_rgba(0,0,0,0.5)]"
      >
        <div className="mb-10 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10 shadow-[0_0_30px_rgba(139,92,246,0.2)]">
            <ShieldCheck size={40} className="text-purple-400" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">{t('admin.login_title')}</h2>
          <p className="text-white/40 font-light">{t('admin.login_subtitle')}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-widest text-white/30 ml-2">{t('admin.username')}</label>
            <div className="relative group">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-purple-400 transition-colors" size={20} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-14 pr-6 outline-none transition-all focus:border-purple-500/50 focus:bg-white/10"
                placeholder="root"
                required
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-widest text-white/30 ml-2">{t('admin.password')}</label>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-purple-400 transition-colors" size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-14 pr-6 outline-none transition-all focus:border-purple-500/50 focus:bg-white/10"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-sm text-red-400 font-medium"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-white py-5 font-bold text-black transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            {t('admin.sign_in')}
          </button>
        </form>
      </motion.div>
    </div>
  );
};
