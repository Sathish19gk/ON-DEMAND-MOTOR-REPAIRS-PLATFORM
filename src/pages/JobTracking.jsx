import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CheckCircle, Circle, MessageSquare, Wrench, ShieldAlert, Phone, MapPin, Navigation, Clock, User, ArrowRight } from 'lucide-react';
import api from '../api/apiClient';

const JobTracking = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { currentRequest } = useApp();
    const [job, setJob] = useState(null);
    const [progress, setProgress] = useState(25);
    const [mechanicPos, setMechanicPos] = useState({ top: '40%', left: '80%' });

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await api.get(`/jobs/${id}`);
                const found = response.data;
                if (found) {
                    setJob(found);
                    if (found.status === 'ASSIGNED') setProgress(50);
                    if (found.status === 'IN_PROGRESS') setProgress(75);
                    if (found.status === 'COMPLETED') setProgress(100);
                }
            } catch (err) {
                console.error('Error fetching job tracking data:', err);
            }
        };

        fetchJob();
        const interval = setInterval(fetchJob, 3000);
        
        // Backend Map System API: Ask backend to simulate mechanic movement and retrieve real coordinates
        const moveInterval = setInterval(async () => {
            try {
                // Call our new Map System API
                const response = await api.post(`/jobs/${id}/simulate-movement`);
                const updatedJob = response.data;
                
                if (updatedJob.mechanicLatitude && updatedJob.mechanicLongitude) {
                    setMechanicPos({ 
                        top: `${updatedJob.mechanicLatitude}%`, 
                        left: `${updatedJob.mechanicLongitude}%` 
                    });
                }
            } catch (err) {
                console.error('Error simulating map movement:', err);
            }
        }, 1000);

        return () => {
            clearInterval(interval);
            clearInterval(moveInterval);
        };
    }, [id]);

    const statusSteps = [
        { id: 'requested', title: 'Request Sent', desc: 'Finding local experts', completed: progress >= 25 },
        { id: 'assigned', title: 'Expert Assigned', desc: job?.mechanicId ? `Expert ${job.mechanicId} is on it` : 'Finding best match...', completed: progress >= 50 },
        { id: 'in_transit', title: 'In Transit', desc: 'Expert is moving to your location', completed: progress >= 75 },
        { id: 'arrived', title: 'Expert Arrived', desc: 'Repair in progress', completed: progress >= 100 },
    ];

    return (
        <div className="max-w-7xl mx-auto py-16 px-6 grid lg:grid-cols-2 gap-16 animate-in fade-in duration-1000 items-start">
            {/* Map & Live Status (Left Side) */}
            <div className="space-y-12 animate-in slide-in-from-left duration-700">
                <header className="space-y-4">
                    <div className="flex gap-2 items-center text-primary-container font-black uppercase tracking-[0.3em] text-xs">
                        <span className="w-8 h-1 bg-primary-container rounded-full opacity-30"></span>
                        Live Incident Dashboard
                    </div>
                    <h1 className="text-5xl font-display font-black leading-tight text-on-surface">Precision <span className="text-primary-container underline-offset-8">Response.</span></h1>
                    <p className="text-on-surface-variant font-medium text-xl max-w-lg">Track your expert's arrival and manage your request with real-time updates.</p>
                </header>

                {/* Map Mockup */}
                <div className="relative aspect-video rounded-[3rem] bg-surface-container-high shadow-2xl overflow-hidden group">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236447.8852317319!2d80.04385969043575!3d13.047473316234447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e1!3m2!1sen!2sin!4v1778087842502!5m2!1sen!2sin" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen="" 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    
                    {/* Map overlays (e.g. ETA badge) */}
                    <div
                        className="absolute transition-all duration-1000 text-secondary flex flex-col items-center gap-2 group-hover:scale-110 z-10 pointer-events-none"
                        style={{ top: mechanicPos.top, left: mechanicPos.left, transform: 'translate(-50%, -50%)' }}
                    >
                        <div className="relative bg-white shadow-xl rounded-2xl p-3 flex items-center gap-3 border border-surface-container-highest animate-in fade-in">
                            <Compass size={20} className="text-secondary animate-pulse" />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-tighter opacity-40">Suresh is nearby</span>
                                <span className="text-sm font-black text-on-surface">ETA 05m</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expert Profile Strip */}
                <div className="standard-card !p-6 flex items-center justify-between border border-surface-container-high hover:border-primary-container transition-all shadow-md">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-surface-container-highest rounded-2xl flex items-center justify-center text-primary-container font-black text-2xl shadow-inner border border-white">
                            S
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-2xl font-display font-black leading-none">{currentRequest?.assignedMechanic?.name || 'Suresh Kumar'}</h3>
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant/50">
                                <ShieldCheck size={14} className="text-green-500" /> Guardian Certified Expert
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => navigate(`/chat/${id}`)}
                            className="w-14 h-14 rounded-2xl bg-surface-container-lowest border-2 border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-white hover:border-primary-container transition-all shadow-sm"
                        >
                            <MessageSquare size={24} />
                        </button>
                        <button className="w-14 h-14 rounded-2xl bg-surface-container-lowest border-2 border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-green-500 hover:text-white hover:border-green-500 transition-all shadow-sm">
                            <Phone size={24} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Status Steps (Right Side) */}
            <div className="space-y-12 pt-8 lg:pt-24 animate-in slide-in-from-right duration-700">
                <div className="space-y-12 relative">
                    {/* Vertical Progress Line */}
                    <div className="absolute left-[23px] top-6 bottom-6 w-1 bg-surface-container-highest rounded-full overflow-hidden">
                        <div
                            className="bg-primary-container w-full transition-all duration-1000"
                            style={{ height: `${progress > 75 ? 100 : (progress / 100) * 100}%` }}
                        ></div>
                    </div>

                    {statusSteps.map((step, index) => (
                        <div key={step.id} className={`flex gap-8 relative z-10 transition-all duration-500 ${step.completed ? 'opacity-100' : 'opacity-40'}`}>
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-4 border-surface shadow-xl transition-all duration-500 ${step.completed ? 'bg-primary-container text-white scale-110' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                                {step.completed ? <CheckCircle size={24} /> : (index === 0 ? <Wrench size={24} /> : <Circle size={24} />)}
                            </div>
                            <div className="space-y-1">
                                <h4 className={`text-2xl font-display font-black leading-none ${step.completed ? 'text-on-surface' : 'text-on-surface-variant'}`}>{step.title}</h4>
                                <p className="text-on-surface-variant font-medium tracking-tight opacity-70 italic">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {progress === 100 ? (
                    <div className="p-10 bg-green-500 rounded-[2rem] text-white space-y-8 animate-in zoom-in duration-700 shadow-2xl">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                                <CheckCircle size={40} />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-3xl font-display font-black">Job Completed!</h3>
                                <p className="opacity-80 font-medium">Your vehicle is ready to go.</p>
                            </div>
                        </div>
                        <div className="p-6 bg-white/10 rounded-2xl border border-white/20">
                            <p className="text-sm leading-relaxed italic">
                                "The repair has been successfully finished. You can now safely continue your journey. Thank you for choosing Guardian."
                            </p>
                        </div>
                        <button 
                            onClick={() => navigate('/')}
                            className="w-full h-16 bg-white text-green-600 font-black rounded-2xl hover:bg-green-50 transition-all flex items-center justify-center gap-2"
                        >
                            Return to Home
                            <ArrowRight size={20} />
                        </button>
                    </div>
                ) : (
                    <div className="p-10 bg-surface-container rounded-[2rem] space-y-6 relative overflow-hidden group border border-surface-container-high">
                        <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 blur-3xl group-hover:scale-150 transition-all"></div>
                        <div className="flex gap-4 items-start relative z-10">
                            <div className="p-3 bg-white rounded-xl text-amber-600 shadow-sm border border-surface-container-high">
                                <ShieldAlert size={28} />
                            </div>
                            <div className="space-y-2">
                                <h5 className="text-xl font-display font-black">Safety First</h5>
                                <p className="text-on-surface-variant font-medium leading-relaxed">Stay with your vehicle in a safe, well-lit location. Ensure your hazard lights are on while waiting for the expert to arrive.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const Compass = ({ className, size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>
);

const ShieldCheck = ({ className, size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 11 11 13 15 9" /></svg>
);

export default JobTracking;
