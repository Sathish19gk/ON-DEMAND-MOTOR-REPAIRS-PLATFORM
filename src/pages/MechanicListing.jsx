import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Star, ShieldCheck, ArrowRight, Wrench, ShieldAlert } from 'lucide-react';

const MechanicListing = () => {
    const navigate = useNavigate();
    const { mechanics, setCurrentRequest, currentRequest } = useApp();
    const [searching, setSearching] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setSearching(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleSelect = (mechanic) => {
        setCurrentRequest({ ...currentRequest, assignedMechanic: mechanic, status: 'assigned' });
        navigate(`/booking-success/${currentRequest?.id || Date.now()}`);
    };

    if (searching) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 space-y-12 animate-in fade-in duration-1000">
                <div className="relative w-48 h-48">
                    <div className="absolute inset-0 rounded-full border-4 border-primary/10 border-t-primary animate-spin"></div>
                    <div className="absolute inset-4 rounded-full border-4 border-secondary/10 border-b-secondary animate-ping"></div>
                    <div className="absolute inset-12 flex items-center justify-center text-primary-container">
                        <MapPin size={32} />
                    </div>
                </div>
                <div className="text-center space-y-4 max-w-sm">
                    <h2 className="text-4xl font-display font-black leading-tight text-on-surface">Locating Hand-Picked <span className="text-primary-container italic underline-offset-8">Experts...</span></h2>
                    <p className="text-on-surface-variant font-medium">Scanning a 5km radius for mechanics matching your {currentRequest?.vehicleType || 'vehicle'} repair profile.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-16 px-6 space-y-12">
            <header className="flex flex-col md:flex-row justify-between items-end gap-8 animate-in slide-in-from-top duration-700">
                <div className="space-y-4">
                    <div className="flex gap-2 items-center text-primary-container font-black uppercase tracking-[0.3em] text-xs">
                        <span className="w-8 h-1 bg-primary-container rounded-full opacity-30"></span>
                        Available Experts
                    </div>
                    <h1 className="text-5xl font-display font-black leading-tight text-on-surface">Guardiands <span className="text-primary-container">on Standby.</span></h1>
                    <p className="text-xl text-on-surface-variant max-w-xl font-medium">Select a certified mechanic nearby. All ratings are verified by vehicle owners like you.</p>
                </div>
                <div className="flex bg-surface-container rounded-2xl p-2 px-6 items-center gap-4 w-full md:w-auto transition-shadow hover:shadow-xl shadow-sm border border-surface-container-high focus-within:ring-4 focus-within:ring-primary/10 transition-all">
                    <Search className="text-primary-container/40" />
                    <input type="text" placeholder="Search by name or specialty..." className="bg-transparent border-none outline-none py-3 font-medium text-on-surface w-full md:w-64" />
                </div>
            </header>

            <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20 animate-in fade-in slide-in-from-bottom duration-1000">
                {mechanics.map((m) => (
                    <div key={m.id} className="standard-card group hover:-translate-y-3 hover:shadow-2xl overflow-hidden relative flex flex-col justify-between">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-45 group-hover:scale-200">
                            <Wrench size={64} />
                        </div>
                        
                        <div className="space-y-6 relative z-10">
                            <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-primary font-bold tracking-widest text-[10px] uppercase">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                        {m.status}
                                    </div>
                                    <h3 className="text-2xl font-display font-black leading-none">{m.name}</h3>
                                    <p className="text-on-surface-variant/70 font-bold uppercase tracking-widest text-xs italic">{m.specialty}</p>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <div className="flex items-center gap-1.5 font-black text-xl text-amber-600">
                                        <Star size={20} fill="#D97706" className="text-amber-600" />
                                        {m.rating}
                                    </div>
                                    <div className="text-xs font-bold text-on-surface-variant/40 tracking-tighter">5.0 Target Rating</div>
                                </div>
                            </div>

                            <div className="flex gap-4 items-center">
                                <div className="flex-1 p-3 bg-surface-container-low rounded-xl text-center group-hover:bg-white transition-colors border border-transparent group-hover:border-surface-container-high">
                                    <div className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest mb-1">Distance</div>
                                    <div className="text-lg font-display font-black text-primary">{m.distance}</div>
                                </div>
                                <div className="flex-1 p-3 bg-surface-container-low rounded-xl text-center group-hover:bg-white transition-colors border border-transparent group-hover:border-surface-container-high">
                                    <div className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest mb-1">Response</div>
                                    <div className="text-lg font-display font-black text-secondary">~5m</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-sm font-bold text-primary-container bg-primary-container/5 py-4 px-6 rounded-2xl border border-primary-container/10">
                                <ShieldCheck size={18} className="text-primary" />
                                <span className="uppercase tracking-widest text-[10px]">Guardian Certified Expert</span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <button 
                                onClick={() => handleSelect(m)}
                                className="w-full bg-surface-container-highest group-hover:bg-primary group-hover:text-white group-hover:shadow-xl shadow-sm text-on-surface font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all uppercase tracking-widest text-sm"
                            >
                                Dispatch This Expert
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                ))}
            </section>

            <div className="text-center pb-20 opacity-40 hover:opacity-100 transition-opacity">
                <p className="font-bold flex items-center justify-center gap-2 text-on-surface-variant italic">
                    <ShieldAlert size={18} />
                    All mechanics are tracked in real-time for your safety.
                </p>
            </div>
        </div>
    );
};

export default MechanicListing;
