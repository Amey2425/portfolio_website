"use client";

import { motion } from "framer-motion";
import profileData from "@/data/profile.json";
import { Code2, Server, Database, Cloud, Terminal, BrainCircuit } from "lucide-react";
import { Card } from "@/components/ui/card";

const iconsMap: Record<string, React.ElementType> = {
    "Programming Languages": Code2,
    "Frameworks": Server,
    "Databases": Database,
    "DevOps & Monitoring": Cloud,
    "Tools": Terminal,
    "Machine Learning": BrainCircuit,
};

export function Skills() {
    const categories = Object.keys(profileData.skills) as (keyof typeof profileData.skills)[];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <section id="skills" className="py-24 relative bg-foreground/[0.02]">
            <div className="container mx-auto px-6">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-4 mb-16 justify-center md:justify-start"
                    >
                        <div className="bg-primary-500/10 p-3 rounded-xl text-primary-500">
                            <Code2 size={28} />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold">Tech Stack</h2>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {categories.map((category) => {
                            const Icon = iconsMap[category] || Code2;

                            return (
                                <Card
                                    key={category}
                                    variants={itemVariants}
                                    className="bg-background/80 hover:bg-white/5 border border-border/50 transition-colors"
                                >
                                    <div className="flex items-center space-x-3 mb-6">
                                        <Icon className="text-primary-500 h-6 w-6" />
                                        <h3 className="text-xl font-semibold">{category}</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {profileData.skills[category].map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-3 py-1 text-sm rounded-md bg-primary-500/10 text-primary-600 dark:text-primary-300 border border-primary-500/20"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </Card>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
