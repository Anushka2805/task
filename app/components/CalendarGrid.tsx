"use client";

import { useState } from "react";
import MonthCard from "./MonthCard";
import ExpandedMonth from "./ExpandedMonth";
import { AnimatePresence } from "framer-motion";

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];
export default function CalendarGrid() {
    const [activeMonth, setActiveMonth] = useState<string | null>(null);

    return (
        <AnimatePresence mode="wait">
            {activeMonth ? (
                <ExpandedMonth
                    key="expanded"
                    month={activeMonth}
                    onClose={() => setActiveMonth(null)}
                    onChangeMonth={setActiveMonth}
                />
            ) : (
                <div
                    key="grid"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
                >
                    {months.map((m) => (
                        <div key={m} onClick={() => setActiveMonth(m)}>
                            <MonthCard month={m} />
                        </div>
                    ))}
                </div>
            )}
        </AnimatePresence>
    );
}