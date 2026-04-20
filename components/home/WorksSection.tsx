"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";


import { fadeIn } from '@/utils/motion';
import CalenderWhite from '../../public/icons/Calender-white.svg';
import TruckBlue from '../../public/icons/Truck-blue.svg';
import BoxWhite from '../../public/icons/Box-white.svg';

const WorksSection = () => {
    const howItWorksRef = useRef(null);
    const isWorksInView = useInView(howItWorksRef, {once: true});
    
  return (
    <div 
        ref={howItWorksRef}
        className={`bg-primary flex flex-col gap-15 lg:gap-33.75 items-center pt-15 pb-33.75
            px-4 lg:px-10
        `}
    >
        <div className="flex flex-col gap-2 items-center">
            <motion.h1
                variants={fadeIn({ direction: "up", type: "tween", delay: 1, duration: 1 })}
                initial="hidden"
                animate={isWorksInView ? "show" : "hidden"}
                className={`heading-1`}
            >
                How it works
            </motion.h1>
            <div className="bg-accent h-0.75 w-40"></div>
        </div>

        {/* Cards */}
        <div
            className={`max-w-360 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
                gap-7.5
            `}
        >
            <motion.div 
                variants={fadeIn({ direction: "down", type: "tween", delay: 1.5, duration: 1 })}
                initial="hidden"
                animate={isWorksInView ? "show" : "hidden"}
                className="flex flex-col gap-8 items-center"
            >
                <div className="flex flex-col gap-5 items-center">
                    <div 
                        className={`w-20.5 h-20.5 bg-[#F973164D] rounded-full
                            flex flex-col items-center justify-center
                        `}
                    >
                        <Image 
                            src={CalenderWhite}
                            alt="white calender icon"
                        />
                    </div>
                    
                    <h3 className="text-white font-semibold text-[28px]">
                        1. Schedule pickup 
                    </h3>
                </div>

                <p className="text-subtext font-medium text-[20px] text-center">
                    Book your shipment online in seconds using our
                intuitive dashboard or api integration. 
                </p>
            </motion.div>

            <motion.div
                variants={fadeIn({ direction: "down", type: "tween", delay: 1.75, duration: 1 })}
                initial="hidden"
                animate={isWorksInView ? "show" : "hidden"} 
                className="flex flex-col gap-8 items-center"
            >
                <div className="flex flex-col gap-5 items-center">
                    <div 
                        className={`w-20.5 h-20.5 bg-[#007AD24D] rounded-full
                            flex flex-col items-center justify-center
                        `}
                    >
                        <Image 
                            src={TruckBlue}
                            alt="white calender icon"
                        />
                    </div>
                    
                    <h3 className="text-white font-semibold text-[28px]">
                        2. We transport
                    </h3>
                </div>

                <p className="text-subtext font-medium text-[20px] text-center">
                    Real time tracking across our global network
                    ensures your cargo moves efficiently and safely.
                </p>
            </motion.div>

            <motion.div 
                variants={fadeIn({ direction: "down", type: "tween", delay: 2, duration: 1 })}
                initial="hidden"
                animate={isWorksInView ? "show" : "hidden"}
                className="flex flex-col gap-8 items-center"
            >
                <div className="flex flex-col gap-5 items-center">
                    <div 
                        className={`w-20.5 h-20.5 bg-[#F973164D] rounded-full
                            flex flex-col items-center justify-center
                        `}
                    >
                        <Image 
                            src={BoxWhite}
                            alt="white calender icon"
                        />
                    </div>
                    
                    <h3 className="text-white font-semibold text-[28px]">
                        3. Delivered safely
                    </h3>
                </div>

                <p className="text-subtext font-medium text-[20px] text-center">
                    Secure hand-off at the destination with 
                    digital proof of delivery and instant notofications.
                </p>
            </motion.div>

        </div>
    </div>
  )
}

export default WorksSection