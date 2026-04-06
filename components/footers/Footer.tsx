"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "../ui/Button";
import LogoIcon from '../../public/icons/logo-icon.svg';
import ShareIcon from '../../public/icons/share-icon.svg';
import TeamIcon from '../../public/icons/team-icon.svg';
import MailIcon from '../../public/icons/mail-icon.svg';
import SendIcon from '../../public/icons/newsletter-icon.svg';

const Footer = () => {
  return (
    <div
        className={`w-full bg-primary border-top-2 border-[#3B82F6]
            pt-15 pb-33.75 px-4 lg:px-10
        `}
    >
        <div 
            className={`max-w-360 w-full bg-primary border-top-2 border-[#3B82F6]
                flex flex-col lg:flex-row gap-10 lg:gap-17.5 mx-auto
            `}
        >
            <div className="flex flex-col gap-8 md:gap-12 w-full lg:w-88.5">
                <div className="flex flex-col gap-7">
                    <div className="flex flex-row gap-4 items-center">
                        <Image 
                            src={LogoIcon}
                            alt="Pickup Logistics Logo"
                        />
                        <h2
                            className="text-neutral-color heading-2"
                        >
                            LogisticsPro
                        </h2>
                    </div>

                    <p 
                        className="text-subtext text-[20px] font-medium"
                    >
                        Revolutionizing logistics through
                        technology and an unwavering
                        commitment to reliability. Your global
                        cargo, delivered with care.
                    </p>
                </div>

                <div className="flex flex-row gap-6">
                    <div
                        className={`w-13.25 h-13.25 bg-[#D9D9D926] rounded-full
                            grid place-items-center
                        `}
                    >
                        <Image 
                            src={ShareIcon}
                            alt="Share Icon"
                        />
                    </div>

                    <Link
                        href="" 
                        className={`w-13.25 h-13.25 bg-[#D9D9D926] rounded-full
                            grid place-items-center cursor-pointer
                        `}
                    >
                        <Image 
                            src={TeamIcon}
                            alt="Team Icon"
                        />
                    </Link>
                    <Link
                        href="" 
                        className={`w-13.25 h-13.25 bg-[#D9D9D926] rounded-full
                            grid place-items-center
                        `}
                    >
                        <Image 
                            src={MailIcon}
                            alt="Mail Icon"
                        />
                    </Link>

                </div>
            </div>

            <div
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
                    gap-10 lg:gap-10.5 w-full
                `}
            >
                <div
                    className="flex flex-col gap-7 lg:w-37.5"
                >
                    <h2
                        className="text-neutral-color heading-2"
                    >
                        Company
                    </h2>

                    <div className="flex flex-col gap-5">
                        <Link
                            href="#"
                            className="text-subtext text-[20px] font-medium"
                        >
                            About Us
                        </Link>
                        <Link
                            href="#"
                            className="text-subtext text-[20px] font-medium"
                        >
                            Careers
                        </Link>
                        <Link
                            href="#"
                            className="text-subtext text-[20px] font-medium"
                        >
                            Sustainability
                        </Link>
                    </div>

                </div>

                <div
                    className="flex flex-col gap-7 lg:w-39.75"
                >
                    <h2
                        className="text-neutral-color heading-2"
                    >
                        Support
                    </h2>

                    <div className="flex flex-col gap-5">
                        <Link
                            href="#"
                            className="text-subtext text-[20px] font-medium"
                        >
                            Help Center
                        </Link>
                        <Link
                            href="#"
                            className="text-subtext text-[20px] font-medium"
                        >
                            Contact Support
                        </Link>
                        <Link
                            href="#"
                            className="text-subtext text-[20px] font-medium"
                        >
                            Track shipment
                        </Link>
                    </div>

                </div>

                <div
                    className="flex flex-col gap-7"
                >
                    <h2
                        className="text-neutral-color heading-2"
                    >
                        Newsletter
                    </h2>

                    <p
                        className="text-subtext text-[20px] font-medium"
                    >
                        Stay updated with the latest logistics
                        insights and company news.
                    </p>

                    <div className="flex flex-row gap-4 items-center">
                        <input 
                            type="text"
                            placeholder="Your email"
                            className={`bg-[#D9D9D91A] border border-[#CCCCCC4D] rounded-[12px]
                                pt-5 pb-4.75 pl-4 placeholder:text[#FFFFFF66] text-base font-medium
                                text-[#FFFFFF66] w-68.25 h-14.5
                            `}
                        />
                        <Button
                            className="pt-4 pb-3.75 px-4 h-14.5"
                        >
                            <Image 
                                src={SendIcon}
                                alt="Pickup Logistics Logo"
                            />
                        </Button>
                    </div>

                </div>
            </div>


        </div>
    </div>
  )
}

export default Footer