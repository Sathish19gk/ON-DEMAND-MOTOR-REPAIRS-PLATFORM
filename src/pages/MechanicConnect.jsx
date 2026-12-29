import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import api from '../api/apiClient';
import {
  Navigation, Phone, MessageSquare, Star, ShieldCheck,
  Zap, Clock, MapPin, ChevronRight, Wifi, CheckCircle,
  ArrowRight, Loader, User, Wrench, Radio
} from 'lucide-react';

// ── Animated SVG map with moving mechanic dot ─────────────────────────────
const LiveMapCanvas = () => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const dotRef = useRef({ x: 0.82, y: 0.35 }); // start near top-right

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    // Target position: toward customer at center-left
    const target = { x: 0.32, y: 0.55 };
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#0f172a');
      bg.addColorStop(1, '#1e293b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Grid lines
      ctx.strokeStyle = 'rgba(99,102,241,0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Road paths
      const roads = [
        [[0.0, 0.55], [0.32, 0.55], [0.65, 0.45], [1.0, 0.5]],
        [[0.32, 0.0], [0.32, 0.55], [0.32, 1.0]],
        [[0.65, 0.0], [0.65, 0.45], [0.65, 1.0]],
        [[0.0, 0.25], [0.5, 0.3], [1.0, 0.25]],
      ];
      roads.forEach(pts => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0] * W, pts[0][1] * H);
        pts.slice(1).forEach(p => ctx.lineTo(p[0] * W, p[1] * H));
        ctx.strokeStyle = 'rgba(148,163,184,0.15)';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.04)';
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 10]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Route highlight (mechanic path)
      ctx.beginPath();
      ctx.moveTo(dotRef.current.x * W, dotRef.current.y * H);
      ctx.lineTo(target.x * W, target.y * H);
      ctx.strokeStyle = 'rgba(99,102,241,0.4)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Pulse at customer location
      const cx = target.x * W, cy = target.y * H;
      for (let r = 0; r < 3; r++) {
        const radius = 18 + r * 14 + (frame % 60) * 0.3;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(99,102,241,${0.25 - r * 0.07})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      // Customer pin
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#6366f1';
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Mechanic dot (animated toward customer)
      const speed = 0.0006;
      const dx = target.x - dotRef.current.x;
      const dy = target.y - dotRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 0.015) {
        dotRef.current.x += (dx / dist) * speed;
        dotRef.current.y += (dy / dist) * speed;
      }

      const mx = dotRef.current.x * W;
      const my = dotRef.current.y * H;

      // Mechanic pulse ring
      const pulseR = 20 + Math.sin(frame * 0.08) * 4;
      ctx.beginPath();
      ctx.arc(mx, my, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(16,185,129,0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Mechanic vehicle icon bg
      ctx.beginPath();
      ctx.arc(mx, my, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#10b981';
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Direction arrow
      const angle = Math.atan2(dy, dx);
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(angle);
      ctx.fillStyle = 'white';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('▶', 0, 0);
      ctx.restore();

      // Label
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Mechanic', mx, my - 22);

      frame++;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: 'block' }}
    />
  );
};

// ── ETA countdown strip ───────────────────────────────────────────────────
const ETAStrip = ({ initialMinutes = 12 }) => {
  const [minutes, setMinutes] = useState(initialMinutes);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(s => {
        if (s === 0) {
          setMinutes(m => Math.max(0, m - 1));
          return 59;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-3">
      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      <span className="text-green-400 font-black text-sm uppercase tracking-widest">ETA</span>
      <span className="text-white font-black text-2xl tabular-nums">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
};

// ── Step indicator ────────────────────────────────────────────────────────
const StepBar = ({ current }) => {
  const steps = ['Book', 'Confirm', 'Connect', 'Track'];
  return (
    <div className="flex items-center gap-0">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all
              ${i < current ? 'bg-green-500 border-green-500 text-white' :
                i === current ? 'bg-indigo-500 border-indigo-500 text-white scale-110' :
                'bg-white/10 border-white/20 text-white/40'}`}>
              {i < current ? <CheckCircle size={14} /> : i + 1}
            </div>
            <span className={`text-[9px] font-black uppercase tracking-wider mt-1 ${i === current ? 'text-indigo-400' : 'text-white/30'}`}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div className={`h-0.5 w-10 mb-4 transition-all ${i < current ? 'bg-green-500' : 'bg-white/10'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════
const MechanicConnect = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { currentRequest } = useApp();
  const [job, setJob] = useState(null);
  const [connecting, setConnecting] = useState(true);
  const [connected, setConnected] = useState(false);
  const [distance, setDistance] = useState(2.4);

  // Fetch job details
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        console.warn('Job fetch failed, using fallback data', err);
      }
    };
    fetchJob();
    const interval = setInterval(fetchJob, 4000);
    return () => clearInterval(interval);
  }, [id]);

  // Connection animation sequence
  useEffect(() => {
    const t1 = setTimeout(() => setConnecting(false), 2000);
    const t2 = setTimeout(() => setConnected(true), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Slowly shrink distance for demo
  useEffect(() => {
    const id2 = setInterval(() => {
      setDistance(d => Math.max(0.1, parseFloat((d - 0.02).toFixed(2))));
    }, 3000);
    return () => clearInterval(id2);
  }, []);

  const mechanic = job?.mechanic || currentRequest?.assignedMechanic || {
    name: 'Suresh Kumar',
    rating: 4.9,
    reviews: 312,
    specialty: 'Engine & Electrical',
    certified: true,
    phone: '+91 98765 43210',
    avatar: 'SK',
    experience: '8 yrs',
  };

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)'
    }}>

      {/* ── Top bar ── */}
      <div className="max-w-5xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between">
        <StepBar current={2} />
        <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}>
          <Radio size={14} className="text-green-400 animate-pulse" />
          <span className="text-green-400 text-xs font-black uppercase tracking-widest">Live Session Active</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-16 grid lg:grid-cols-5 gap-8 items-start">

        {/* ── Left: Map (3 cols) ── */}
        <div className="lg:col-span-3 space-y-4">

          {/* Map container */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{
            height: '380px',
            border: '1px solid rgba(99,102,241,0.25)',
            boxShadow: '0 0 40px rgba(99,102,241,0.2)'
          }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236447.8852317319!2d80.04385969043575!3d13.047473316234447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e1!3m2!1sen!2sin!4v1778087842502!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Map overlay — top HUD */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
              <div className="px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-2"
                style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }}>
                <Wifi size={12} className="text-green-400" />
                Live GPS Signal
              </div>
              <div className="px-4 py-2 rounded-2xl"
                style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <ETAStrip initialMinutes={12} />
              </div>
            </div>

            {/* Map overlay — bottom distance badge */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl"
                style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Navigation size={16} className="text-indigo-400" />
                <div>
                  <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">Distance</p>
                  <p className="text-white font-black text-lg tabular-nums">{distance.toFixed(1)} km away</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-2xl"
                style={{ background: 'rgba(16,185,129,0.2)', backdropFilter: 'blur(12px)', border: '1px solid rgba(16,185,129,0.3)' }}>
                <MapPin size={14} className="text-green-400" />
                <span className="text-green-400 text-xs font-black">En Route</span>
              </div>
            </div>
          </div>

          {/* Status steps */}
          <div className="rounded-3xl p-6 space-y-3"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {[
              { icon: CheckCircle, label: 'Request Sent & Confirmed', done: true, color: '#10b981' },
              { icon: CheckCircle, label: 'Mechanic Matched & Assigned', done: true, color: '#10b981' },
              { icon: Zap, label: 'Mechanic en route to your location', done: connected, color: '#6366f1', pulse: !connected },
              { icon: Wrench, label: 'Repair in Progress', done: false, color: '#94a3b8' },
            ].map(({ icon: Icon, label, done, color, pulse }, i) => (
              <div key={i} className={`flex items-center gap-4 transition-all duration-700 ${done ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${pulse ? 'animate-pulse' : ''}`}
                  style={{ background: done ? color + '25' : 'rgba(255,255,255,0.05)', border: `1px solid ${done ? color + '60' : 'rgba(255,255,255,0.1)'}` }}>
                  <Icon size={14} style={{ color: done ? color : '#94a3b8' }} />
                </div>
                <span className="text-sm font-bold" style={{ color: done ? 'white' : 'rgba(255,255,255,0.4)' }}>{label}</span>
                {i === 2 && !connected && <Loader size={14} className="text-indigo-400 animate-spin ml-auto" />}
                {i === 2 && connected && <CheckCircle size={14} className="text-green-400 ml-auto" />}
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Mechanic Card (2 cols) ── */}
        <div className="lg:col-span-2 space-y-4">

          {/* Connection animation */}
          <div className="text-center py-6">
            {connecting ? (
              <div className="space-y-3 animate-in fade-in">
                <div className="w-16 h-16 mx-auto rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin" />
                <p className="text-white/60 text-sm font-black uppercase tracking-widest">Connecting to mechanic…</p>
              </div>
            ) : (
              <div className="space-y-2 animate-in zoom-in duration-500">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 font-black text-sm uppercase tracking-widest">Connected!</span>
                </div>
                <h2 className="text-white font-black text-3xl">Your Expert is On The Way</h2>
              </div>
            )}
          </div>

          {/* Mechanic profile card */}
          <div className="rounded-3xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>

            {/* Avatar + name */}
            <div className="p-6 space-y-4"
              style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.1) 100%)' }}>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-black text-3xl"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 8px 32px rgba(99,102,241,0.4)' }}>
                    {mechanic.avatar || mechanic.name?.charAt(0) || 'S'}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-black" />
                </div>
                <div>
                  <h3 className="text-white font-black text-xl leading-tight">{mechanic.name || 'Suresh Kumar'}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12}
                        className={i < Math.floor(mechanic.rating || 4.9) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'} />
                    ))}
                    <span className="text-white/60 text-xs font-bold ml-1">{mechanic.rating || 4.9} ({mechanic.reviews || 312})</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <ShieldCheck size={12} className="text-green-400" />
                    <span className="text-green-400 text-[10px] font-black uppercase tracking-wider">Guardian Certified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 divide-x divide-y" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              {[
                { icon: Wrench, label: 'Specialty', value: mechanic.specialty || 'Engine & Electrical', color: '#6366f1' },
                { icon: Clock, label: 'Experience', value: mechanic.experience || '8 yrs', color: '#8b5cf6' },
                { icon: CheckCircle, label: 'Jobs Done', value: `${mechanic.reviews || 312}+`, color: '#10b981' },
                { icon: Star, label: 'Rating', value: `${mechanic.rating || 4.9}/5.0`, color: '#f59e0b' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="p-4 space-y-1" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                  <Icon size={14} style={{ color }} />
                  <p className="text-white/40 text-[9px] font-black uppercase tracking-wider">{label}</p>
                  <p className="text-white font-black text-sm">{value}</p>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => navigate(`/chat/${id}`)}
                  className="flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-sm transition-all hover:scale-105 active:scale-95"
                  style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.4)', color: '#a5b4fc' }}>
                  <MessageSquare size={16} />
                  Chat
                </button>
                <a
                  href={`tel:${mechanic.phone || '+919876543210'}`}
                  className="flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-sm transition-all hover:scale-105 active:scale-95"
                  style={{ background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.4)', color: '#6ee7b7' }}>
                  <Phone size={16} />
                  Call
                </a>
              </div>

              {/* Main CTA */}
              <button
                onClick={() => navigate(`/tracking/${id}`)}
                className="w-full py-4 rounded-2xl font-black text-white text-base flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 group"
                style={{
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                }}>
                <Navigation size={18} className="group-hover:animate-bounce" />
                Open Live Tracking Map
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Safety tip */}
          <div className="p-5 rounded-2xl space-y-2"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}>
            <div className="flex items-center gap-2">
              <Zap size={14} className="text-amber-400" />
              <span className="text-amber-400 text-xs font-black uppercase tracking-widest">Safety Tip</span>
            </div>
            <p className="text-white/60 text-sm font-medium leading-relaxed">
              Stay visible with hazard lights on. Your mechanic can see your exact pin. Keep your phone on.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicConnect;
