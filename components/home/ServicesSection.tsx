"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { Check, ChevronRight, Plus } from "lucide-react";


import { fadeIn } from '@/utils/motion';
import { Button } from "../ui/button";


const ServicesSection = () => {
    const coreServicesRef = useRef(null);
    const isServicesInView = useInView(coreServicesRef, {once: true});

  return (
    <div
        ref={coreServicesRef}
        className={`bg-primary flex flex-col items-center gap-15 lg:gap-28.75 pt-15 pb-33.75
            px-4 lg:px-10 w-full
        `}
    >
        {/* Heading */}
        <div
            className={`max-w-360 w-full flex flex-col gap-3 md:gap-1 `}
        >
            <motion.h1
                variants={fadeIn({ direction: "up", type: "tween", delay: 1, duration: 1 })}
                initial="hidden"
                animate={isServicesInView ? "show" : "hidden"}
                className={`heading-1`}
            >
                Our core service
            </motion.h1>
            <motion.div
                variants={fadeIn({ direction: "down", type: "tween", delay: 1, duration: 1 })}
                initial="hidden"
                animate={isServicesInView ? "show" : "hidden"}
                className={`flex flex-col lg:flex-row gap-4 items-start justify-between`}
            >
                <p
                    className="text-subtext font-medium text-[20px]"
                >
                    Comprehensive solutions tailored to your unique logistics needs 
                </p>

                <Button
                    className="p-0 bg-transparent"
                >
                    View all services
                    <ChevronRight />
                </Button>
            </motion.div>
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
                animate={isServicesInView ? "show" : "hidden"}
                className={`border-2 border-[#FFFFFF33] flex flex-col gap-8
                    px-2 pt-2 pb-8.5 rounded-[24px]
                `}
            >
                <Image 
                    src="/images/global-weight.webp"
                    alt="Global freight image"
                    width={390}
                    height={257}
                    className="rounded-[12px]"
                />

                <div
                    className="flex flex-col gap-14.5"
                >
                    <div
                        className="flex flex-col gap-6 pl-4 pr-6.75"
                    >
                        <div className="flex flex-col gap-5">
                            <h3 className="text-white font-semibold text-[28px]">
                                Global freight
                            </h3>
                            <p
                                className="font-medium text-subtext text-[18px]"
                            >
                                Intermodal shipping solutions across air,
                                sea, and land connecting every major hub.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <div className="flex flex-row gap-3 items-center">
                                <Check 
                                    size={10}
                                    color="#060C1C"
                                    strokeWidth={2.5}
                                    className={`bg-accent w-5 h-5 rounded-full 
                                        flex flex-col items-center justify-center`
                                    }
                                />
                                <p
                                    className="font-medium text-subtext text-[20px]"
                                >
                                    Customs clearance
                                </p>
                            </div>
                            
                            <div className="flex flex-row gap-3 items-center">
                                <Check 
                                    size={10}
                                    color="#060C1C"
                                    strokeWidth={2.5}
                                    className={`bg-accent w-5 h-5 rounded-full 
                                        flex flex-col items-center justify-center`
                                    }
                                />
                                <p
                                    className="font-medium text-subtext text-[20px]"
                                >
                                    Door-to-port service
                                </p>
                            </div>


                        </div>
                    </div>
                    <Button
                        variant="default"
                        className="py-5 w-full font-medium text-[24px]"
                    >
                        <Plus size={24}/>
                        Learn More
                    </Button>
                </div>
            </motion.div>
            
            <motion.div
                variants={fadeIn({ direction: "down", type: "tween", delay: 2, duration: 1 })}
                initial="hidden"
                animate={isServicesInView ? "show" : "hidden"}
                className={`border-2 border-[#FFFFFF33] flex flex-col gap-8
                    px-2 pt-2 pb-8.5 rounded-[24px]
                `}
            >
                <Image 
                    src="/images/last-mile.webp"
                    alt="Last-mile delivery image"
                    width={390}
                    height={257}
                    className="rounded-[12px]"
                />

                <div
                    className="flex flex-col gap-14.5"
                >
                    <div
                        className="flex flex-col gap-6 pl-4 pr-6.75"
                    >
                        <div className="flex flex-col gap-5">
                            <h3 className="text-white font-semibold text-[28px]">
                                Last-mile delivery
                            </h3>
                            <p
                                className="font-medium text-subtext text-[18px]"
                            >
                                Hyper-local delivery networks for e-commerce
                                and retail brands with same day options.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <div className="flex flex-row gap-3 items-center">
                                <Check 
                                    size={10}
                                    color="#060C1C"
                                    strokeWidth={2.5}
                                    className={`bg-accent w-5 h-5 rounded-full 
                                        flex flex-col items-center justify-center`
                                    }
                                />
                                <p
                                    className="font-medium text-subtext text-[20px]"
                                >
                                    Real-time geo-tracking
                                </p>
                            </div>
                            
                            <div className="flex flex-row gap-3 items-center">
                                <Check 
                                    size={10}
                                    color="#060C1C"
                                    strokeWidth={2.5}
                                    className={`bg-accent w-5 h-5 rounded-full 
                                        flex flex-col items-center justify-center`
                                    }
                                />
                                <p
                                    className="font-medium text-subtext text-[20px]"
                                >
                                    Contactless delivery
                                </p>
                            </div>


                        </div>
                    </div>
                    <Button
                        variant="default"
                        className="py-5 w-full font-medium text-[24px]"
                    >
                        <Plus size={24}/>
                        Learn More
                    </Button>
                </div>
            </motion.div>

            <motion.div
                variants={fadeIn({ direction: "down", type: "tween", delay: 2.5, duration: 1 })}
                initial="hidden"
                animate={isServicesInView ? "show" : "hidden"}
                className={`border-2 border-[#FFFFFF33] flex flex-col gap-8
                    px-2 pt-2 pb-8.5 rounded-[24px]
                `}
            >
                <Image 
                    src="/images/smart-warehouse.webp"
                    alt="Smart warehouse image"
                    width={390}
                    height={257}
                    className="rounded-[12px]"
                />

                <div
                    className="flex flex-col gap-14.5"
                >
                    <div
                        className="flex flex-col gap-6 pl-4 pr-6.75"
                    >
                        <div className="flex flex-col gap-5">
                            <h3 className="text-white font-semibold text-[28px]">
                                Smart warehouse
                            </h3>
                            <p
                                className="font-medium text-subtext text-[18px]"
                            >
                                State of the art fufillment centers
                                powered by advanced inventory
                                management systems.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <div className="flex flex-row gap-3 items-center">
                                <Check 
                                    size={10}
                                    color="#060C1C"
                                    strokeWidth={2.5}
                                    className={`bg-accent w-5 h-5 rounded-full 
                                        flex flex-col items-center justify-center`
                                    }
                                />
                                <p
                                    className="font-medium text-subtext text-[20px]"
                                >
                                    Inventory control
                                </p>
                            </div>
                            
                            <div className="flex flex-row gap-3 items-center">
                                <Check 
                                    size={10}
                                    color="#060C1C"
                                    strokeWidth={2.5}
                                    className={`bg-accent w-5 h-5 rounded-full 
                                        flex flex-col items-center justify-center`
                                    }
                                />
                                <p
                                    className="font-medium text-subtext text-[20px]"
                                >
                                    Pick and pack fufillment
                                </p>
                            </div>


                        </div>
                    </div>
                    <Button
                        variant="default"
                        className="py-5 w-full font-medium text-[24px]"
                    >
                        <Plus size={24}/>
                        Learn More
                    </Button>
                </div>
            </motion.div>

        </div>

    </div>
  )
}

export default ServicesSection