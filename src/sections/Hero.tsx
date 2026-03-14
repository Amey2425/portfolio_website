"use client";

import * as React from "react";
import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileText, Github, Linkedin, Mail, ArrowRight, Instagram, Code } from "lucide-react";
import profileData from "@/data/profile.json";

function MagneticWrapper({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20, mass: 0.1 });
    const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20, mass: 0.1 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const { clientX, clientY } = e;
        const { width, height, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        x.set(middleX * 0.15); // Reduced magnetic pull strength specifically
        y.set(middleY * 0.15);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: mouseXSpring, y: mouseYSpring }}
            className="inline-block"
        >
            {children}
        </motion.div>
    );
}

export function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % profileData.roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background blobs for gradient effect */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
            <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-indigo-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center text-center space-y-8"
                >
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full"
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-sm font-medium">{profileData.title}</span>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-4 px-2">
                            Hi, I'm <span className="text-gradient hover:scale-105 inline-block transition-transform">{profileData.name}</span>
                        </h1>

                        <div className="h-[70px] sm:h-[80px] overflow-hidden flex items-center justify-center w-full">
                            <motion.h2
                                key={roleIndex}
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -50, opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="text-xl sm:text-3xl md:text-5xl font-semibold text-muted-foreground px-4 text-center leading-snug w-full"
                            >
                                {profileData.roles[roleIndex]}
                            </motion.h2>
                        </div>
                    </motion.div>

                    <motion.p
                        variants={itemVariants}
                        className="max-w-2xl text-lg md:text-xl text-foreground/80 leading-relaxed"
                    >
                        I build intelligent systems, scalable backend architectures, and modern full-stack applications.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap items-center justify-center gap-4 pt-4"
                    >
                        <MagneticWrapper>
                            <Button size="lg" className="w-full sm:w-auto" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                                View Projects <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </MagneticWrapper>

                        <MagneticWrapper>
                            <a href="/Amey_Mirashi_Resume.pdf" download className="w-full sm:w-auto">
                                <Button variant="secondary" size="lg" className="w-full">
                                    <FileText className="mr-2 h-4 w-4" /> Download Resume
                                </Button>
                            </a>
                        </MagneticWrapper>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap items-center justify-center gap-4 md:gap-6 pt-8"
                    >
                        <MagneticWrapper>
                            <SocialLink href={profileData.socials.github} icon={<Github />} />
                        </MagneticWrapper>

                        <MagneticWrapper>
                            <SocialLink href={profileData.socials.linkedin} icon={<Linkedin />} />
                        </MagneticWrapper>

                        <MagneticWrapper>
                            <SocialLink href={profileData.socials.leetcode} icon={<Code />} />
                        </MagneticWrapper>

                        <MagneticWrapper>
                            <SocialLink href={profileData.socials.instagram} icon={<Instagram />} />
                        </MagneticWrapper>

                        <MagneticWrapper>
                            <SocialLink href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileData.socials.email}`} icon={<Mail />} />
                        </MagneticWrapper>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass hover:-translate-y-1 transition-transform text-foreground/80 hover:text-primary-500 block"
        >
            {React.cloneElement(icon as React.ReactElement, { className: "h-5 w-5" } as any)}
        </a>
    );
}
