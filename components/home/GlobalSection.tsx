"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";

import { fadeIn } from '@/utils/motion';
import RealtimeIcon from '../../public/icons/Real-time.svg';
import GlobalIcon from '../../public/icons/Global-network.svg';
import SupportIcon from '../../public/icons/Support.svg';
import InsuredIcon from '../../public/icons/Insured.svg';

const GlobalSection = () => {
    const whyChooseRef = useRef(null);
    const isChooseInView = useInView(whyChooseRef, {once: true});
  return (
    <div 
        ref={whyChooseRef}
        className={`flex flex-col gap-15 lg:gap-33.75 items-center pt-15 pb-33.75
            px-4 lg:px-10
        `}
    >
        <div className="flex flex-col gap-6 items-center">
            <motion.h1
                variants={fadeIn({ direction: "up", type: "tween", delay: 1, duration: 1 })}
                initial="hidden"
                animate={isChooseInView ? "show" : "hidden"}
                className={`heading-1`}
            >
                Why Global Choose <span className="text-accent"> Pickup Logistics</span>
            </motion.h1>

            <motion.p
                variants={fadeIn({ direction: "up", type: "tween", delay: 1, duration: 1 })}
                initial="hidden"
                animate={isChooseInView ? "show" : "hidden"}
                className={`text-subtext text-[28px] md:text-center`}
            >
                Reliability is built into every mile we travel. Discover the technology and people behind our excellence.
            </motion.p>
        </div>

        {/* Cards */}
        <div
            className={`max-w-360 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
                gap-7.5
            `}
        >
            <motion.div 
                variants={fadeIn({ direction: "down", type: "tween", delay: 1, duration: 1 })}
                initial="hidden"
                animate={isChooseInView ? "show" : "hidden"}
                className="flex flex-col gap-8 bg-[#FFFFFF0D] rounded-[24px] p-6"
            >
                <div 
                    className={`w-12.5 h-12.5 bg-[#F9731633] rounded-[8px]
                        flex flex-col items-center justify-center
                    `}
                >
                    <Image 
                        src={RealtimeIcon}
                        alt="Real-time Tracking icon"
                    />
                </div>
                <div className="flex flex-col gap-3">                        
                    
                    <h3 className="text-white font-semibold text-[28px]">
                        Real-time Tracking
                    </h3>

                    <p className="text-subtext font-medium text-[16px]">
                        GPS-enabled tracking for every
                        single package, updated every
                        30 seconds.
                    </p>
                </div>

            </motion.div>

            <motion.div 
                variants={fadeIn({ direction: "down", type: "tween", delay: 1.5, duration: 1 })}
                initial="hidden"
                animate={isChooseInView ? "show" : "hidden"}
                className="flex flex-col gap-8 bg-[#FFFFFF0D] rounded-[24px] p-6"
            >
                <div 
                    className={`w-12.5 h-12.5 bg-[#1E3A8A33] rounded-[8px]
                        flex flex-col items-center justify-center
                    `}
                >
                    <Image 
                        src={GlobalIcon}
                        alt="Global Network icon"
                    />
                </div>
                <div className="flex flex-col gap-3">                        
                    
                    <h3 className="text-white font-semibold text-[28px]">
                        Global Network
                    </h3>

                    <p className="text-subtext font-medium text-[16px]">
                        Strategic partnerships across
                        many countries ensuring smooth
                        international flow.
                    </p>

                </div>

            </motion.div>

            <motion.div 
                variants={fadeIn({ direction: "down", type: "tween", delay: 2, duration: 1 })}
                initial="hidden"
                animate={isChooseInView ? "show" : "hidden"}
                className="flex flex-col gap-8 bg-[#FFFFFF0D] rounded-[24px] p-6"
            >
                <div 
                    className={`w-12.5 h-12.5 bg-[#F9731633] rounded-[8px]
                        flex flex-col items-center justify-center
                    `}
                >
                    <Image 
                        src={SupportIcon}
                        alt="24/7 Support icon"
                    />
                </div>
                <div className="flex flex-col gap-3">                        
                    
                    <h3 className="text-white font-semibold text-[28px]">
                        24/7 Support
                    </h3>

                    <p className="text-subtext font-medium text-[16px]">
                        Our dedicated logistics experts
                        are available around the clock to
                        assist you
                    </p>

                </div>

            </motion.div>
            <motion.div 
                variants={fadeIn({ direction: "down", type: "tween", delay: 2.5, duration: 1 })}
                initial="hidden"
                animate={isChooseInView ? "show" : "hidden"}
                className="flex flex-col gap-8 bg-[#FFFFFF0D] rounded-[24px] p-6"
            >
                <div 
                    className={`w-12.5 h-12.5 bg-[#1E3A8A33] rounded-[8px]
                        flex flex-col items-center justify-center
                    `}
                >
                    <Image 
                        src={InsuredIcon}
                        alt="Insured Shipping icon"
                    />
                </div>
                <div className="flex flex-col gap-3">                        
                    
                    <h3 className="text-white font-semibold text-[28px]">
                        Insured Shipping
                    </h3>

                    <p className="text-subtext font-medium text-[16px]">
                        Full cargo insurance options to
                        protect your valuable shipments
                        from door to door.
                    </p>

                </div>

            </motion.div>

        </div>
    </div>
  )
}

export default GlobalSection