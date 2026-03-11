"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import profileData from "@/data/profile.json";
import { FolderGit2, Github, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";

function ProjectCard({ project, idx }: { project: any; idx: number }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="h-full"
            style={{ perspective: 1200 }} // Needed for 3D effect
        >
            <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="h-full w-full"
            >
                <Card className="h-full flex flex-col hover:border-primary-500/50 transition-colors p-8 bg-background/80 backdrop-blur-sm border-border/50 shadow-xl" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex justify-between items-start mb-6">
                        <h3 className="text-2xl font-bold">{project.title}</h3>
                        <div className="flex items-center space-x-3 text-muted-foreground z-10 transition-transform hover:scale-110">
                            {project.githubLink !== "#" && (
                                <a href={project.githubLink} target="_blank" rel="noreferrer" className="hover:text-primary-500 transition-colors">
                                    <Github size={22} />
                                </a>
                            )}
                            {(project as any).demoLink && (project as any).demoLink !== "#" && (
                                <a href={(project as any).demoLink} target="_blank" rel="noreferrer" className="hover:text-primary-500 transition-colors">
                                    <ExternalLink size={22} />
                                </a>
                            )}
                        </div>
                    </div>

                    <p className="text-foreground/80 mb-6 flex-grow leading-relaxed">
                        {project.description}
                    </p>

                    <div className="space-y-6">
                        {project.features && (
                            <div>
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Key Features</h4>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {project.features.map((feature: any, i: number) => (
                                        <li key={i} className="flex items-start text-sm text-foreground/80">
                                            <span className="mr-2 text-primary-500">•</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {(project as any).accuracy && (
                            <div className="bg-green-500/10 text-green-600 dark:text-green-400 px-4 py-2 rounded-lg inline-block font-medium border border-green-500/20">
                                Model Accuracy: {(project as any).accuracy}
                            </div>
                        )}

                        <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                            {project.techStack.map((tech: any) => (
                                <span key={tech} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </Card>
            </motion.div>
        </motion.div>
    );
}

export function Projects() {
    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center text-center mb-16"
                    >
                        <div className="bg-primary-500/10 p-3 rounded-xl text-primary-500 mb-4 inline-block">
                            <FolderGit2 size={28} />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
                        <p className="text-foreground/70 max-w-2xl text-lg">
                            Here are some of the key projects I've built, focusing on backend architectures and machine learning systems.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
                        {profileData.projects.map((project, idx) => (
                            <ProjectCard key={idx} project={project} idx={idx} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
