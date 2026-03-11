"use client";

import { motion } from "framer-motion";
import profileData from "@/data/profile.json";
import { User } from "lucide-react";
import Image from "next/image";

export function About() {
    return (
        <section id="about" className="py-24 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex items-center space-x-4 mb-12">
                        <div className="bg-primary-500/10 p-3 rounded-xl text-primary-500">
                            <User size={28} />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold">About Me</h2>
                    </div>

                    <div className="grid md:grid-cols-12 gap-12 items-center">
                        <div className="md:col-span-4 flex justify-center">
                            <div className="relative w-64 h-64 md:w-full md:h-80 rounded-2xl overflow-hidden glass border-4 border-white/10 shadow-2xl">
                                {(profileData as any).image ? (
                                    <Image
                                        src={(profileData as any).image}
                                        alt={profileData.name}
                                        fill
                                        className="object-cover scale-[1.12]"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 flex items-center justify-center opacity-80">
                                        <User size={80} className="text-white opacity-50" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/20" />
                            </div>
                        </div>

                        <div className="md:col-span-8 space-y-6">
                            {profileData.about.map((paragraph, idx) => (
                                <motion.p
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="text-lg text-foreground/80 leading-relaxed"
                                >
                                    {paragraph}
                                </motion.p>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
