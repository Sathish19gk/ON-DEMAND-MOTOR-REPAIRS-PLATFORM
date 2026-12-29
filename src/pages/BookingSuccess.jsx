import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle, MapPin, Navigation, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

import { useApp } from '../context/AppContext';

const BookingSuccess = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { currentRequest } = useApp();

    useEffect(() => {
        // Automatically navigate to tracking after a few seconds
        const timer = setTimeout(() => {
            navigate(`/connect/${id}`);
        }, 5000);
        return () => clearTimeout(timer);
    }, [id, navigate]);

    const mechanic = currentRequest?.assignedMechanic || {
        name: 'Suresh K.',
        distance: '2.4 Km',
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-surface overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 blur-[120px] rounded-full"></div>
            </div>

            <div className="relative mb-16 animate-in zoom-in duration-700">
                <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full animate-pulse"></div>
                <div className="relative w-40 h-40 bg-linear-to-br from-primary to-primary-container rounded-[2.5rem] flex items-center justify-center shadow-2xl border-4 border-white rotate-3 hover:rotate-0 transition-transform duration-500">
                    <CheckCircle size={80} className="text-white" />
                </div>
            </div>

            <div className="text-center space-y-8 max-w-3xl animate-in slide-in-from-bottom duration-1000">
                <div className="flex justify-center gap-3 items-center text-primary font-black uppercase tracking-[0.5em] text-xs">
                    <span className="w-16 h-1 bg-primary rounded-full opacity-20"></span>
                    Mission Confirmed
                    <span className="w-16 h-1 bg-primary rounded-full opacity-20"></span>
                </div>
                
                <h1 className="text-7xl font-display font-black leading-tight text-on-surface tracking-tighter">
                    Expert is <span className="text-primary-container italic">Inbound.</span>
                </h1>
                
                <p className="text-2xl text-on-surface-variant font-medium max-w-xl mx-auto leading-relaxed">
                    We've matched you with our top-rated expert. 
                    <span className="block mt-2 text-primary font-bold italic">"He is preparing tools and heading your way."</span>
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-12">
                    <div className="p-8 bg-white rounded-[2rem] space-y-3 border border-surface-container-high shadow-xl shadow-primary/5 group hover:scale-105 transition-all">
                        <Clock className="text-primary mx-auto mb-2" size={32} />
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Arrival Time</p>
                        <p className="text-2xl font-display font-black">~12 Mins</p>
                    </div>
                    <div className="p-8 bg-white rounded-[2rem] space-y-3 border border-surface-container-high shadow-xl shadow-primary/5 group hover:scale-105 transition-all">
                        <Navigation className="text-secondary mx-auto mb-2" size={32} />
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Distance</p>
                        <p className="text-2xl font-display font-black">{mechanic.distance || '2.4 Km'}</p>
                    </div>
                    <div className="p-8 bg-white rounded-[2rem] space-y-3 border border-surface-container-high shadow-xl shadow-primary/5 group hover:scale-105 transition-all hidden md:block">
                        <ShieldCheck className="text-green-500 mx-auto mb-2" size={32} />
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Expert ID</p>
                        <p className="text-2xl font-display font-black truncate">{mechanic.name?.split(' ')[0]}</p>
                    </div>
                </div>

                <div className="pt-16 space-y-6">
                    <button 
                        onClick={() => navigate(`/connect/${id}`)}
                        className="btn-primary px-16 h-20 text-2xl group flex items-center gap-6 mx-auto shadow-2xl shadow-primary/30"
                    >
                        Connect to Your Mechanic
                        <ArrowRight className="group-hover:translate-x-3 transition-transform" />
                    </button>
                    <div className="flex items-center justify-center gap-3 text-on-surface-variant/40">
                        <div className="w-8 h-1 bg-current rounded-full opacity-20"></div>
                        <p className="text-[10px] font-black uppercase tracking-[0.3em]">
                            Automating live map in 5s
                        </p>
                        <div className="w-8 h-1 bg-current rounded-full opacity-20"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingSuccess;
