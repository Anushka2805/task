"use client";

import { useState } from "react";

export default function Navbar() {
    const [active, setActive] = useState("Calendar");

    const tabs = [" 2026 Calendar"];

    return (
        <div className="flex justify-between items-center py-6 px-4 md:px-10 border-b border-white/10">
            <h1 className="text-lg font-semibold tracking-wide">CHRONOS</h1>

            <div className="flex gap-8 text-sm">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActive(tab)}
                        className="relative text-gray-400 hover:text-white transition"
                    >
                        {tab}

                        {active === tab && (
                            <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-indigo-500 rounded-full" />
                        )}
                    </button>
                ))}
            </div>

            <div className="w-8 h-8 rounded-full bg-white/10" />
        </div>
    );
}