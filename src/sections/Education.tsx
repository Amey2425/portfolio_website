"use client";

import { motion } from "framer-motion";
import profileData from "@/data/profile.json";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function Education() {
    return (
        <section id="education" className="py-24 relative overflow-hidden">
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <div className="bg-primary-500/10 p-3 rounded-xl text-primary-500 mb-4 inline-block">
                        <GraduationCap size={28} />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Education</h2>
                    <p className="text-foreground/70 max-w-2xl text-lg">
                        My academic background and qualifications.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {(profileData as any).education?.map((edu: any, index: number) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                        >
                            <SpotlightCard className="p-8 relative group hover:border-primary-500/30 transition-all duration-300 glass bg-background/50 h-full border border-border">
                                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 to-purple-500 transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 z-10" />

                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 relative z-10">
                                    <div className="space-y-4">
                                        <div className="inline-flex items-center space-x-2 text-primary-500 font-medium bg-primary-500/10 px-3 py-1 rounded-full text-sm mb-2">
                                            <Calendar size={14} />
                                            <span>{edu.duration}</span>
                                        </div>

                                        <div className="flex items-center gap-5">
                                            {(edu as any).logo && (
                                                <div className="h-16 w-16 md:h-20 md:w-20 rounded-xl bg-white flex items-center justify-center p-2 shrink-0 shadow-lg border border-border/50 overflow-hidden">
                                                    <img src={(edu as any).logo} alt={`${edu.institution} logo`} className="h-full w-full object-contain scale-[1.15]" />
                                                </div>
                                            )}
                                            <div>
                                                <h3 className="text-2xl font-bold flex items-center gap-2">
                                                    {edu.institution}
                                                </h3>
                                                <div className="flex items-center gap-2 mt-2 text-foreground/80 font-medium">
                                                    <Award size={16} className="text-primary-500" />
                                                    <h4>{edu.degree}</h4>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-foreground/70 leading-relaxed max-w-2xl mt-4">
                                            {edu.description}
                                        </p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
