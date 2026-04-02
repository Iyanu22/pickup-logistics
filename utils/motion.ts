import { FadeInProps, ZoomInProps } from "@/types/motion.types";
import { Variants } from "motion"


export const fadeIn = ({ direction, type, delay, duration }: FadeInProps): Variants => {
    return {
        hidden: {
            x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
            y: direction === "up" ? -100 : direction === "down" ? 100 : 0,
            opacity: 0,
        },
        show: {
            x: 0,
            y: 0,
            opacity: 1,
            transition: {
                type: type,
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};

export const zoomIn = ({ delay, duration }: ZoomInProps): Variants => {
    return {
        hidden: {
        scale: 1,
        opacity: 1,
        },
        show: {
            scale: 1.5,
            opacity: 3,
            transition: {
                type: "tween",
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};