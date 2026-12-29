import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import api from '../api/apiClient';
import {
  Car, Bike, Clock, AlertTriangle, Upload, MapPin, CheckCircle,
  Zap, Droplets, Wind, Wrench, Battery, Settings, ChevronRight,
  Loader, BellRing, XCircle
} from 'lucide-react';

// ── Issue categories per vehicle type ──────────────────────────────────────────
const ISSUE_CATEGORIES = {
  car: [
    { id: 'flat_tyre',   icon: Droplets,  label: 'Flat Tyre',       color: '#ef4444' },
    { id: 'engine',      icon: Settings,  label: 'Engine Issue',    color: '#f97316' },
    { id: 'battery',     icon: Battery,   label: 'Dead Battery',    color: '#eab308' },
    { id: 'overheating', icon: Wind,      label: 'Overheating',     color: '#f43f5e' },
    { id: 'accident',    icon: AlertTriangle, label: 'Accident Damage', color: '#8b5cf6' },
    { id: 'fuel',        icon: Droplets,  label: 'Out of Fuel',     color: '#06b6d4' },
    { id: 'brake',       icon: Zap,       label: 'Brake Failure',   color: '#dc2626' },
    { id: 'other_car',   icon: Wrench,    label: 'Other',           color: '#6b7280' },
  ],
  bike: [
    { id: 'flat_tyre_b', icon: Droplets,  label: 'Flat Tyre',       color: '#ef4444' },
    { id: 'chain',       icon: Settings,  label: 'Chain Broken',    color: '#f97316' },
    { id: 'battery_b',   icon: Battery,   label: 'Dead Battery',    color: '#eab308' },
    { id: 'engine_b',    icon: Settings,  label: 'Engine Seized',   color: '#f43f5e' },
    { id: 'puncture',    icon: Wind,      label: 'Puncture',        color: '#8b5cf6' },
    { id: 'accident_b',  icon: AlertTriangle, label: 'Accident Damage', color: '#06b6d4' },
    { id: 'lights',      icon: Zap,       label: 'Electrical / Lights', color: '#10b981' },
    { id: 'other_bike',  icon: Wrench,    label: 'Other',           color: '#6b7280' },
  ],
};

// ── Helper ─────────────────────────────────────────────────────────────────────
const ArrowRight = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);

// ── Toast notification component ───────────────────────────────────────────────
const BroadcastToast = ({ visible, onDone }) => (
  <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[999] flex flex-col items-center gap-3 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 pointer-events-none'}`}>
    <div className="bg-gray-900 text-white px-8 py-5 rounded-3xl shadow-2xl flex items-center gap-4 min-w-[340px] border border-white/10 backdrop-blur-xl">
      <BellRing size={24} className="text-green-400 animate-bounce" />
      <div className="flex flex-col">
        <span className="font-black text-base tracking-tight">Mechanics Notified!</span>
        <span className="text-white/60 text-xs font-medium">3 nearby mechanics received your alert</span>
      </div>
      <button onClick={onDone} className="ml-auto text-white/40 hover:text-white transition-colors">
        <XCircle size={20} />
      </button>
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
const RequestService = () => {
  const navigate = useNavigate();
  const { setCurrentRequest, broadcastRequest, user, loading } = useApp();
  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    vehicleType: 'car',
    issueType: [], // Array for multiple selections
    description: '',
    urgency: 'medium',
    timeWindow: 'As Soon As Possible',
    location: 'Current Location',
    images: [],
  });

  const issues = ISSUE_CATEGORIES[formData.vehicleType];
  const selectedIssues = issues.filter((i) => formData.issueType.includes(i.id));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const request = {
      ...formData,
      issueType: selectedIssues.map(i => i.label).join(', ') || 'General Issue',
      customerName: user?.name || 'Anonymous User',
      id: Date.now(),
      status: 'requested',
      createdAt: new Date().toISOString(),
    };

    setCurrentRequest(request);
    const savedJob = await broadcastRequest(request);

    // Show toast then navigate to tracking
    setShowToast(true);
    setTimeout(() => {
      if (savedJob && savedJob.id) {
        navigate(`/booking-success/${savedJob.id}`);
      } else {
        navigate('/mechanics');
      }
    }, 2200);
  };

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 overflow-hidden">
      <BroadcastToast visible={showToast} onDone={() => setShowToast(false)} />

      {/* Header */}
      <header className="mb-12 space-y-4 animate-in slide-in-from-top duration-700">
        <div className="flex gap-2 items-center text-primary-container font-black uppercase tracking-[0.3em] text-xs">
          <span className="w-8 h-1 bg-primary-container rounded-full opacity-30" />
          Create Repair Request
        </div>
        <h1 className="text-5xl font-display font-black leading-tight text-on-surface">
          Tell us what <span className="text-primary-container">happened.</span>
        </h1>
        <p className="text-xl text-on-surface-variant max-w-xl">
          Our experts are standing by. Select your vehicle and issue so the right mechanic is dispatched instantly.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-12">

        {/* ── Step 1: Vehicle Type ────────────────────────────────────────── */}
        <section className="space-y-6 animate-in fade-in slide-in-from-bottom duration-500">
          <label className="text-lg font-display font-bold uppercase tracking-widest text-on-surface-variant/70">
            Vehicle Type
          </label>
          <div className="grid grid-cols-2 gap-6">
            {[
              { type: 'bike', Icon: Bike, label: 'Two Wheeler' },
              { type: 'car',  Icon: Car,  label: 'Four Wheeler' },
            ].map(({ type, Icon, label }) => (
              <button
                key={type}
                type="button"
                id={`vehicle-${type}`}
                onClick={() => setFormData({ ...formData, vehicleType: type, issueType: [] })}
                className={`flex flex-col items-center gap-4 p-8 rounded-[2rem] border-4 transition-all duration-300
                  ${formData.vehicleType === type
                    ? 'bg-primary border-primary shadow-2xl scale-105 text-white'
                    : 'bg-surface-container border-transparent text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                <Icon size={48} strokeWidth={1.5} />
                <span className="text-xl font-display font-black tracking-tight">{label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ── Step 2: Issue Categories ────────────────────────────────────── */}
        <section className="space-y-6 animate-in fade-in duration-700 delay-100">
          <label className="text-lg font-display font-bold uppercase tracking-widest text-on-surface-variant/70">
            What's the Issue?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {issues.map(({ id, icon: IssueIcon, label, color }) => {
              const selected = formData.issueType.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  id={`issue-${id}`}
                  onClick={() => {
                    const current = formData.issueType;
                    const next = current.includes(id) 
                      ? current.filter(t => t !== id) 
                      : [...current, id];
                    setFormData({ ...formData, issueType: next });
                  }}
                  style={selected ? { '--tw-ring-color': color, borderColor: color, backgroundColor: color + '20' } : {}}
                  className={`relative flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all duration-300 text-center group
                    ${selected
                      ? 'shadow-xl scale-105 border-[2px]'
                      : 'bg-surface-container border-transparent text-on-surface-variant hover:bg-surface-container-high hover:scale-102'}`}
                >
                  {selected && (
                    <span className="absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: color }}>
                      <CheckCircle size={10} className="text-white" />
                    </span>
                  )}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all"
                    style={{ backgroundColor: selected ? color + '25' : undefined }}>
                    <IssueIcon size={24} strokeWidth={1.5}
                      style={{ color: selected ? color : undefined }}
                      className={!selected ? 'text-on-surface-variant/60' : ''} />
                  </div>
                  <span className={`text-xs font-black tracking-tight leading-tight ${selected ? 'text-on-surface' : ''}`}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
          {formData.issueType.length === 0 && (
            <p className="text-xs font-bold text-red-400/70 uppercase tracking-widest">
              * Please select at least one issue type to continue
            </p>
          )}
        </section>

        {/* ── Step 3: Description & Photos ────────────────────────────────── */}
        <section className="space-y-6 animate-in fade-in duration-700 delay-200">
          <label className="text-lg font-display font-bold uppercase tracking-widest text-on-surface-variant/70">
            Describe the Problem
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder={
              formData.issueType.length > 0
                ? `Tell us more about the issues (${selectedIssues.map(i => i.label).join(', ')})...`
                : 'Select one or more issue types, then describe what happened...'
            }
            className="w-full h-36 px-8 py-6 bg-surface-container rounded-[2rem] border-none outline-none focus:ring-4 focus:ring-primary/10 transition-all text-xl font-medium resize-none placeholder:text-on-surface-variant/40"
          />
          
          <div className="space-y-4">
            <div className="flex gap-4 items-center">
              <input 
                type="file" 
                id="photo-upload" 
                multiple 
                accept="image/*" 
                className="hidden" 
                onChange={(e) => {
                  const files = Array.from(e.target.files);
                  if (formData.images.length + files.length > 3) {
                    alert('Maximum 3 photos allowed');
                    return;
                  }
                  const newImages = files.map(file => ({
                    file,
                    preview: URL.createObjectURL(file)
                  }));
                  setFormData({ ...formData, images: [...formData.images, ...newImages] });
                }}
              />
              <button
                type="button"
                onClick={() => document.getElementById('photo-upload').click()}
                className="flex items-center gap-2 px-6 py-4 bg-surface-container-high rounded-xl font-bold text-on-surface-variant hover:bg-primary hover:text-white transition-all group"
              >
                <Upload size={20} className="group-hover:-translate-y-0.5 transition-transform" />
                Add Photo
              </button>
              <span className="text-sm font-medium text-on-surface-variant/50 uppercase tracking-widest">
                {formData.images.length}/3 photos added
              </span>
            </div>

            {/* Photo Preview Gallery */}
            {formData.images.length > 0 && (
              <div className="flex gap-4 animate-in zoom-in duration-300">
                {formData.images.map((img, index) => (
                  <div key={index} className="relative w-24 h-24 rounded-2xl overflow-hidden group border-2 border-primary-container/20 shadow-lg">
                    <img src={img.preview} alt="preview" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    <button 
                      type="button"
                      onClick={() => {
                        const next = formData.images.filter((_, i) => i !== index);
                        setFormData({ ...formData, images: next });
                      }}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <XCircle size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── Step 4: Urgency + Location + Time ──────────────────────────── */}
        <section className="space-y-12 animate-in fade-in duration-1000 delay-300 pb-12 border-t border-surface-container-high pt-12">

          {/* Urgency */}
          <div className="space-y-6">
            <label className="text-lg font-display font-bold uppercase tracking-widest text-on-surface-variant/70">
              Urgency Level
            </label>
            <div className="flex flex-wrap gap-4">
              {['low', 'medium', 'high'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  id={`urgency-${lvl}`}
                  onClick={() => setFormData({ ...formData, urgency: lvl })}
                  className={`px-8 py-4 rounded-xl font-bold uppercase tracking-[0.2em] text-sm transition-all border-2
                    ${formData.urgency === lvl
                      ? 'bg-secondary text-white border-secondary shadow-xl shadow-secondary/20 scale-105'
                      : 'bg-surface-container border-transparent text-on-surface-variant hover:bg-surface-container-high'}`}
                >
                  {lvl === 'high' && <AlertTriangle size={18} className="inline mr-2 -mt-1" />}
                  {lvl} Priority
                </button>
              ))}
            </div>
          </div>

          {/* Location + Time */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Location */}
            <div className="space-y-6">
              <label className="text-lg font-display font-bold uppercase tracking-widest text-on-surface-variant/70 italic flex items-center gap-2">
                <MapPin size={18} className="text-primary" /> Location
              </label>
              <div className="p-6 bg-surface-container rounded-[2rem] space-y-4 h-full flex flex-col justify-between min-h-[128px]">
                <div className="space-y-2">
                  <h4 className="text-xl font-display font-bold flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-500" /> Current Geo-Tag Attached
                  </h4>
                  <p className="text-on-surface-variant font-medium text-sm">
                    Your exact location has been pinpointed via GPS.
                  </p>
                </div>
                <button type="button" className="text-primary font-bold hover:underline py-2 text-sm text-left">
                  Change Manually
                </button>
              </div>
            </div>

            {/* Preferred Arrival */}
            <div className="space-y-6">
              <label className="text-lg font-display font-bold uppercase tracking-widest text-on-surface-variant/70 flex items-center gap-2">
                <Clock size={18} className="text-secondary" /> Preferred Arrival
              </label>
              <div className="grid gap-2">
                {['As Soon As Possible', 'Within 1 Hour', 'Scheduled Later'].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setFormData({ ...formData, timeWindow: time })}
                    className={`w-full text-left p-5 rounded-2xl font-bold transition-all border-2 flex items-center justify-between
                      ${formData.timeWindow === time
                        ? 'bg-primary-container text-white border-primary-container shadow-lg'
                        : 'bg-surface-container border-transparent text-on-surface-variant hover:bg-white border-surface-container-high shadow-sm'}`}
                  >
                    {time}
                    {formData.timeWindow === time && <ChevronRight size={18} />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Submit ── */}
          <div className="pt-8">
            <button
              id="submit-request"
              type="submit"
              disabled={formData.issueType.length === 0 || loading}
              className={`btn-primary w-full h-20 text-2xl group flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 transition-all`}
            >
              {loading ? (
                <>
                  <Loader size={28} className="animate-spin" />
                  Notifying Nearby Mechanics…
                </>
              ) : (
                <>
                  <BellRing size={28} className="group-hover:rotate-12 transition-transform" />
                  Alert Nearby Mechanics Now
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={async () => {
                if(formData.issueType.length === 0) return;
                
                try {
                  const request = {
                    ...formData,
                    issueType: selectedIssues.map(i => i.label).join(', ') || 'General Issue',
                    customerName: user?.name || 'Anonymous User',
                    status: 'requested',
                  };
                  
                  // 1. Create the job request
                  const savedJob = await broadcastRequest(request);
                  
                  // 2. Automatically assign a mechanic to simulate an instant booking
                  if (savedJob && savedJob.id) {
                      await api.put(`/jobs/${savedJob.id}/accept?mechanicId=2`);
                      // Go straight to live tracking
                      navigate(`/tracking/${savedJob.id}`);
                  }
                } catch (error) {
                  console.error('Booking failed:', error);
                  alert('Booking failed! Please ensure your Spring Boot backend is running on port 8081.');
                }
              }}
              disabled={formData.issueType.length === 0 || loading}
              className="mt-4 w-full h-16 text-xl group flex items-center justify-center gap-4 transition-all border-2 border-primary text-primary hover:bg-primary/10 rounded-[1.5rem] font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Booking the Mechanics
            </button>

            <p className="text-center text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest mt-6">
              Your location will be shared with matched mechanics only
            </p>
          </div>
        </section>
      </form>
    </div>
  );
};

export default RequestService;
