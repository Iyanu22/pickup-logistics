"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Plus } from "lucide-react";

import GlobalSection from "./GlobalSection";
import ServicesSection from "./ServicesSection";

import { fadeIn } from '@/utils/motion';
import { Button } from "../ui/Button";
import Cta from "../Cta";
import WorksSection from "./WorksSection";


const HomePage = () => {
    // Hero Section 
    const heroRef = useRef(null);
    const isHeroInView = useInView(heroRef, {once: true});

  return (
    <div className="flex flex-col bg-primary pb-10 lg:pb-30" >
        {/* Hero Section */}
        <div
            ref={heroRef}
            className={`home-hero relative h-[85vh] lg:h-[90vh] w-full
            `}
        >
            <div 
                className={`bg-hero-gradient h-[85vh] lg:h-[90vh] w-full
                    flex flex-col gap-18 items-center justify-center px-4 lg:px-0
                `}
            >
                <div
                    className="flex flex-col gap-5 w-full lg:w-218.5 text-center"
                >
                    <motion.h1
                        variants={fadeIn({ direction: "up", type: "tween", delay: 1, duration: 1 })}
                        initial="hidden"
                        animate={isHeroInView ? "show" : "hidden"}
                        className={`heading-1`}
                    >
                        Fast & Reliable 
                        <span className="text-accent"> Logistics</span>
                    </motion.h1>
                    <motion.p
                        variants={fadeIn({ direction: "up", type: "tween", delay: 1.5, duration: 1 })}
                        initial="hidden"
                        animate={isHeroInView ? "show" : "hidden"}
                        className={`text-white text-[20px]`}
                    >
                        Experience unparalleled speed and global reach  with our
                        end-to-end supply chain solutions. Delivering excellence
                        across borders with precision and real time visibility.
                    </motion.p>
                </div>
                <motion.div
                    variants={fadeIn({ direction: "down", type: "tween", delay: 2, duration: 1 })}
                    initial="hidden"
                    animate={isHeroInView ? "show" : "hidden"}
                    className={`flex flex-col md:flex-row gap-6 md:gap-10`}
                >
                    <Button
                        variant="default"
                        className="px-8.5 py-5"
                    >
                        <Plus />
                        Schedule Pickup
                    </Button>
                    <Button
                        variant="outline"
                        className="px-8.5 py-5"
                    >
                        <Plus />
                        Track Shipment
                    </Button>
                </motion.div>
            </div>
        </div>

        {/* How It Works Section */}
        <WorksSection />

        {/* Our Core Services */}
        <ServicesSection />

        {/* Why Global Choose Section */}
        <GlobalSection/>

        {/* Call to Action */}
        <Cta />
        

    </div>
  )
}

export default HomePage