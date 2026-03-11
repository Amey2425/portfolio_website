"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
    className?: string;
    children: React.ReactNode;
    hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, children, hoverEffect = true, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                whileHover={hoverEffect ? { y: -5 } : undefined}
                transition={{ duration: 0.2 }}
                className={cn(
                    "glass rounded-2xl p-6 lg:p-8 relative overflow-hidden group",
                    className
                )}
                {...props}
            >
                {/* Subtle inner gradient highlight */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                {children}
            </motion.div>
        );
    }
);
Card.displayName = "Card";
