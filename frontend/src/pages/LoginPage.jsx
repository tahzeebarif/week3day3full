import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../services/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = isLogin
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
      const res = isLogin ? await loginUser(payload) : await registerUser(payload);
      localStorage.setItem('token', res.data.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-bg px-4">

      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] rounded-full bg-accent opacity-20 blur-[80px] -top-40 -left-40 animate-float" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-accent2 opacity-20 blur-[80px] -bottom-20 -right-20 animate-float" style={{animationDelay:'-3s'}} />
        <div className="absolute w-[300px] h-[300px] rounded-full bg-accent3 opacity-15 blur-[80px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float" style={{animationDelay:'-5s'}} />
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md bg-surface/85 backdrop-blur-2xl border border-white/[0.07] rounded-3xl p-10 shadow-2xl animate-slideUp">

        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-4xl font-syne font-black gradient-accent block mb-2">✦</span>
          <h1 className="font-syne text-4xl font-black gradient-text tracking-tight">TaskFlow</h1>
          <p className="text-[#8888aa] text-sm mt-2">
            {isLogin ? 'Welcome back. Sign in to continue.' : 'Create your account to get started.'}
          </p>
        </div>

        {/* Tab Switch */}
        <div className="flex bg-surface2 rounded-xl p-1 mb-7 border border-white/[0.07]">
          {['Login', 'Register'].map((tab) => (
            <button
              key={tab}
              onClick={() => { setIsLogin(tab === 'Login'); setError(''); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-dm font-medium transition-all duration-200 ${
                (isLogin ? 'Login' : 'Register') === tab
                  ? 'bg-accent text-white shadow-lg shadow-accent/30'
                  : 'text-[#8888aa] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#8888aa] uppercase tracking-widest">Full Name</label>
              <input
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-surface2 border border-white/[0.07] rounded-xl px-4 py-3 text-white placeholder-[#555577] text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#8888aa] uppercase tracking-widest">Email</label>
            <input
              type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="w-full bg-surface2 border border-white/[0.07] rounded-xl px-4 py-3 text-white placeholder-[#555577] text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#8888aa] uppercase tracking-widest">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              className="w-full bg-surface2 border border-white/[0.07] rounded-xl px-4 py-3 text-white placeholder-[#555577] text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
            />
          </div>

          {error && (
            <div className="bg-danger/10 border border-danger/30 text-danger px-4 py-3 rounded-xl text-sm">
              ⚠ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-accent to-purple-400 text-white py-3.5 rounded-xl font-syne font-bold text-base mt-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/40 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
          >
            {loading
              ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              : (isLogin ? 'Sign In →' : 'Create Account →')
            }
          </button>
        </form>
      </div>
    </div>
  );
}
