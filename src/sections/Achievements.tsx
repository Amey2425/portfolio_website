"use client";

import { motion } from "framer-motion";
import profileData from "@/data/profile.json";
import { Trophy } from "lucide-react";

export function Achievements() {
    return (
        <section id="achievements" className="py-24 relative bg-foreground/[0.02]">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center mb-16"
                    >
                        <div className="bg-primary-500/10 p-3 rounded-xl text-primary-500 mb-4">
                            <Trophy size={28} />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold">Achievements</h2>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
                        {profileData.achievements.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="glass rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center"
                            >
                                <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-primary-500 to-accent mb-2">
                                    {item.value}{item.suffix}
                                </div>
                                <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">
                                    {item.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
