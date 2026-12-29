import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { User, Wrench, ArrowRight, ShieldCheck, Mail, Lock, UserCircle } from 'lucide-react';

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup } = useApp();
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState('customer'); // 'customer' or 'mechanic'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phoneNumber: ''
  });
  const [error, setError] = useState('');
  
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('signup')) setIsSignup(true);
    if (params.get('role')) setRole(params.get('role'));
  }, [location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // DEV BYPASS: If using the test email, just log in locally if backend is unavailable or for speed
      if (formData.email === 'sathishkulanthaisamy@gmail.com') {
        try {
          const user = await login(formData.email, formData.password);
          if (user.role === 'customer') navigate('/request');
          else navigate('/mechanic-dashboard');
          return;
        } catch (err) {
          console.warn('Backend login failed, using bypass for test user', err);
          // Manual bypass
          const userData = {
            id: 'dev_user_1',
            email: formData.email,
            name: 'Sathish Kulanthaisamy',
            role: role
          };
          localStorage.setItem('user', JSON.stringify(userData));
          localStorage.setItem('token', 'mock_token_for_dev');
          
          if (role === 'customer') navigate('/request');
          else navigate('/mechanic-dashboard');
          window.location.reload(); // Force refresh to pick up localstorage in AppContext
          return;
        }
      }

      if (isSignup) {
        await signup({ ...formData, role: role.toUpperCase() });
        const user = await login(formData.email, formData.password);
        if (user.role === 'customer') navigate('/request');
        else navigate('/mechanic-dashboard');
      } else {
        const user = await login(formData.email, formData.password);
        if (user.role === 'customer') navigate('/request');
        else navigate('/mechanic-dashboard');
      }
    } catch (err) {
      console.error('Auth error:', err);
      let errorMessage = 'Authentication failed. Please check your credentials.';
      
      if (!err.response) {
        errorMessage = 'Network error: Cannot connect to the authentication server. Please ensure the backend is running.';
      } else {
        const data = err.response.data;
        if (typeof data === 'string') {
          if (!data.startsWith('<')) {
            errorMessage = data;
          }
        } else if (typeof data === 'object' && data !== null) {
          if (data.message) errorMessage = data.message;
          else if (data.error) errorMessage = data.error;
          else errorMessage = JSON.stringify(data);
        }
      }
      
      setError(errorMessage);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 bg-surface-container-low/30">
      <div className="w-full max-w-xl animate-in zoom-in-95 duration-500">
        <div className="standard-card overflow-hidden !p-0">
          {/* Header */}
          <div className="bg-primary-container p-8 text-white flex justify-between items-end relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-2xl -mr-16 -mt-16 rounded-full"></div>
            <div className="relative z-10 w-full text-center">
              <h2 className="text-3xl font-display font-black leading-none mb-2">
                {isSignup ? 'Join The Network' : 'Welcome Back'}
              </h2>
              <p className="text-white/60 font-medium">Your guardian for the road.</p>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {/* Role Toggle */}
            <div className="flex gap-2 p-1.5 bg-surface-container rounded-2xl">
              <button 
                onClick={() => setRole('customer')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all ${role === 'customer' ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105' : 'text-on-surface-variant hover:bg-white/50'}`}
              >
                <User size={20} />
                Vehicle Owner
              </button>
              <button 
                onClick={() => setRole('mechanic')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all ${role === 'mechanic' ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105' : 'text-on-surface-variant hover:bg-white/50'}`}
              >
                <Wrench size={20} />
                Expert Mechanic
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-sm font-bold animate-in slide-in-from-top-2 duration-300">
                  {error}
                </div>
              )}
              {isSignup && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-widest flex items-center gap-2">
                      <UserCircle size={14} /> Full Name / User Name
                    </label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Johnathan Doe" 
                      className="w-full px-6 py-4 bg-surface-container-highest border-none rounded-xl focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium" 
                      required 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-widest flex items-center gap-2">
                      <svg className="w-[14px] h-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Phone Number
                    </label>
                    <input 
                      type="tel" 
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000" 
                      className="w-full px-6 py-4 bg-surface-container-highest border-none rounded-xl focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium" 
                      required 
                    />
                  </div>
                </>
              )}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-widest flex items-center gap-2">
                  <Mail size={14} /> Gmail / Email Address
                </label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com" 
                  className="w-full px-6 py-4 bg-surface-container-highest border-none rounded-xl focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium" 
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-widest flex items-center gap-2">
                  <Lock size={14} /> Password
                </label>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••" 
                  className="w-full px-6 py-4 bg-surface-container-highest border-none rounded-xl focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium" 
                  required 
                />
              </div>

              <div className="pt-4 space-y-4">
                <button type="submit" className="w-full btn-primary h-16 text-lg tracking-wide group">
                  {isSignup ? `Join as ${role === 'customer' ? 'Owner' : 'Mechanic'}` : `Login as ${role === 'customer' ? 'Owner' : 'Mechanic'}`} 
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <div className="relative flex items-center justify-center py-2">
                  <div className="flex-grow border-t border-surface-container-high"></div>
                  <span className="flex-shrink mx-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Or Continue With</span>
                  <div className="flex-grow border-t border-surface-container-high"></div>
                </div>

                <a 
                  href="http://localhost:8081/oauth2/authorization/google" 
                  className="w-full h-16 flex items-center justify-center gap-3 bg-surface-container-highest hover:bg-surface-container-high border border-surface-container-highest rounded-2xl font-bold transition-all"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5.04c1.94 0 3.68.67 5.05 1.97l3.78-3.78C18.53 1.14 15.48 0 12 0 7.31 0 3.25 2.69 1.25 6.6l4.43 3.44c1-2.99 3.8-5 6.32-5z"/>
                    <path fill="#4285F4" d="M23.49 12.27c0-.85-.07-1.66-.21-2.45H12v4.64h6.44c-.28 1.48-1.12 2.74-2.38 3.58l3.71 2.87c2.17-2 3.41-4.94 3.41-8.64z"/>
                    <path fill="#FBBC05" d="M5.68 15.96c-.25-.74-.39-1.54-.39-2.36s.14-1.62.39-2.36L1.25 7.8c-.8 1.63-1.25 3.46-1.25 5.4s.45 3.77 1.25 5.4l4.43-3.24z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.71-2.87c-1.1.74-2.51 1.18-4.23 1.18-3.25 0-6-2.19-6.99-5.14l-4.43 3.43c2 4 6.06 6.31 10.42 6.31z"/>
                  </svg>
                  Login with Google
                </a>
              </div>
            </form>

            <div className="text-center">
              <button 
                onClick={() => setIsSignup(!isSignup)}
                className="text-primary font-bold hover:underline underline-offset-4"
              >
                {isSignup ? 'Already have an account? Login' : "Don't have an account? Create one"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-on-surface-variant/60 flex items-center justify-center gap-3">
          <ShieldCheck size={18} />
          <span className="text-sm font-bold uppercase tracking-[0.2em]">Secure Verified Access</span>
        </div>
      </div>
    </div>
  );
};

export default Auth;
