"use client";

import { motion } from "framer-motion";
import EventModal from "./EventModal";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const months = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

export default function ExpandedMonth({ month, onClose, onChangeMonth }: any) {
    const index = months.indexOf(month);

    const [open, setOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<any>(null);
    const [events, setEvents] = useState<any[]>([]);
    const [hoveredEvent, setHoveredEvent] = useState<any>(null);
    const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    useEffect(() => {
        const stored = localStorage.getItem("events");
        if (stored) setEvents(JSON.parse(stored));
    }, []);

    useEffect(() => {
        localStorage.setItem("events", JSON.stringify(events));
    }, [events]);

    const next = () => {
        if (index < months.length - 1) onChangeMonth(months[index + 1]);
    };

    const prev = () => {
        if (index > 0) onChangeMonth(months[index - 1]);
    };

    const handleCreateEvent = (event: any) => {
        if (editingEvent?.id) {
            setEvents((prev) =>
                prev.map((e) =>
                    e.id === editingEvent.id ? { ...event, month } : e
                )
            );
        } else {
            setEvents((prev) => [...prev, { ...event, id: Date.now(), month }]);
        }
        setEditingEvent(null);
    };

    const deleteEvent = (id: number) => {
        setEvents((prev) => prev.filter((e) => e.id !== id));
    };

    const today = new Date();
    const isCurrentMonth = months[today.getMonth()] === month;

    // ✅ FIXED CALENDAR LOGIC
    const year = new Date().getFullYear();
    const monthIndex = index;

    const firstDay = new Date(year, monthIndex, 1).getDay();
    const totalDays = new Date(year, monthIndex + 1, 0).getDate();

    const daysArray = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: totalDays }, (_, i) => i + 1),
    ];

    return (
        <motion.div
            key={month}
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -80, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 bg-black z-50 overflow-y-auto"
        >
            {/* HERO */}
            <div className="h-[300px] md:h-[420px] relative overflow-hidden">
                <img src="/bg1.jpg" className="w-full h-full object-cover scale-110" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black" />
                <div className="absolute inset-0 bg-purple-500/10 blur-[140px]" />
                <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
            </div>

            {/* HEADER */}
            <div className="px-6 md:px-12 -mt-40 relative z-20">
                <motion.h1
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-6xl md:text-8xl font-semibold text-white"
                >
                    {isMobile ? shortMonths[index] : month}
                </motion.h1>

                <div className="flex gap-3 mt-6">
                    <button onClick={prev} className="btn"><ChevronLeft /></button>
                    <button onClick={next} className="btn"><ChevronRight /></button>
                    <button
                        onClick={onClose}
                        className="ml-auto text-gray-400 flex items-center gap-1"
                    >
                        <X /> Close
                    </button>
                </div>

                <button
                    onClick={() => {
                        setEditingEvent(null);
                        setOpen(true);
                    }}
                    className="mt-6 px-5 py-2 rounded-xl bg-purple-500/20 border border-purple-400 text-white"
                >
                    + New Event
                </button>
            </div>

            {/* MAIN */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-12 mt-12">

                {/* CALENDAR */}
                <div className="md:col-span-2">

                    {/* Weekdays */}
                    <div className="grid grid-cols-7 text-xs text-gray-400 mb-2">
                        {(isMobile
                            ? ["S", "M", "T", "W", "T", "F", "S"]
                            : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
                        ).map((d, i) => (
                            <div key={i} className="text-center">
                                {d}
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 gap-2 sm:gap-3 md:gap-4 px-2">     {daysArray.map((day, i) => {
                        if (!day) return <div key={i} />;

                        const dayEvents = events.filter(
                            (e) =>
                                e.month?.toLowerCase() === month.toLowerCase() &&
                                day >= e.start &&
                                day <= e.end
                        );

                        return (
                            <motion.div
                                key={day}
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.95 }}
                                onMouseEnter={(e) => {
                                    if (window.innerWidth < 768) return;
                                    if (dayEvents[0]) {
                                        setHoveredEvent(dayEvents[0]);
                                        setHoverPos({ x: e.clientX, y: e.clientY });
                                    }
                                }}
                                onMouseLeave={() => setHoveredEvent(null)}
                                onClick={() => {
                                    if (dayEvents[0]) {
                                        setEditingEvent(dayEvents[0]);
                                    } else {
                                        setEditingEvent({ start: day, end: day });
                                    }
                                    setOpen(true);
                                }}
                                className={`h-12 sm:h-14 md:h-18 aspect-square rounded-xl 
flex flex-col items-center justify-start p-1 sm:p-2 md:p-3 gap-1
bg-white/5 hover:bg-white/10 transition-all duration-200
                  ${day === today.getDate() && isCurrentMonth ? "border border-purple-400" : ""}
                  ${editingEvent?.start === day ? "ring-2 ring-purple-500" : ""}
                  `}
                            >
                                <span className="text-[10px] sm:text-xs md:text-sm text-white font-medium leading-none">                    {day}
                                </span>

                                <div className="flex gap-1 mt-0.5">
                                    {dayEvents.map((e, idx) => (
                                        <div
                                            key={idx}
                                            className={`w-2 h-2 rounded-full ${e.color === "purple"
                                                ? "bg-purple-500"
                                                : e.color === "blue"
                                                    ? "bg-blue-500"
                                                    : e.color === "pink"
                                                        ? "bg-pink-500"
                                                        : "bg-red-500"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="rounded-3xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl">
                    <h2 className="text-lg mb-4 text-white">Events</h2>

                    <div className="space-y-3">
                        {events.filter(e => e.month === month).length === 0 && (
                            <p className="text-sm text-gray-400">No events yet</p>
                        )}

                        {events
                            .filter((e) => e.month === month)
                            .sort((a, b) => a.start - b.start)
                            .map((e) => (
                                <div
                                    key={e.id}
                                    onClick={() => {
                                        setEditingEvent(e);
                                        setOpen(true);
                                    }}
                                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer"
                                >
                                    <p className="text-sm text-white font-medium">
                                        {e.title || "Untitled"}
                                    </p>

                                    <p className="text-xs text-gray-400 tracking-wide">
                                        {e.start === e.end
                                            ? `${e.start} ${month}`
                                            : `${e.start}–${e.end} ${month}`}
                                    </p>
                                </div>
                            ))}
                    </div>
                </div>
            </div>

            {/* TOOLTIP */}
            {hoveredEvent && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/10 backdrop-blur-xl border border-white/10 px-4 py-3 rounded-xl text-sm shadow-xl"
                >
                    <p className="text-white font-medium">
                        {hoveredEvent.title || "Untitled"}
                    </p>
                    <p className="text-gray-400 text-xs">
                        {hoveredEvent.start} - {hoveredEvent.end}
                    </p>
                </motion.div>
            )}

            {/* MODAL */}
            {open && (
                <EventModal
                    onClose={() => {
                        setOpen(false);
                        setEditingEvent(null);
                    }}
                    onCreate={handleCreateEvent}
                    onDelete={deleteEvent}
                    editingEvent={editingEvent}
                />
            )}
        </motion.div>
    );
}