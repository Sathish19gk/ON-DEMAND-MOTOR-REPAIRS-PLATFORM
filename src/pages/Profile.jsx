import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Shield, Car, History, Wrench, Settings, ArrowRight, Star, CreditCard, Bell, ChevronRight, LogOut } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useApp();

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 animate-in fade-in duration-800">
      <header className="flex flex-col md:flex-row items-center justify-between p-12 bg-primary-container rounded-[3rem] text-white relative overflow-hidden shadow-2xl mb-12 lg:mb-20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl -mr-32 -mt-32 rounded-full"></div>
        <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
          <div className="w-32 h-32 bg-white/20 rounded-[2.5rem] flex items-center justify-center text-white text-6xl font-display font-black border-4 border-white/30 backdrop-blur-xl shadow-2xl">
            {user?.name?.[0] || 'U'}
          </div>
          <div className="space-y-3 text-center md:text-left">
            <h1 className="text-4xl lg:text-5xl font-display font-black tracking-tight leading-none italic">{user?.name || 'Guardian User'}</h1>
            <div className="flex gap-4 items-center justify-center md:justify-start">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-[0.2em] border border-white/20">
                <Shield size={14} className="text-green-300" /> Standard Account
              </div>
              <div className="text-sm font-bold opacity-60 italic">{user?.role === 'customer' ? 'Vehicle Owner' : 'Expert Mechanic'}</div>
            </div>
          </div>
        </div>
        <button onClick={logout} className="mt-8 md:mt-0 p-4 bg-white/10 hover:bg-white text-white hover:text-primary rounded-2xl transition-all border border-white/20 group hidden md:block">
          <LogOut size={24} className="group-hover:rotate-12 transition-transform" />
        </button>
      </header>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Personal Details */}
        <section className="space-y-10 animate-in slide-in-from-left duration-700">
          <div className="flex justify-between items-end border-b border-surface-container-high pb-4">
            <h2 className="text-2xl font-display font-black leading-none text-on-surface uppercase tracking-tight italic">Personal Profile</h2>
            <span className="text-primary-container font-black tracking-widest uppercase text-[10px] opacity-40 italic underline-offset-4 decoration-primary-container/20">Verified Identity</span>
          </div>
          <div className="space-y-6 px-4">
            <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-white transition-all shadow-inner border border-surface-container-high">
                    <User size={24} />
                </div>
                <div className="flex flex-col">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-40 italic">Full Identity</label>
                    <span className="text-xl font-black text-on-surface">{user?.name}</span>
                </div>
            </div>
            <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-white transition-all shadow-inner border border-surface-container-high">
                    <Mail size={24} />
                </div>
                <div className="flex flex-col">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-40 italic">Global Access Email</label>
                    <span className="text-xl font-black text-on-surface">{user?.role === 'customer' ? 'john@example.com' : 'suresh@expert.com'}</span>
                </div>
            </div>
            <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-white transition-all shadow-inner border border-surface-container-high">
                    <Car size={24} />
                </div>
                <div className="flex flex-col">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-40 italic">Primary Fleet Vehicle</label>
                    <span className="text-xl font-black text-on-surface">{user?.role === 'customer' ? 'Tesla Model 3' : 'Service Van V2'}</span>
                </div>
            </div>
          </div>
        </section>

        {/* Quick Actions / Stats */}
        <section className="space-y-10 animate-in slide-in-from-right duration-700">
          <div className="flex justify-between items-end border-b border-surface-container-high pb-4">
            <h2 className="text-2xl font-display font-black leading-none text-on-surface uppercase tracking-tight italic">Service Analytics</h2>
            <span className="text-primary-container font-black tracking-widest uppercase text-[10px] opacity-40 italic underline-offset-4 decoration-primary-container/20">System Performance</span>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="standard-card p-10 bg-surface-container border border-surface-container-high hover:border-primary-container transition-all group shadow-inner">
                <History className="text-primary-container mb-4 group-hover:rotate-45 transition-transform" />
                <div className="text-4xl font-display font-black leading-none">{user?.role === 'customer' ? '12' : '1,200'}</div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-40 italic mt-2">{user?.role === 'customer' ? 'Total Missions' : 'Service Success'}</div>
            </div>
            <div className="standard-card p-10 bg-surface-container border border-surface-container-high hover:border-primary-container transition-all group shadow-inner">
                <Star className="text-amber-500 mb-4 group-hover:scale-125 transition-transform" />
                <div className="text-4xl font-display font-black leading-none">{user?.role === 'customer' ? '4.9' : '4.98'}</div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-40 italic mt-2">Reputation Index</div>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <button className="flex items-center justify-between p-6 bg-surface-container-low rounded-2xl hover:bg-white transition-all border border-transparent hover:border-surface-container-high group shadow-sm">
                <div className="flex gap-4 items-center font-black uppercase tracking-widest text-xs italic">
                    <CreditCard size={18} className="text-primary" /> Global Payment Settings
                </div>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform opacity-40" />
            </button>
            <button className="flex items-center justify-between p-6 bg-surface-container-low rounded-2xl hover:bg-white transition-all border border-transparent hover:border-surface-container-high group shadow-sm">
                <div className="flex gap-4 items-center font-black uppercase tracking-widest text-xs italic">
                    <Bell size={18} className="text-secondary" /> Notification Center
                </div>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform opacity-40" />
            </button>
            <button className="flex items-center justify-between p-6 bg-surface-container-low rounded-2xl hover:bg-white transition-all border border-transparent hover:border-surface-container-high group shadow-sm">
                <div className="flex gap-4 items-center font-black uppercase tracking-widest text-xs italic">
                    <Settings size={18} className="text-on-surface-variant" /> Guardian Core Settings
                </div>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform opacity-40" />
            </button>
          </div>
        </section>
      </div>

      <div className="mt-20 pt-16 border-t border-surface-container-high flex flex-col md:flex-row items-center justify-between gap-10 opacity-30 italic">
        <p className="font-bold flex items-center justify-center gap-2 text-on-surface-variant uppercase tracking-widest text-[10px]">
            <Shield size={14} className="text-green-500" /> End-to-End Secure Profile
        </p>
        <button onClick={logout} className="md:hidden btn-primary bg-red-500 hover:bg-red-600 block shadow-2xl">
          Terminate Secure Session
        </button>
      </div>
    </div>
  );
};

export default Profile;
