import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Clock, MapPin } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="flex flex-col gap-24 py-16 lg:py-24 max-w-7xl mx-auto px-6">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <h1 className="text-6xl lg:text-8xl font-display font-extrabold tracking-tight text-on-surface leading-[0.9]">
            The Guardian's <span className="text-primary-container block">Precision.</span>
          </h1>
          <p className="text-xl lg:text-2xl text-on-surface-variant max-w-lg leading-relaxed">
            Connecting stranded vehicle owners with verified mechanics in seconds. Rapid, reliable, trusted roadside care.
          </p>
          <div className="flex gap-4">
            <Link to="/auth?signup=true" className="btn-primary shadow-xl shadow-primary-container/20">
              Get Started Now
            </Link>
            <button className="px-8 py-4 font-semibold text-primary hover:bg-primary-container/10 rounded-xl transition-all">
              Watch Demo
            </button>
          </div>
          <div className="flex gap-8 pt-8 border-t border-surface-container-high">
            <div className="text-center">
              <div className="text-3xl font-display font-bold">12k+</div>
              <div className="text-sm text-on-surface-variant font-medium">Verified Mechanics</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display font-bold">15m</div>
              <div className="text-sm text-on-surface-variant font-medium">Avg. Response Time</div>
            </div>
          </div>
        </div>
        <div className="relative aspect-square lg:aspect-video rounded-3xl bg-surface-container-high overflow-hidden shadow-2xl transition-transform hover:scale-[1.02] duration-500">
          <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent"></div>
          {/* This would be a premium photo of a car/bike assistance */}
          <div className="h-full flex items-center justify-center text-on-surface-variant font-display opacity-10 text-4xl font-black">
            RELIABLE ROADSIDE ASSISTANCE
          </div>
        </div>
      </section>

      {/* Trust Blocks */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="standard-card space-y-6 hover:-translate-y-2 group">
          <div className="w-16 h-16 bg-primary-container/10 flex items-center justify-center rounded-2xl text-primary-container group-hover:bg-primary-container group-hover:text-white transition-all duration-300">
            <Shield size={32} />
          </div>
          <h3 className="text-2xl font-display font-bold">Safe & Secure</h3>
          <p className="text-on-surface-variant">Every mechanic undergoes a rigorous background check and quality verification process.</p>
        </div>
        <div className="standard-card space-y-6 hover:-translate-y-2 group">
          <div className="w-16 h-16 bg-primary-container/10 flex items-center justify-center rounded-2xl text-primary-container group-hover:bg-primary-container group-hover:text-white transition-all duration-300">
            <Clock size={32} />
          </div>
          <h3 className="text-2xl font-display font-bold">24/7 Availability</h3>
          <p className="text-on-surface-variant">Day or night, rain or shine, Guardian is always on standby to get you moving again.</p>
        </div>
        <div className="standard-card space-y-6 hover:-translate-y-2 group">
          <div className="w-16 h-16 bg-primary-container/10 flex items-center justify-center rounded-2xl text-primary-container group-hover:bg-primary-container group-hover:text-white transition-all duration-300">
            <MapPin size={32} />
          </div>
          <h3 className="text-2xl font-display font-bold">GPS Precision</h3>
          <h4 className="text-lg font-medium opacity-60">High Precision Tracking</h4>
          <p className="text-on-surface-variant">Pinpoint your exact location and track your mechanic's arrival in real-time.</p>
        </div>
      </section>

      {/* Call to Action Bar */}
      <section className="bg-primary shadow-2xl rounded-[3rem] p-12 lg:p-24 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl -mr-32 -mt-32 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 blur-3xl -ml-32 -mb-32 rounded-full"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
          <h2 className="text-5xl lg:text-6xl font-display font-black leading-tight">Ready to hit the road with peace of mind?</h2>
          <p className="text-xl text-white/70">Join thousands of drivers who trust Guardian for world-class roadside care.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth?role=customer" className="bg-white text-primary px-10 py-5 rounded-2xl font-bold hover:bg-surface-container transition-all">Join as Customer</Link>
            <Link to="/auth?role=mechanic" className="border border-white/30 text-white px-10 py-5 rounded-2xl font-bold hover:bg-white/10 transition-all">Join as Mechanic</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
