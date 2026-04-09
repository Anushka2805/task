"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trash } from "lucide-react";

const colorMap: any = {
    purple: "bg-purple-500",
    blue: "bg-blue-500",
    pink: "bg-pink-500",
    red: "bg-red-500",
};

export default function EventModal({
    onClose,
    onCreate,
    onDelete,
    editingEvent,
}: any) {
    const [title, setTitle] = useState("");
    const [start, setStart] = useState<number | null>(null);
    const [end, setEnd] = useState<number | null>(null);
    const [color, setColor] = useState("purple");

    useEffect(() => {
        if (editingEvent) {
            setTitle(editingEvent.title);
            setStart(editingEvent.start);
            setEnd(editingEvent.end);
            setColor(editingEvent.color);
        }
    }, [editingEvent]);

    const handleClick = (day: number) => {
        if (start === null) {
            setStart(day);
        } else if (end === null) {
            if (day < start) {
                setStart(day);
            } else {
                setEnd(day);
            }
        } else {
            // reset selection
            setStart(day);
            setEnd(null);
        }
    };

    const createEvent = () => {
        if (!start) {
            alert("Select date first");
            return;
        }

        onCreate({
            id: editingEvent?.id || Date.now(),
            title,
            start,
            end: end || start,
            color,
        });

        onClose();
    };

    return (
        <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <motion.div
                className="bg-white/5 p-6 rounded-3xl w-full max-w-xl backdrop-blur-xl border border-white/10"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
            >
                <h2 className="text-xl mb-4">
                    {editingEvent ? "Edit Event" : "New Event"}
                </h2>

                {/* TITLE */}
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Event title"
                    className="w-full mb-4 bg-transparent border-b border-white/10 pb-2 focus:outline-none"
                />

                {/* DATE PICKER */}
                <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: 31 }).map((_, i) => {
                        const day = i + 1;

                        const isStart = day === start;
                        const isEnd = day === end;
                        const inRange =
                            start && end ? day >= start && day <= end : false;

                        return (
                            <div
                                key={day}
                                onClick={() => handleClick(day)}
                                className={`
                  h-10 flex items-center justify-center rounded-lg cursor-pointer text-sm
                  ${isStart || isEnd
                                        ? "bg-purple-500 text-white"
                                        : inRange
                                            ? "bg-purple-500/20 text-white"
                                            : "bg-white/5 text-gray-400 hover:bg-white/10"
                                    }
                `}
                            >
                                {day}
                            </div>
                        );
                    })}
                </div>

                {/* COLORS */}
                <div className="flex gap-3 mt-4">
                    {Object.keys(colorMap).map((c) => (
                        <div
                            key={c}
                            onClick={() => setColor(c)}
                            className={`w-6 h-6 rounded-full cursor-pointer ${colorMap[c]
                                } ${color === c ? "ring-2 ring-white" : ""}`}
                        />
                    ))}
                </div>

                {/* ACTIONS */}
                <div className="flex justify-between mt-6">
                    {editingEvent && (
                        <button
                            onClick={() => {
                                onDelete(editingEvent.id);
                                onClose();
                            }}
                            className="text-red-400 flex items-center gap-1"
                        >
                            <Trash size={16} /> Delete
                        </button>
                    )}

                    <button
                        onClick={createEvent}
                        className="ml-auto px-5 py-2 bg-purple-500 rounded-xl"
                    >
                        {editingEvent ? "Update" : "Create"}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}