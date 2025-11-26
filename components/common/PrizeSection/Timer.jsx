"use client";
import { useEffect, useState } from "react";

export default function Timer({ start, showForm, setShowForm }) {
    const totalTime = 25;
    const [timeLeft, setTimeLeft] = useState(totalTime);

    useEffect(() => {
        if (!start) return;

        setTimeLeft(totalTime);

        const interval = setInterval(() => {
            setTimeLeft((t) => {
                if (t <= 1) {
                    setShowForm(true);
                    clearInterval(interval);
                    return 0;
                }
                return t - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [start]);

    const radius = 70; // بزرگ‌تر شد
    const circumference = 2 * Math.PI * radius;
    const progress = (timeLeft / totalTime) * circumference;

    return (
        <div className="relative flex items-center justify-center">
            <svg width="180" height="180"> {/* بزرگ‌تر شد */}
                <defs>
                    <linearGradient id="timer-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4ADEDE" />
                        <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>

                    <filter id="smooth-glow">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <circle
                    stroke="rgba(255,255,255,0.2)"
                    fill="transparent"
                    strokeWidth="14" /* ضخامت بیشتر */
                    r={radius}
                    cx="90"
                    cy="90"
                />

                <circle
                    stroke="url(#timer-gradient)"
                    strokeLinecap="round"
                    filter="url(#smooth-glow)"
                    fill="transparent"
                    strokeWidth="14" /* ضخامت بیشتر */
                    r={radius}
                    cx="90"
                    cy="90"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - progress}
                    style={{ transition: "stroke-dashoffset 1s linear" }}
                />
            </svg>

            <div className="text-[26px] font-bold absolute top-2/4 left-2/4 -translate-x-2/4 -translate-y-2/4 pt-2 text-center text-[#eee]"> {/* متن بزرگ‌تر */}

                <span className="text-[10px] text-[#eee] mb-1 block text-center">
                    زمان باقیمانده
                </span>
                {timeLeft}s
            </div>
        </div>
    );
}