"use client";

import { motion } from "framer-motion";
import profileData from "@/data/profile.json";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-background relative border-t border-border/50 py-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-primary-500/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center md:items-start"
                    >
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-purple-600 mb-2">
                            {profileData.name}
                        </h2>
                        <p className="text-muted-foreground text-sm">
                            Building intelligent backend & full-stack systems.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center space-x-6"
                    >
                        <a href={profileData.socials.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary-500 transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href={profileData.socials.linkedin} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary-500 transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileData.socials.email}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary-500 transition-colors">
                            <Mail className="w-5 h-5" />
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-4"
                    >
                        <p className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} Amey Mirashi.
                        </p>
                        <button
                            onClick={scrollToTop}
                            className="p-2 rounded-full glass hover:bg-primary-500/20 text-muted-foreground hover:text-primary-500 transition-colors"
                            aria-label="Back to top"
                            suppressHydrationWarning
                        >
                            <ArrowUp className="w-4 h-4" />
                        </button>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
