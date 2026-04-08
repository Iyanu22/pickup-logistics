"use client";
import Link from 'next/link';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { motion } from 'motion/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';


import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { fadeIn, zoomIn } from '@/utils/motion';
import ArrowRight from '../../../public/icons/arrow-right.svg';
import Clock from '../../../public/icons/Clock.svg';
import Truck from '../../../public/icons/Truck.svg';
import Deliver from '../../../public/icons/Deliver.svg';
import Arrow18 from '../../../public/icons/Arrow 18.svg';
import Arrow19 from '../../../public/icons/Arrow 19.svg';


const OnboardingPage = () => {
  return (
    <div className='relative'>
        <Swiper
            effect={'fade'}
            navigation={{
                prevEl: ".custom-button-prev",
                nextEl: ".custom-button-next"
            }}
            onSlideChange={(swiper) => {
                
            }}
            loop={true}
            autoplay={{
                delay: 9000,
                disableOnInteraction: true,
            }}
            pagination={{ 
                clickable: true,
                renderBullet: (index, className) => {
                    return `<span class="${className} custom-bullet"></span>`;
                },
            }} 
            modules={[ Autoplay, EffectFade, Navigation, Pagination ]} 
        >
            <SwiperSlide>
                <motion.div
                    className='slide-onboarding h-[93vh] md:h-screen w-full'
                    initial="hidden"
                    variants={zoomIn({delay: 1, duration: 6 })}
                    animate="show"
                ></motion.div>
                <div
                    className='bg-[rgba(6,12,28,0.5)] absolute h-screen top-0 w-full'
                >
                    <div 
                        className="flex flex-col gap-7 items-center mt-15.25"
                    >
                        <motion.h2
                            variants={fadeIn({ direction: "right", type: "", delay: 1, duration: 1 })}
                            initial="hidden"
                            animate="show"
                            className='text-neutral-color font-bold text-5xl text-center'
                        >
                            Fast & Reliable Logistics
                        </motion.h2>

                        <div
                        className='flex flex-col gap-4 text-center'
                        >
                            <motion.p
                                variants={fadeIn({ direction: "right", type: "", delay: 1.5, duration: 1 })}
                                initial="hidden"
                                animate="show"
                                className='text-white font-semibold text-[32px]'
                            >
                                Ship locally and internationally with 
                                <span className='text-accent'> LogisticsPro</span>
                            </motion.p>

                            <motion.p
                                variants={fadeIn({ direction: "right", type: "", delay: 2, duration: 1 })}
                                initial="hidden"
                                animate="show"
                                className='text-white font-normal text-[20px] px-4 md:px-0'
                            >
                                Looking for a trusted shipping partner? Open a 
                                <span className='text-accent'> LogisticsPro </span> account today
                            </motion.p>
                        </div>

                    </div>

                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div
                    className='bg-primary absolute h-screen top-0 w-full'
                >
                    <div 
                        className={`relative w-full flex flex-col lg:flex-row 
                            items-center justify-between z-10
                        `}
                    >
                        <div className='flex flex-col items-center md:items-start mx-20 mt-10 lg:mt-20'>
                            <div 
                                className={`flex flex-row items-center justify-center gap-3 py-3 
                                    px-6 text-white bg-[#F3F4F633] rounded-[12px] 
                                    w-64.5 -ml-10 lg:ml-0
                                `}
                            >
                                <Image 
                                    src={Clock}
                                    alt='Clock'
                                    className='w-6 h-6'
                                />
                                <h4
                                    className='font-semibold text-[20px]'
                                >
                                    Schedule Pickup
                                </h4>
                            </div>

                            <Image 
                                src={Arrow18}
                                alt='Arrow'
                                className='-ml-30 lg:ml-50.5 w-20'
                            />

                            <div 
                                className={`flex flex-row items-center justify-center gap-3 py-3 
                                    px-6 text-white bg-[#F3F4F633] rounded-[12px]
                                    w-42.25 -ml-30 lg:ml-50.5
                                `}
                            >
                                <Image 
                                    src={Truck}
                                    alt='Truck'
                                    className='w-6 h-6'
                                />
                                <h4
                                    className='font-semibold text-[20px]'
                                >
                                    Shipping
                                </h4>
                            </div>

                            <Image 
                                src={Arrow19}
                                alt='Arrow'
                                className='-ml-40 lg:ml-70.5 w-25 lg:w-40'
                            />

                            <div 
                                className={`flex flex-row items-center justify-center gap-3 py-3 
                                    px-6 text-white bg-[#F3F4F633] rounded-[12px]
                                    w-40.25 ml-25 lg:ml-110.5 -mt-8
                                `}
                            >
                                <Image 
                                    src={Deliver}
                                    alt='Package on a Hand'
                                    className='w-6 h-6'
                                />
                                <h4
                                    className='font-semibold text-[20px]'
                                >
                                    Deliver
                                </h4>
                            </div>
                        </div>
                        
                        <Image 
                            src="/images/delivery-man-shading.png"
                            width={280}
                            height={200}
                            alt='Arrow Right'
                            className='h-100 object-contain mt-5=3'
                        />
                    </div>
                </div>
            </SwiperSlide>
        </Swiper>

        {/* Custom  */}
        <div
            className='absolute left-10 md:left-20 bottom-19 flex flex-col md:flex-row justify-between z-10'
        >
            <Link
                href="/"
                className='text-accent font-bold text-[38px]'
            >
                Skip
            </Link>
        </div>

          <div className='absolute right-10 md:right-21 bottom-21 z-10'>
                <Image 
                    src={ArrowRight}
                    alt='Arrow Right'
                    className='custom-button-next cursor-pointer'
                />
            </div>
    </div>
  )
}

export default OnboardingPage