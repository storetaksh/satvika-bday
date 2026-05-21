import React, { useRef, useState, useEffect } from "react";
import { MapPin, Calendar, ChevronDown } from "lucide-react";
import RSVPForm from "./features/RSVPForm";

const FlowerAnimations = () => (
    <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes sway {
            0%, 100% { transform: rotate(-3deg) translateY(0); }
            50% { transform: rotate(3deg) translateY(-5px); }
        }
        @keyframes sway-reverse {
            0%, 100% { transform: rotate(3deg) translateY(-5px); }
            50% { transform: rotate(-3deg) translateY(0); }
        }
        @keyframes gentle-pulse {
            0%, 100% { transform: scale(1) translateY(0); opacity: 0.7; }
            50% { transform: scale(1.02) translateY(-10px); opacity: 1; }
        }
        .anim-sway { animation: sway 8s ease-in-out infinite; transform-origin: bottom center; }
        .anim-sway-reverse { animation: sway-reverse 9s ease-in-out infinite; transform-origin: top right; }
        .anim-gentle { animation: gentle-pulse 12s ease-in-out infinite; transform-origin: center; }
    `}} />
);

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const target = new Date(targetDate).getTime();
            const distance = target - now;

            if (distance < 0) {
                clearInterval(interval);
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [targetDate]);

    return (
        <div className="flex justify-center items-center gap-2 md:gap-4 my-6 w-full max-w-sm mx-auto">
            {Object.entries(timeLeft).map(([unit, value], index) => (
                <React.Fragment key={unit}>
                    <div className="flex flex-col items-center justify-center p-2 min-w-[50px] md:min-w-[65px] border border-[#c69a53]/40 rounded-lg shadow-sm relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[#c69a53]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="font-serif text-xl md:text-2xl mb-1 text-stone-800">{value.toString().padStart(2, '0')}</span>
                        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#c69a53]/40 to-transparent mb-1"></div>
                        <span className="font-sans text-[7px] md:text-[9px] uppercase tracking-widest text-stone-500">{unit}</span>
                    </div>
                    {index < 3 && <div className="font-serif text-xl md:text-2xl pb-3 text-stone-400">:</div>}
                </React.Fragment>
            ))}
        </div>
    );
};

const RoseOne = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 200" className={className} fill="none" stroke="currentColor" strokeWidth="0.8">
        {/* Main Stem/Branch */}
        <path d="M 50 190 Q 35 140 45 90 Q 50 70 45 50" />

        {/* Prominent side branch */}
        <path d="M 42 120 Q 15 110 5 80" />
        <path d="M 47 95 Q 75 80 85 50" />

        {/* Leaves on left branch */}
        <path d="M 30 115 Q 20 100 15 110 Q 25 125 30 115 Z" />
        <path d="M 18 97 Q 5 95 10 105 Q 20 105 18 97 Z" />
        <path d="M 8 83 Q -5 70 0 85 Q 10 90 8 83 Z" />

        {/* Leaves on right branch */}
        <path d="M 60 88 Q 75 90 70 100 Q 55 98 60 88 Z" />
        <path d="M 75 65 Q 90 60 85 75 Q 70 78 75 65 Z" />
        <path d="M 82 55 Q 95 45 95 60 Q 85 70 82 55 Z" />

        {/* Mid Leaves on main stem */}
        <path d="M 48 150 Q 65 140 60 155 Q 45 160 48 150 Z" />
        <path d="M 40 170 Q 25 180 30 165 Q 45 155 40 170 Z" />

        {/* Flower Base Structure */}
        <path d="M 35 45 C 35 60 55 60 55 45 C 45 55 45 55 35 45" />

        {/* Elegant Rose Head (Profile View) */}
        <path d="M 45 50 C 20 40 30 10 45 20 C 60 10 70 40 45 50 Z" />
        <path d="M 45 45 C 30 35 35 15 45 25 C 55 15 60 35 45 45 Z" />
        <path d="M 45 40 C 35 35 40 20 45 30 C 50 20 55 35 45 40 Z" />
    </svg>
);

const RoseTwo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 150 150" className={className} fill="none" stroke="currentColor" strokeWidth="0.8">
        <g transform="translate(75, 75)">
            {/* Outer Petals */}
            <path d="M -20 -60 C -50 -50 -60 -20 -40 0 C -60 20 -50 50 -20 60 C 0 70 20 70 40 40 C 60 20 50 -20 20 -40 C 0 -60 -10 -60 -20 -60 Z" />
            <path d="M -40 0 C -30 -30 10 -50 20 -40" />
            <path d="M 40 40 C 30 60 -10 60 -20 60" />
            <path d="M -20 60 C -50 40 -40 0 -40 0" />
            <path d="M 20 -40 C 60 -20 50 20 40 40" />

            {/* Mid Petals */}
            <path d="M -10 -35 C -30 -25 -35 -5 -25 15 C -30 35 -10 45 10 35 C 30 30 35 10 25 -10 C 20 -30 0 -40 -10 -35 Z" />
            <path d="M -25 15 C -20 -15 0 -25 10 -35" />
            <path d="M 10 35 C 30 15 20 -10 25 -10" />
            <path d="M 10 35 C -10 50 -30 30 -25 15" />

            {/* Inner Petals */}
            <path d="M -5 -20 C -20 -10 -20 5 -10 15 C -15 25 0 25 10 15 C 20 5 15 -10 5 -15 C 0 -20 -5 -20 -5 -20 Z" />
            <path d="M -10 15 C -10 0 5 -10 5 -15" />
            <path d="M 10 15 C 20 0 10 -15 5 -15" />

            {/* Core Petals */}
            <path d="M -5 -5 C -10 5 0 10 5 5 C 10 0 0 -10 -5 -5 Z" />

            {/* Small center curl */}
            <path d="M 2 2 C -2 5 -5 0 0 -2 C 3 -2 2 2 2 2 Z" />
        </g>
    </svg>
);


const ScallopedFrame = ({
    insetClass,
    borderColor,
    bgColor,
    wClass, hClass,
    xClass, yClass
}: {
    insetClass: string, borderColor: string, bgColor: string,
    wClass: string, hClass: string, xClass: string, yClass: string
}) => (
    <div className={`absolute ${insetClass} pointer-events-none z-0`}>
        {/* Top line */}
        <div className={`absolute top-0 ${xClass} h-px ${bgColor}`} />
        {/* Bottom line */}
        <div className={`absolute bottom-0 ${xClass} h-px ${bgColor}`} />
        {/* Left line */}
        <div className={`absolute ${yClass} left-0 w-px ${bgColor}`} />
        {/* Right line */}
        <div className={`absolute ${yClass} right-0 w-px ${bgColor}`} />

        {/* Corner TL */}
        <div className={`absolute top-0 left-0 ${wClass} ${hClass} border-r border-b rounded-br-full ${borderColor}`} />
        {/* Corner TR */}
        <div className={`absolute top-0 right-0 ${wClass} ${hClass} border-l border-b rounded-bl-full ${borderColor}`} />
        {/* Corner BL */}
        <div className={`absolute bottom-0 left-0 ${wClass} ${hClass} border-r border-t rounded-tr-full ${borderColor}`} />
        {/* Corner BR */}
        <div className={`absolute bottom-0 right-0 ${wClass} ${hClass} border-l border-t rounded-tl-full ${borderColor}`} />
    </div>
);

export default function Letter({ isOpen, onClose, className, weddingData }: { isOpen: boolean, onClose?: () => void, className?: string, weddingData?: any }) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isUnfolded, setIsUnfolded] = useState(false);

    const totalSections = 4;

    const themeConfig: string = 'light';

    const t = {
        bg: themeConfig === 'light' ? 'bg-[#F4EFE6]' : 'bg-[#6B0D1E]',
        textMain: themeConfig === 'light' ? 'text-[#9c2b2e]' : 'text-[#E6C27A]',
        textMuted: themeConfig === 'light' ? 'text-stone-700' : 'text-[#E6C27A]/80',
        textLight: themeConfig === 'light' ? 'text-stone-500' : 'text-[#E6C27A]/60',
        textAccent: themeConfig === 'light' ? 'text-[#c69a53]' : 'text-[#E6C27A]',
        border: themeConfig === 'light' ? 'border-[#c69a53]' : 'border-[#E6C27A]/30',
        btnSolid: themeConfig === 'light' ? 'bg-[#9c2b2e] text-stone-100 hover:bg-[#802225]' : 'bg-[#E6C27A] text-[#6B0D1E] hover:bg-[#FCEBAE]',
        btnOutline: themeConfig === 'light' ? 'border-[#9c2b2e]/50 bg-transparent text-[#9c2b2e] hover:bg-stone-100' : 'border-[#E6C27A]/50 bg-transparent text-[#E6C27A] hover:bg-[#E6C27A]/10',
        card: themeConfig === 'light' ? 'border-stone-300/50 bg-white/40' : 'border-[#E6C27A]/20 bg-[#E6C27A]/10',
        lineBreak: themeConfig === 'light' ? 'opacity-30 invert-0 sepia' : 'opacity-80 invert brightness-200 sepia hue-rotate-[-30deg] saturate-200',
        sealOrbit: themeConfig === 'light' ? 'fill-stone-600/80' : 'fill-[#E6C27A]/90',
        navBtnBg: themeConfig === 'light' ? 'bg-[#F4EFE6]/90 border-[#c69a53]/30 hover:bg-[#F4EFE6]' : 'bg-[#6B0D1E]/80 border-[#E6C27A]/30 hover:bg-[#6B0D1E]',
        navBtnText: themeConfig === 'light' ? 'text-[#9c2b2e]' : 'text-[#E6C27A]',
        navBtnIcon: themeConfig === 'light' ? 'text-[#9c2b2e]' : 'text-[#E6C27A]',
    };

    const groomFirstName = weddingData?.couple?.groom?.name?.split(' ')[0] || 'William';
    const brideFirstName = weddingData?.couple?.bride?.name?.split(' ')[0] || 'Josephine';

    const generateCalendarLink = (celebration: any) => {
        if (!celebration) return "#";
        const title = encodeURIComponent(`${groomFirstName} & ${brideFirstName}'s Engagement`);
        const details = encodeURIComponent("We are so excited to celebrate with you!");
        const location = encodeURIComponent(celebration.venue || "");

        let dates = "";
        try {
            // Manual parsing to avoid Server UTC timezone hydration mismatches
            const dStr = celebration.date; // "May 6, 2026"
            const tStr = celebration.time; // "01:00 PM"
            const months: Record<string, string> = { "Jan": "01", "Feb": "02", "Mar": "03", "Apr": "04", "May": "05", "Jun": "06", "Jul": "07", "Aug": "08", "Sep": "09", "Oct": "10", "Nov": "11", "Dec": "12" };

            const mMatch = dStr.match(/([a-zA-Z]+) (\d+), (\d+)/);
            const tMatch = tStr.match(/(\d+):(\d+)\s*(AM|PM)/i);

            if (mMatch && tMatch) {
                const month = months[mMatch[1].substring(0, 3)] || "05";
                const day = mMatch[2].padStart(2, '0');
                const year = mMatch[3];

                let hour12 = parseInt(tMatch[1], 10);
                const min = tMatch[2];
                const ampm = tMatch[3].toUpperCase();

                if (ampm === "PM" && hour12 < 12) hour12 += 12;
                if (ampm === "AM" && hour12 === 12) hour12 = 0;

                const startHour = hour12.toString().padStart(2, '0');
                const endHour = ((hour12 + 4) % 24).toString().padStart(2, '0');

                // Format: 20260506T130000 (No Z character, meaning it is local to ctz)
                const dateStrStart = `${year}${month}${day}T${startHour}${min}00`;
                const dateStrEnd = `${year}${month}${day}T${endHour}${min}00`;

                dates = `&dates=${dateStrStart}/${dateStrEnd}&ctz=Asia/Kolkata`;
            }
        } catch (e) { }

        return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}${dates}&details=${details}&location=${location}`;
    };

    // Wait for the envelope to physically open before showing the first text
    useEffect(() => {
        if (isOpen) {
            // Reset physical scroll position while out of sight before sliding up
            if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollTop = 0;
            }
            // 1200ms matches the envelope opening transition
            const timer = setTimeout(() => setIsUnfolded(true), 1200);
            return () => clearTimeout(timer);
        } else {
            setIsUnfolded(false);
            setActiveIndex(0); // Reset scroll on close
        }
    }, [isOpen]);

    // Track scroll position to determine which section to show
    const handleScroll = () => {
        if (!scrollContainerRef.current) return;
        const { scrollTop, clientHeight } = scrollContainerRef.current;
        const newIndex = Math.round(scrollTop / clientHeight);
        if (newIndex !== activeIndex) {
            setActiveIndex(newIndex);
        }
    };

    // Auto-scroll to the next section
    const scrollToNext = () => {
        if (!scrollContainerRef.current) return;
        const nextIndex = activeIndex + 1;
        if (nextIndex < totalSections) {
            scrollContainerRef.current.scrollTo({
                top: nextIndex * scrollContainerRef.current.clientHeight,
                behavior: "smooth"
            });
        }
    };

    return (
        <div
            className={`origin-bottom flex flex-col transition-all duration-1500 ease-[cubic-bezier(0.2,0.8,0.3,1)] ${className} ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
            style={{
                transform: `translateY(${isOpen ? "0%" : "100%"})`,
                width: "100%",
                zIndex: isOpen ? 40 : 10,
                transitionDelay: isOpen ? '300ms' : '0ms'
            }}
        >
            <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className={`w-full relative shadow-2xl rounded-sm overflow-x-hidden snap-y snap-mandatory scroll-smooth ${isOpen ? 'overflow-y-auto' : 'overflow-y-hidden'} ${t.bg}`}
                style={{ height: "90dvh" }}
            >
                {/* STATIC BACKGROUND & FRAME EXPERIMENT */}
                <div className={`sticky top-0 left-0 w-full h-[90dvh] z-0 pointer-events-none overflow-hidden ${t.bg}`}>
                    {/* Flower Animations Styles */}
                    <FlowerAnimations />

                    {/* TOP LEFT RED BOW */}
                    <div className="absolute -left-2 -top-2 w-32 h-32 md:w-44 md:h-44 z-10 pointer-events-none -rotate-12 mix-blend-multiply opacity-90 drop-shadow-sm">
                        <img src="/assets/images/red_bow_corner.webp" className="w-full h-full object-contain" alt="Red Bow" />
                    </div>

                    {/* TOP RIGHT RED BOW */}
                    <div className="absolute -right-2 -top-2 w-32 h-32 md:w-44 md:h-44 z-10 pointer-events-none rotate-12 mix-blend-multiply opacity-90 drop-shadow-sm" style={{ transform: 'scaleX(-1) rotate(-12deg)' }}>
                        <img src="/assets/images/red_bow_corner.webp" className="w-full h-full object-contain" alt="Red Bow" />
                    </div>


                    {/* VINTAGE ORNATE FRAME */}
                    <div className="absolute inset-5 md:inset-8 border-[0.5px] border-[#c69a53]/60 pointer-events-none z-0">
                        {/* Top Left SVG Corner */}
                        <svg className="absolute -top-[11px] -left-[11px] w-6 h-6 text-[#c69a53]/60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M 0 50 Q 50 50 50 0 M 50 50 Q 100 50 50 100" />
                            <circle cx="50" cy="50" r="40" strokeDasharray="5,5" opacity="0.5" />
                            <circle cx="50" cy="50" r="2" fill="currentColor" />
                        </svg>
                        {/* Top Right SVG Corner */}
                        <svg className="absolute -top-[11px] -right-[11px] w-6 h-6 text-[#c69a53]/60 transform rotate-90" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M 0 50 Q 50 50 50 0 M 50 50 Q 100 50 50 100" />
                            <circle cx="50" cy="50" r="40" strokeDasharray="5,5" opacity="0.5" />
                            <circle cx="50" cy="50" r="2" fill="currentColor" />
                        </svg>
                        {/* Bottom Left SVG Corner */}
                        <svg className="absolute -bottom-[11px] -left-[11px] w-6 h-6 text-[#c69a53]/60 transform -rotate-90" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M 0 50 Q 50 50 50 0 M 50 50 Q 100 50 50 100" />
                            <circle cx="50" cy="50" r="40" strokeDasharray="5,5" opacity="0.5" />
                            <circle cx="50" cy="50" r="2" fill="currentColor" />
                        </svg>
                        {/* Bottom Right SVG Corner */}
                        <svg className="absolute -bottom-[11px] -right-[11px] w-6 h-6 text-[#c69a53]/60 transform rotate-180" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M 0 50 Q 50 50 50 0 M 50 50 Q 100 50 50 100" />
                            <circle cx="50" cy="50" r="40" strokeDasharray="5,5" opacity="0.5" />
                            <circle cx="50" cy="50" r="2" fill="currentColor" />
                        </svg>
                    </div>
                </div>

                {/* FIXED CONTENT WRAPPER */}
                <div className="sticky top-0 left-0 w-full h-[90dvh] z-10 flex flex-col items-center justify-center p-6 md:p-8 -mt-[90dvh]">

                    {/* SECTION 0: THE INTRO */}
                    <div className={`absolute inset-0 pt-20 flex flex-col items-center justify-start text-center px-10 transition-all duration-1000 ease-out z-20
                        ${activeIndex === 0
                            ? (isUnfolded ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-8 pointer-events-none")
                            : "opacity-0 -translate-y-8 pointer-events-none"}`}
                    >
                        <p className={`font-serif uppercase tracking-[0.25em] text-[8px] md:text-[10px] mt-12 mb-4 font-bold ${t.textMuted}`}>
                            YOU ARE CORDIALLY INVITED TO
                        </p>

                        <h1 className={`font-script text-[64px] md:text-[80px] leading-[1] drop-shadow-sm mb-2 text-[#9c2b2e]`}>
                            Kaushiki Satvika's
                        </h1>

                        <h2 className={`font-serif uppercase tracking-[0.2em] text-lg md:text-xl font-bold drop-shadow-sm mb-6 ${t.textMuted}`}>
                            Birthday Celebration
                        </h2>

                        <p className={`font-sans font-light tracking-[0.05em] text-[11px] md:text-sm leading-loose max-w-[280px] md:max-w-md ${t.textMuted} mb-6 italic`}>
                            Another year older, another year bolder!<br />
                            Join us for an evening filled with laughter, <br />
                            good company, and unforgettable memories <br />
                            as we celebrate Kaushiki's special day.
                        </p>

                        <div className={`mt-4 font-serif uppercase tracking-[0.2em] text-lg md:text-xl font-bold text-[#c69a53] drop-shadow-sm`}>
                            {weddingData?.celebrations?.[0]?.date || "May 28, 2026"}
                        </div>
                    </div>

                    {/* SECTION 1: THE EVENT DETAILS */}
                    <div className={`absolute inset-0 pt-10 pb-16 flex flex-col items-center justify-center text-center px-8 md:px-10 transition-all duration-1000 ease-out ${activeIndex === 1 ? "opacity-100 translate-y-0 pointer-events-auto delay-200" : "opacity-0 translate-y-8 pointer-events-none"}`}>
                        <div className={`w-full h-4 bg-[url('/assets/images/line-break.png')] bg-contain bg-center bg-no-repeat mb-6 opacity-70`} />

                        <p className={`font-script text-4xl md:text-5xl mb-6 text-[#9c2b2e]`}>When & Where</p>

                        <div className={`p-6 w-full max-w-sm rounded-lg bg-white/40 shadow-sm border border-[#c69a53]/20 backdrop-blur-sm`}>
                            <div className="flex flex-col items-center gap-2 mb-6">
                                <Calendar className={`w-5 h-5 text-[#9c2b2e]`} strokeWidth={1.5} />
                                <div className={`font-sans font-light tracking-widest text-xs md:text-sm text-stone-600 mt-1`}>
                                    <span className={`font-serif uppercase tracking-widest text-base md:text-lg font-bold text-stone-800`}>{weddingData?.celebrations?.[0]?.date || "May 28, 2026"}</span><br />
                                    {weddingData?.celebrations?.[0]?.time || "07:00 PM Onwards"}
                                </div>
                                <a
                                    href={generateCalendarLink(weddingData?.celebrations?.[0])}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`mt-2 px-5 py-2.5 rounded-full text-[9px] md:text-xs uppercase tracking-[0.2em] font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 bg-[#F1EEE5] text-[#9c2b2e] border border-[#9c2b2e]/20 hover:bg-[#9c2b2e] hover:text-white group`}
                                >
                                    <Calendar className="w-3 h-3 md:w-3.5 md:h-3.5 group-hover:text-white" />
                                    Add to Calendar
                                </a>
                            </div>

                            <div className={`w-16 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-[#c69a53]/40 to-transparent`}></div>

                            <div className="flex flex-col items-center gap-2">
                                <MapPin className={`w-5 h-5 text-[#9c2b2e]`} strokeWidth={1.5} />
                                <div className={`font-sans font-light tracking-wide text-xs md:text-sm text-stone-600 mt-1`}>
                                    <span className={`font-serif uppercase tracking-widest text-base md:text-lg font-bold text-stone-800`}>Venue</span><br />
                                    3rd floor Indu Niketan, near Basawan park,<br/>
                                    S.K. Puri, Boring canal road patna-800013
                                </div>
                                <a
                                    href={weddingData?.celebrations?.[0]?.googleMapsUrl || "https://maps.app.goo.gl/GHAGUH5AQbpnQeEz8"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`mt-2 px-5 py-2.5 rounded-full text-[9px] md:text-xs uppercase tracking-[0.2em] font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 bg-[#F1EEE5] text-[#9c2b2e] border border-[#9c2b2e]/20 hover:bg-[#9c2b2e] hover:text-white group`}
                                >
                                    <MapPin className="w-3 h-3 md:w-3.5 md:h-3.5 group-hover:text-white" />
                                    Get Directions
                                </a>
                            </div>
                        </div>

                        <div className={`w-full h-4 bg-[url('/assets/images/line-break.png')] bg-contain bg-center bg-no-repeat mt-6 opacity-70`} />
                    </div>

                    {/* SECTION 2: RSVP & WISHES */}
                    <div className={`absolute inset-0 pt-16 pb-16 flex flex-col items-center justify-center text-center px-8 md:px-10 transition-all duration-1000 ease-out ${activeIndex === 2 ? "opacity-100 translate-y-0 pointer-events-auto delay-200" : "opacity-0 translate-y-8 pointer-events-none"}`}>
                        <h2 className={`font-script text-5xl md:text-6xl mb-4 drop-shadow-sm text-[#9c2b2e]`}>RSVP</h2>
                        
                        <div className="mb-4">
                            <RSVPForm weddingData={weddingData} />
                        </div>

                        <div className={`w-32 h-px mx-auto my-6 bg-gradient-to-r from-transparent via-[#c69a53]/60 to-transparent`}></div>

                        <p className={`font-sans font-light text-xs md:text-sm tracking-wide leading-relaxed max-w-[280px] md:max-w-xs mb-2 text-stone-600`}>
                            Share your warmest wishes
                        </p>
                        <a 
                            href={`https://wa.me/${weddingData?.contact?.whatsapp || '919097785207'}?text=${encodeURIComponent("Happy Birthday Kaushiki Satvika! 🎉 Wishing you all the best...")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-serif text-sm md:text-base font-bold text-[#c69a53] underline decoration-1 underline-offset-4 hover:text-[#9c2b2e] hover:decoration-[#9c2b2e] transition-colors"
                        >
                            Send your Message Here
                        </a>
                    </div>

                    {/* SECTION 3: TIMER & CLOSE */}
                    <div className={`absolute inset-0 pt-16 pb-16 flex flex-col items-center justify-center text-center px-8 md:px-10 transition-all duration-1000 ease-out ${activeIndex === 3 ? "opacity-100 translate-y-0 pointer-events-auto delay-200" : "opacity-0 translate-y-8 pointer-events-none"}`}>
                        <div className="p-8 w-full max-w-sm rounded-xl bg-white/40 shadow-[0_0_15px_rgba(198,154,83,0.3)] border-2 border-[#c69a53] backdrop-blur-sm relative overflow-hidden group">
                            {/* Golden shiny animated border effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                            
                            <p className={`font-script text-4xl md:text-5xl mb-4 text-[#9c2b2e]`}>The Countdown</p>
                            
                            <div className={`mt-2 mb-6 font-serif uppercase tracking-[0.2em] text-lg md:text-xl font-bold text-[#c69a53]`}>
                                {weddingData?.celebrations?.[0]?.date || "May 28, 2026"}
                            </div>

                            <CountdownTimer targetDate={weddingData?.celebrations?.[0]?.date || "2026-05-28T19:00:00"} />
                            
                            <h3 className={`font-script text-3xl md:text-4xl mt-6 text-stone-800 opacity-80`}>See you there</h3>
                        </div>

                        {/* HALF SEAL FOR CLOSING */}
                        <div className="absolute bottom-[-30px] md:bottom-[-40px] left-1/2 -translate-x-1/2 z-50">
                            <button
                                onClick={onClose}
                                className="relative flex items-center justify-center w-28 h-28 md:w-36 md:h-36 rounded-full group cursor-pointer hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
                            >
                                <div className="absolute inset-x-[-5%] inset-y-[-5%] -z-10 bg-[#BF953F] rounded-full mix-blend-screen animate-royal-glow" />
                                <div className="absolute inset-[-30px] md:inset-[-40px] -z-10 border border-[#BF953F]/20 rounded-full pointer-events-none" />
                                <img
                                    src="/assets/images/seal.png"
                                    alt="Close Envelope"
                                    className="w-full h-full object-contain pointer-events-none drop-shadow-md z-10 relative"
                                />
                                <div className="absolute inset-[-25px] md:inset-[-30px] z-0 pointer-events-none transition-opacity duration-1000 opacity-70 group-hover:opacity-100">
                                    <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow origin-center overflow-visible">
                                        <path id="closeCirclePath" d="M 100, 100 m -85, 0 a 85,85 0 1,1 170,0 a 85,85 0 1,1 -170,0" fill="none" />
                                        <text className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] pointer-events-none ${t.sealOrbit}`}>
                                            <textPath href="#closeCirclePath" startOffset="25%" textAnchor="middle">
                                                • Press here to reset •
                                            </textPath>
                                            <textPath href="#closeCirclePath" startOffset="75%" textAnchor="middle">
                                                • Press here to reset •
                                            </textPath>
                                        </text>
                                    </svg>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* NAVIGATION BUTTON */}
                    {isOpen && (
                        <div className="absolute bottom-8 left-0 w-full z-50 flex justify-center pointer-events-none">
                            <div className={`transition-all duration-700 flex flex-col items-center ${activeIndex === totalSections - 1 || !isUnfolded ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0 pointer-events-auto'}`}>
                                <button
                                    onClick={scrollToNext}
                                    className={`flex flex-row items-center justify-center group backdrop-blur-md px-5 py-2.5 rounded-full shadow-md transition-all active:scale-95 ${t.navBtnBg} cursor-pointer select-none mb-1`}
                                    style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent" }}
                                >
                                    <span className={`text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold ${t.navBtnText} pointer-events-none flex items-center gap-2`}>
                                        <ChevronDown className={`w-3 h-3 animate-bounce ${t.navBtnIcon} pointer-events-none`} strokeWidth={2.5} />
                                        <span>{activeIndex === 0 ? "Tap to Read" : "Tap for More"}</span>
                                        <ChevronDown className={`w-3 h-3 animate-bounce ${t.navBtnIcon} pointer-events-none`} strokeWidth={2.5} />
                                    </span>
                                </button>
                                <span className={`text-[7px] md:text-[9px] uppercase font-sans tracking-[0.2em] opacity-80 ${t.textMuted} pointer-events-none`}>
                                    Or swipe to explore
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {/* SCROLL TRACKS */}
                <div className="w-full -mt-[90dvh] pointer-events-none">
                    <div className="w-full h-[90dvh] snap-start snap-always" />
                    <div className="w-full h-[90dvh] snap-start snap-always" />
                    <div className="w-full h-[90dvh] snap-start snap-always" />
                    <div className="w-full h-[90dvh] snap-start snap-always" />
                </div>

            </div>
        </div>
    );
}