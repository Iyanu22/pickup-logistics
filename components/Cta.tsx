"use client";

import { useRef } from "react";
import { Plus } from "lucide-react";
import { motion, useInView } from "motion/react";

import { fadeIn } from "@/utils/motion";
import { Button } from "./ui/Button";

const Cta = () => {
    const whyCtaRef = useRef(null);
    const isCtaInView = useInView(whyCtaRef, {once: true});
  return (
    <div 
        ref={whyCtaRef}
        className={`flex flex-col gap-12 lg:gap-20.25 items-center pt-15 pb-30.25
            px-4 lg:px-10 bg-cta-gradient rounded-[24px]
        `}
    >
        <div className="flex flex-col gap-4 items-center">
            <motion.h1
                variants={fadeIn({ direction: "up", type: "tween", delay: 1, duration: 1 })}
                initial="hidden"
                animate={isCtaInView ? "show" : "hidden"}
                className={`heading-1`}
            >
                Ready to move fast?
            </motion.h1>

            <motion.p
                variants={fadeIn({ direction: "up", type: "tween", delay: 1, duration: 1 })}
                initial="hidden"
                animate={isCtaInView ? "show" : "hidden"}
                className={`text-subtext text-[28px] md:text-center`}
            >
                Join Plenty businesses trust LogisticsPro for thier daily logistics needs.
            </motion.p>
        </div>

        <motion.div
            variants={fadeIn({ direction: "down", type: "tween", delay: 2, duration: 1 })}
            initial="hidden"
            animate={isCtaInView ? "show" : "hidden"}
            className={`flex flex-col md:flex-row gap-6 md:gap-4`}
        >
            <Button
                variant="default"
                className="px-8.5 py-5 rounded-[12px] text-[24px] font-medium"
            >
                Get a Quote
            </Button>
            <Button
                variant="default"
                className="bg-[#F973164D] px-8.5 py-5 rounded-[12px] text-[24px] font-medium"
            >
                <Plus color="#F97316" size={24} />
                Contact Us
            </Button>
        </motion.div>
        
    </div>
  )
}

export default Cta