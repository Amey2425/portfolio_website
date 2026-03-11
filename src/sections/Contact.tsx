"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Send, Mail, MapPin } from "lucide-react";
import profileData from "@/data/profile.json";
import { cn } from "@/lib/utils";

// Define the validation schema using Zod
const contactFormSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }).max(50),
    email: z.string().email({ message: "Please enter a valid email address." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }).max(1000),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function Contact() {
    const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    });

    const onSubmit = async (data: ContactFormValues) => {
        setStatus("submitting");

        try {
            const formData = new FormData();
            formData.append("access_key", "cd55fe43-07cb-4c87-9f54-984a86d42cd6");
            formData.append("name", data.name);
            formData.append("email", data.email);
            formData.append("message", data.message);

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setStatus("success");
                reset();
            } else {
                console.error("Web3Forms Error:", result);
                setStatus("error");
            }
        } catch (error) {
            console.error("Contact Form Submission Failed:", error);
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center text-center mb-16"
                    >
                        <div className="bg-primary-500/10 p-3 rounded-xl text-primary-500 mb-4 inline-block">
                            <Mail size={28} />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In Touch</h2>
                        <p className="text-foreground/70 max-w-2xl text-lg">
                            Have a question or want to work together? Leave your details and I'll get back to you as soon as possible.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-12 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div className="glass p-8 rounded-2xl flex items-start space-x-6 hover:border-primary-500/30 transition-colors">
                                <div className="bg-primary-500/10 p-4 rounded-full text-primary-500 shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Email</h3>
                                    <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileData.socials.email}`} target="_blank" rel="noreferrer" className="text-foreground/70 hover:text-primary-500 transition-colors break-all">
                                        {profileData.socials.email}
                                    </a>
                                </div>
                            </div>

                            <div className="glass p-8 rounded-2xl flex items-start space-x-6 hover:border-primary-500/30 transition-colors">
                                <div className="bg-primary-500/10 p-4 rounded-full text-primary-500 shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Location</h3>
                                    <p className="text-foreground/70">
                                        Pune, Maharashtra, India
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-2xl relative overflow-hidden group hover:border-primary-500/30 transition-colors"
                        >
                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 to-purple-500 transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        {...register("name")}
                                        suppressHydrationWarning
                                        className={cn(
                                            "w-full px-4 py-3 rounded-xl bg-background border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow",
                                            errors.name ? "border-red-500/50 focus:ring-red-500" : "border-border"
                                        )}
                                        placeholder="John Doe"
                                        disabled={isSubmitting || status === "success"}
                                    />
                                    {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name.message}</p>}
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        {...register("email")}
                                        suppressHydrationWarning
                                        className={cn(
                                            "w-full px-4 py-3 rounded-xl bg-background border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow",
                                            errors.email ? "border-red-500/50 focus:ring-red-500" : "border-border"
                                        )}
                                        placeholder="john@example.com"
                                        disabled={isSubmitting || status === "success"}
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>}
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        {...register("message")}
                                        suppressHydrationWarning
                                        className={cn(
                                            "w-full px-4 py-3 rounded-xl bg-background border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow resize-none",
                                            errors.message ? "border-red-500/50 focus:ring-red-500" : "border-border"
                                        )}
                                        placeholder="Your message here..."
                                        disabled={isSubmitting || status === "success"}
                                    ></textarea>
                                    {errors.message && <p className="text-red-500 text-xs mt-1.5">{errors.message.message}</p>}
                                </div>

                                {status === "success" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-3 bg-green-500/10 border border-green-500/20 text-green-500 rounded-lg text-sm text-center"
                                    >
                                        Thank you! Your message has been sent successfully.
                                    </motion.div>
                                )}

                                {status === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-sm text-center"
                                    >
                                        Oops! There was a problem submitting your form. Please try again.
                                    </motion.div>
                                )}

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full"
                                    disabled={isSubmitting || status === "success"}
                                    suppressHydrationWarning
                                >
                                    <Send className="mr-2 h-4 w-4" />
                                    {isSubmitting ? "Sending details..." : (status === "success" ? "Message Sent" : "Send Message")}
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
