import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import api from '../api/axios';
import {
  ArrowRight, Wrench, CheckCircle, Clock, MapPin, Search,
  Calendar, ShieldCheck, AlertCircle, Phone, MessageSquare,
  Power, Bell, BellRing, Car, Bike, X, Zap, Battery,
  Droplets, Settings, Wind, AlertTriangle
} from 'lucide-react';

// ── Urgency colour map ──────────────────────────────────────────────────────
const URGENCY_STYLES = {
  high:   'bg-red-500/10 text-red-500 border-red-500/20',
  medium: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  low:    'bg-green-500/10 text-green-500 border-green-500/20',
};

// ── Notification Dropdown ───────────────────────────────────────────────────
const NotificationDropdown = ({ notifications, onClose, onMarkRead }) => (
  <div className="absolute top-full right-0 mt-3 w-[380px] bg-white rounded-[2rem] shadow-2xl border border-surface-container-high z-50 overflow-hidden animate-in zoom-in-95 duration-200">
    <div className="flex items-center justify-between px-7 py-5 border-b border-surface-container-high">
      <span className="font-display font-black text-lg tracking-tight">Incoming Alerts</span>
      <div className="flex items-center gap-3">
        <button onClick={onMarkRead} className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">
          Mark all read
        </button>
        <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
          <X size={18} />
        </button>
      </div>
    </div>
    <div className="max-h-[420px] overflow-y-auto">
      {notifications.length === 0 ? (
        <div className="py-16 text-center opacity-30 space-y-3">
          <Bell size={32} className="mx-auto" />
          <p className="font-bold text-xs uppercase tracking-widest">No alerts yet</p>
        </div>
      ) : (
        notifications.map((n) => (
          <div key={n.id}
            className={`flex gap-4 px-7 py-5 border-b border-surface-container-high/50 transition-colors hover:bg-surface-lowest ${!n.read ? 'bg-primary/3' : ''}`}>
            <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center shadow-sm ${n.vehicleType === 'Bike' ? 'bg-purple-500/10 text-purple-600' : 'bg-blue-500/10 text-blue-600'}`}>
              {n.vehicleType === 'Bike' ? <Bike size={20} /> : <Car size={20} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-black text-sm text-on-surface truncate">
                  {n.vehicleType} — {n.issueType}
                </span>
                {!n.read && <span className="w-2 h-2 bg-primary rounded-full shrink-0" />}
              </div>
              <p className="text-xs text-on-surface-variant font-medium truncate">{n.description}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50">
                  {n.distance} away
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${URGENCY_STYLES[n.urgency]}`}>
                  {n.urgency}
                </span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  </div>
);

// ── Job Card ────────────────────────────────────────────────────────────────
const JobCard = ({ job, onAccept, onDecline }) => (
  <div className="standard-card !p-8 space-y-6 group hover:-translate-y-2 hover:shadow-2xl border border-transparent hover:border-surface-container-high transition-all duration-300">
    {/* Header */}
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-surface-container-highest rounded-2.5xl flex items-center justify-center text-primary shadow-inner">
          {job.vehicleType === 'Car' ? <Car size={24} /> : <Bike size={24} />}
        </div>
        <div className="space-y-0.5">
          <h4 className="text-2xl font-display font-black italic">
            {job.vehicleType} — {job.issueType || 'Emergency'}
          </h4>
          <p className="text-xs font-bold text-on-surface-variant italic opacity-60">
            {job.distance} away · {job.customer}
          </p>
        </div>
      </div>
      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.15em] border shrink-0
        ${job.urgency === 'high'
          ? 'bg-red-500/10 text-red-500 border-red-500/20 animate-pulse'
          : job.urgency === 'medium'
          ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
          : 'bg-green-500/10 text-green-600 border-green-500/20'}`}>
        {job.urgency} Priority
      </span>
    </div>

    {/* Description */}
    <p className="text-sm font-medium text-on-surface-variant italic line-clamp-2 px-4 border-l-4 border-secondary/20">
      "{job.desc}"
    </p>

    {/* Actions */}
    <div className="flex gap-3">
      <button
        id={`accept-${job.id}`}
        onClick={() => onAccept(job)}
        className="flex-1 bg-green-500 shadow-xl shadow-green-500/10 hover:shadow-green-500/30 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all text-xs uppercase tracking-widest hover:scale-[1.02]"
      >
        Accept <CheckCircle size={16} />
      </button>
      <button
        id={`decline-${job.id}`}
        onClick={() => onDecline(job)}
        className="flex items-center justify-center w-14 h-14 bg-surface-container-low hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all border border-transparent hover:border-red-500/20"
      >
        <X size={20} />
      </button>
    </div>
  </div>
);

// ── New Request Pulse Banner ─────────────────────────────────────────────────
const NewRequestBanner = ({ count, onClick }) => (
  <div
    onClick={onClick}
    className="fixed top-24 left-1/2 -translate-x-1/2 z-50 cursor-pointer animate-bounce"
  >
    <div className="bg-primary text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-black text-sm uppercase tracking-widest border-2 border-white/20">
      <BellRing size={18} className="animate-spin" style={{ animationDuration: '2s' }} />
      {count} New Request{count > 1 ? 's' : ''} — Tap to view
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
const MechanicDashboard = () => {
  const {
    user,
    notifications,
    unreadCount,
    markNotificationsRead,
    liveJobQueue,
    setLiveJobQueue,
  } = useApp();

  const [isOnline, setIsOnline] = useState(true);
  const [activeJob, setActiveJob] = useState(null);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [showNewBanner, setShowNewBanner] = useState(false);
  const prevUnreadRef = useRef(0);
  const notifBtnRef = useRef(null);

  // Flash banner when new notifications arrive
  useEffect(() => {
    if (unreadCount > prevUnreadRef.current && !showNotifPanel) {
      setShowNewBanner(true);
      const t = setTimeout(() => setShowNewBanner(false), 4000);
      return () => clearTimeout(t);
    }
    prevUnreadRef.current = unreadCount;
  }, [unreadCount, showNotifPanel]);

  const handleAccept = async (job) => {
    try {
      const response = await api.put(`/jobs/${job.id}/accept?mechanicId=${user.id}`);
      const acceptedJob = response.data;
      setActiveJob({ 
        ...job, 
        status: 'ASSIGNED',
        id: acceptedJob.id
      });
      setLiveJobQueue((prev) => prev.filter((j) => j.id !== job.id));
    } catch (err) {
      console.error('Failed to accept job:', err);
    }
  };

  const handleDecline = (job) => {
    setLiveJobQueue((prev) => prev.filter((j) => j.id !== job.id));
  };

  const handleBannerClick = () => {
    setShowNewBanner(false);
    setShowNotifPanel(true);
    markNotificationsRead();
  };

  const toggleNotif = () => {
    setShowNotifPanel((v) => {
      if (!v) markNotificationsRead();
      return !v;
    });
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 flex flex-col gap-12 animate-in fade-in duration-800">
      {/* ── Floating Banner for new requests ── */}
      {showNewBanner && isOnline && (
        <NewRequestBanner count={unreadCount} onClick={handleBannerClick} />
      )}

      {/* ── Top Bar ── */}
      <header className="flex flex-col md:flex-row justify-between items-center bg-surface-container/50 p-10 rounded-[3rem] gap-8 border border-surface-container-high transition-transform hover:scale-[1.01]">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-primary-container rounded-[2rem] flex items-center justify-center text-white text-5xl font-display font-black border-4 border-white shadow-xl">
            {(user?.name?.[0] || 'S').toUpperCase()}
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-black tracking-tight leading-none">
              Welcome back, <span className="text-primary-container">{user?.name?.split(' ')[0] || 'Mechanic'}.</span>
            </h1>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-2 text-primary font-bold tracking-widest text-[10px] uppercase bg-primary/5 px-4 py-2 rounded-lg border border-primary/10">
                <ShieldCheck size={14} className="text-primary" /> Expert Level 5
              </div>
              <div className="text-xs font-bold text-on-surface-variant italic font-medium opacity-60">
                1,200+ Assisted Journeys
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* ── Notification Bell ── */}
          <div className="relative" ref={notifBtnRef}>
            <button
              id="notification-bell"
              onClick={toggleNotif}
              className="relative w-14 h-14 bg-surface-container-high rounded-2xl flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all shadow-sm group"
            >
              {unreadCount > 0
                ? <BellRing size={22} className="group-hover:rotate-12 transition-transform animate-wiggle" />
                : <Bell size={22} className="group-hover:rotate-12 transition-transform" />
              }
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
            {showNotifPanel && (
              <NotificationDropdown
                notifications={notifications}
                onClose={() => setShowNotifPanel(false)}
                onMarkRead={markNotificationsRead}
              />
            )}
          </div>

          {/* ── Online / Offline Toggle ── */}
          <div className="flex gap-4 p-2 bg-surface-container-highest rounded-2.5xl backdrop-blur-sm border border-surface-container-high shadow-inner">
            <button
              id="go-online"
              onClick={() => setIsOnline(true)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all
                ${isOnline ? 'bg-green-500 text-white shadow-xl shadow-green-500/20 scale-105' : 'text-on-surface-variant hover:bg-white/50'}`}
            >
              <Power size={18} fill={isOnline ? 'currentColor' : 'none'} />
              Online
            </button>
            <button
              id="go-offline"
              onClick={() => setIsOnline(false)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all
                ${!isOnline ? 'bg-red-500 text-white shadow-xl shadow-red-500/20 scale-105' : 'text-on-surface-variant hover:bg-white/50'}`}
            >
              <Power size={18} fill={!isOnline ? 'currentColor' : 'none'} />
              Offline
            </button>
          </div>
        </div>
      </header>

      {/* ── Offline Warning ── */}
      {!isOnline && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl px-8 py-5 flex items-center gap-4 animate-in slide-in-from-top duration-300">
          <AlertCircle size={24} className="text-red-500 shrink-0" />
          <p className="font-bold text-red-600 text-sm">
            You are currently <strong>Offline</strong>. New job requests are paused. Go Online to start receiving alerts.
          </p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-12 items-start">
        {/* ── Active Operation ── */}
        <div className="lg:col-span-2 space-y-12">
          <section className="space-y-8 animate-in slide-in-from-left duration-700">
            <div className="flex justify-between items-end gap-2 border-b border-surface-container-high pb-4">
              <h2 className="text-3xl font-display font-black leading-none text-on-surface uppercase tracking-tight">
                Active Operation
              </h2>
              <span className="text-secondary font-black tracking-widest uppercase text-xs italic">Critical Tracker</span>
            </div>

            {activeJob ? (
              <div className="bg-primary/5 border border-primary/20 rounded-[3rem] p-12 space-y-10 shadow-2xl relative overflow-hidden animate-in zoom-in-95 backdrop-blur-sm">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/5 blur-3xl rounded-full" />
                <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                  <div className="space-y-6 flex-1">
                    <div className="flex items-center gap-4">
                      <span className="px-5 py-2 bg-primary text-white rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-lg animate-pulse">
                        Live
                      </span>
                      <div className="text-xs font-bold text-primary italic uppercase tracking-[0.15em]">
                        Assigned to {activeJob.customer}
                      </div>
                    </div>
                    <h3 className="text-5xl font-display font-black tracking-tighter leading-none">
                      {activeJob.vehicleType}{' '}
                      <span className="text-primary-container italic block mt-2 underline decoration-4 underline-offset-8">
                        {activeJob.issueType || 'Repair Mission'}
                      </span>
                    </h3>
                    <p className="text-xl text-on-surface-variant font-medium leading-relaxed max-w-lg">
                      "{activeJob.desc}"
                    </p>
                  </div>
                  <div className="w-full md:w-auto flex flex-col gap-4">
                    <div className="bg-white p-6 rounded-3xl border border-surface-container shadow-lg flex items-center gap-6 group hover:translate-x-1 transition-transform">
                      <div className="w-14 h-14 bg-surface-container-low rounded-xl flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-white transition-all shadow-sm">
                        <MapPin size={24} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Destination</span>
                        <span className="text-lg font-black text-on-surface">{activeJob.distance} Away</span>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button className="flex-1 w-20 h-20 rounded-[2rem] bg-white border-2 border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-green-500 hover:text-white hover:border-green-500 transition-all shadow-md group">
                        <Phone size={28} className="group-hover:scale-110 transition-transform" />
                      </button>
                      <button className="flex-1 w-20 h-20 rounded-[2rem] bg-white border-2 border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white hover:border-primary transition-all shadow-md group">
                        <MessageSquare size={28} className="group-hover:rotate-12 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
                <button
                  id="finalize-job"
                  onClick={async () => {
                    try {
                      await api.put(`/jobs/${activeJob.id}/complete`);
                      setActiveJob(null);
                    } catch (err) {
                      console.error('Failed to complete job:', err);
                    }
                  }}
                  className="w-full btn-primary h-20 text-2xl group flex items-center justify-center gap-4"
                >
                  Finalize Completion
                  <CheckCircle size={28} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>
            ) : (
              <div className="h-64 border-4 border-dashed border-surface-container-highest rounded-[3rem] flex flex-col items-center justify-center text-on-surface-variant/30 gap-4 group hover:border-primary/20 transition-all bg-surface-lowest/50">
                <Search size={48} className="group-hover:rotate-12 transition-transform" />
                <span className="font-display font-black text-2xl tracking-tighter uppercase opacity-50">
                  No Active Mission
                </span>
              </div>
            )}
          </section>
        </div>

        {/* ── Incoming Job Queue ── */}
        <div className="space-y-12 animate-in slide-in-from-right duration-700">
          <section className="space-y-8">
            <div className="flex justify-between items-end gap-2 border-b border-surface-container-high pb-4">
              <h2 className="text-3xl font-display font-black leading-none text-on-surface uppercase tracking-tight">
                Job Queue
              </h2>
              <span className="text-secondary font-black tracking-widest uppercase text-xs italic">
                {isOnline ? 'Live' : 'Paused'}
              </span>
            </div>

            <div className="flex flex-col gap-6">
              {liveJobQueue.length > 0 ? (
                liveJobQueue.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onAccept={handleAccept}
                    onDecline={handleDecline}
                  />
                ))
              ) : (
                <div className="text-center py-12 space-y-4 opacity-30">
                  <Clock size={32} className="mx-auto" />
                  <span className="font-bold tracking-widest text-xs uppercase italic">
                    Monitoring Traffic Flow...
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* ── Dispatch Insights ── */}
          <section className="standard-card p-10 bg-linear-to-br from-primary-container to-primary text-white space-y-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-2xl -mr-16 -mt-16 rounded-full" />
            <div className="space-y-2 relative z-10">
              <h3 className="text-2xl font-display font-black flex items-center gap-2">
                <AlertCircle size={20} className="text-green-300" /> Dispatch Insights
              </h3>
              <p className="opacity-70 font-medium italic text-sm leading-relaxed">
                System monitoring indicates high repair traffic in sector 7-A. Relocating there may improve mission acquisition by 40%.
              </p>
            </div>
            <button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black py-4 rounded-xl transition-all text-xs uppercase tracking-[0.2em] relative z-10 flex items-center justify-center gap-2">
              Acknowledge Intelligence <ArrowRight size={14} />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MechanicDashboard;
