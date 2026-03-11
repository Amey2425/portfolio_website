"use client";

import { motion } from "framer-motion";
import profileData from "@/data/profile.json";
import { Briefcase, Calendar } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function Experience() {
    return (
        <section id="experience" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="flex items-center space-x-4 mb-16"
                    >
                        <div className="bg-primary-500/10 p-3 rounded-xl text-primary-500">
                            <Briefcase size={28} />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold">Experience</h2>
                    </motion.div>

                    <div className="relative border-l-2 border-primary-500/30 ml-3 md:ml-6 space-y-12 pb-8">
                        {profileData.experience.map((exp, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -40, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: idx * 0.15 }}
                                className="relative pl-8 md:pl-12"
                            >
                                {/* Timeline dot */}
                                <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-primary-500 border-4 border-background" />

                                <SpotlightCard className="glass p-6 md:p-8 hover:shadow-xl transition-shadow bg-background/50 group h-full">
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-0" />

                                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-6 border-b border-border/10 pb-6 relative z-10">
                                        <div className="flex items-center gap-5">
                                            {(exp as any).logo && (
                                                <div className="h-16 w-16 md:h-20 md:w-20 rounded-xl bg-white flex items-center justify-center p-2 shrink-0 shadow-lg border border-border/50 overflow-hidden">
                                                    <img src={(exp as any).logo} alt={`${exp.company} logo`} className="h-full w-full object-contain scale-[1.25]" />
                                                </div>
                                            )}
                                            <div>
                                                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-1">{exp.role}</h3>
                                                <p className="text-lg md:text-xl text-primary-500 font-medium">{exp.company}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center text-muted-foreground bg-primary-500/10 px-4 py-2 rounded-full w-fit shrink-0">
                                            <Calendar className="mr-2 h-5 w-5 text-primary-500" />
                                            <span className="text-sm font-semibold">{exp.duration}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-4 text-foreground/80 mt-6 relative z-10">
                                        <div>
                                            <h4 className="font-semibold text-foreground mb-2">Responsibilities:</h4>
                                            <ul className="list-disc list-inside space-y-1 ml-2">
                                                {exp.responsibilities.map((resp: string, i: number) => (
                                                    <li key={i}>{resp}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div>
                                            <span className="font-semibold text-foreground">Impact: </span>
                                            {exp.impact}
                                        </div>

                                        <div>
                                            <h4 className="font-semibold text-foreground mb-2">Key Work:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {exp.key_work.map((work: string, i: number) => (
                                                    <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/50 capitalize">
                                                        {work}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
