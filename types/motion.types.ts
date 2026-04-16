import { AnimationGeneratorType } from "motion";

export interface FadeInProps {
    direction: string;
    type: AnimationGeneratorType;
    delay: number;
    duration: number;
}

export interface ZoomInProps {
    delay?: number;
    duration?: number;
}