"use client";

import { motion } from "framer-motion";

export default function MonthCard({ month }: { month: string }) {
    return (
        <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="card glow p-6 cursor-pointer"
        >
            <h2 className="text-center mb-4 text-white">
                {/* Desktop */}
                <span className="hidden sm:block">{month}</span>

                {/* Mobile */}
                <span className="block sm:hidden">
                    {month.slice(0, 3)}
                </span>
            </h2>

            <div className="grid grid-cols-7 gap-2 text-xs text-gray-500 text-center">
                {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                    <div key={d}>{d}</div>
                ))}

                {Array.from({ length: 31 }).map((_, i) => (
                    <div
                        key={i}
                        className="hover:text-indigo-400 transition duration-200 cursor-pointer"
                    >
                        {i + 1}
                    </div>
                ))}
            </div>
        </motion.div>
    );
}