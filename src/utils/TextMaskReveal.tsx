
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { cn } from "@/lib/utils"; // Assuming Shadcn UI utils

interface TextMaskRevealProps {
    children?: React.ReactNode; // Made children optional
    text?: string; // Added optional text prop
    className?: string;
    delay?: number;
    duration?: number;
    revealColor?: string; // e.g., 'bg-starlight-gold'
}

const TextMaskReveal: React.FC<TextMaskRevealProps> = ({
    children,
    text, // Destructure text prop
    className,
    delay = 0,
    duration = 0.6,
    revealColor = 'bg-starlight-gold', // Default reveal color
}) => {
    // Text is now always visible and in its final position.
    // The mask animation provides the "reveal".
    const textVariants: Variants = {
        hidden: { y: '0%', opacity: 1 }, // Text starts in place and visible.
        visible: { // Text remains in place and visible.
            y: '0%',
            opacity: 1,
            // No transition needed for the text itself if it's always visible
            // and doesn't change state.
        },
    };

    const maskVariants: Variants = {
        hidden: { y: '-100%' }, // Mask starts above the text
        visible: {
            y: '100%',       // Mask slides down, past the text
            transition: {
                duration: duration,
                ease: [0.22, 1, 0.36, 1], // Strong ease-out
                delay: delay,
            },
        },
    };

    return (
        <div className={cn("relative inline-block overflow-hidden", className)}>
            {/* The Mask */}
            <motion.div
                variants={maskVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }} // Trigger when 50% visible
                className={cn("absolute inset-0 z-10", revealColor)}
                style={{ transformOrigin: 'bottom' }} // Animate from bottom up
            />
            {/* The Text */}
            <motion.div
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                style={{ transformOrigin: 'bottom' }}
            >
                {text ? text : children}
            </motion.div>
        </div>
    );
};

export default TextMaskReveal;
