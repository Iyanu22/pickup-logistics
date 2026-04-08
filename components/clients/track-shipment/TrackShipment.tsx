"use client";

import Image from "next/image";

import {
  Field,
  FieldDescription,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import BigBox from '../../../public/icons/Big-box.svg';
import GlobalShippingWhite from '../../../public/icons/Global-white.svg';
import NoteWhite from '../../../public/icons/Note-white.svg';


const TrackShipment = () => {
  return (
    <div 
        className={`bg-primary relative flex flex-col pt-15 pb-33.75
        `}
    >
        {/* Hero Section */}
        <div
            className={`track-hero relative h-[85vh] lg:h-[90vh] w-full
            `}
        >
            <div 
                className={`bg-[#060C1CB2] h-[85vh] lg:h-[90vh] w-full
                    flex flex-col items-center justify-center px-4 lg:px-10
                `}
            >
                <Field className="flex flex-col gap-6.75 items-center justify-center">
                    <InputGroup 
                        className={`max-w-256.5 h-19.75 bg-[#FFFFFF] text-[#060C1C99] py-4 pl-1 lg:pl-5
                            pr-1 lg:pr-5 text-[20px] font-medium rounded-[24px]
                        `}
                    >
                        <InputGroupInput 
                            placeholder="Input Tracking ID" 
                            className="placeholder:text-[20px] placeholder:text-[#060C1C99]"
                        />
                        <InputGroupAddon align="inline-end">
                            <InputGroupButton 
                                variant="default"
                                className="py-5 px-8.5 text-[22px] font-medium h-13.25"
                            >
                                Search
                            </InputGroupButton>
                        </InputGroupAddon>
                    </InputGroup>
                    <FieldDescription
                        className="text-center text-white text-[20px] font-medium"
                    >
                        Track shipment / Find and ship a product using Tracking ID
                    </FieldDescription>
                </Field>
            </div>
        </div>
        
        {/* Easiest delivery services Section */}
        <div className={`w-full max-w-360 mx-auto flex flex-col gap-5 md:gap-9.5 px-4 lg:px-10
            pt-14.5 pb-30.75
        `}>
            <h2 className="heading-2 font-semibold text-center">
              Easiest delivery services    
            </h2>

            {/* Cards */}
            <div
                className={`relative w-full grid gap-3.25
                    grid-col-1 md:grid-cols-2 lg:grid-cols-3
                `}
            >
                <div
                    className={`bg-[#FFFFFF33] flex flex-col gap-4
                        py-13 lg:py-19.25 px-5 lg:px-13
                    `}
                >
                    
                    <Image
                        src={BigBox}
                        alt="Box Icon"
                    />
                    
                    <div className="flex flex-col gap-4">
                        <h4
                            className="text-subtext heading-2 font-medium"
                        >
                            Ship Now
                        </h4>
                        <p
                            className="text-white text-[20px] font-medium"
                        >
                            Request pickup, Delivery or 
                            Express Drop-off
                        </p>
                    </div>
                </div>
                
                <div
                    className={`bg-[#FFFFFF33] flex flex-col gap-4
                        py-13 lg:py-19.25 px-5 lg:px-13
                    `}
                >
                    <Image
                        src={GlobalShippingWhite}
                        alt="Global Shipping Icon"
                    />
                    
                    <div className="flex flex-col gap-4">
                        <h4
                            className="text-subtext heading-2 font-medium"
                        >
                            Global Shipping
                        </h4>
                        <p
                            className="text-white text-[20px] font-medium"
                        >
                            Ship from the USA, UK, China, or Canada to nigeria 
                            and export to over 200 locations in the world
                        </p>
                    </div>
                </div>
                <div
                    className={`bg-[#FFFFFF33] flex flex-col gap-4
                        py-13 lg:py-19.25 px-5 lg:px-13
                    `}
                >
                    
                    <Image
                        src={NoteWhite}
                        alt="Note Icon"
                    />
                    
                    <div className="flex flex-col gap-4">
                        <h4
                            className="text-subtext heading-2 font-medium"
                        >
                           Get a Quick Quote
                        </h4>
                        <p
                            className="text-white text-[20px] font-medium"
                        >
                            Calculate the cost estimate for local and international shipments
                        </p>
                    </div>
                </div>

            </div>
            
        </div>
    </div>
  )
}

export default TrackShipment