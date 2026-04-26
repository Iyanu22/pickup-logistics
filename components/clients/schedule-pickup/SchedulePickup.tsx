"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import BikeIcon from '../../../public/icons/Bike.svg';
import CarIcon from '../../../public/icons/Car.svg';
import VanIcon from '../../../public/icons/Van.svg';
import TruckIcon from '../../../public/icons/Truck-lg-white.svg';
import Steps from "./Steps";
import { useCallback, useState } from "react";

const SchedulePickup = () => {
    const [hide, setHide] = useState(false);
    const [type, setType] = useState("");

    const handleType = useCallback((vehicle: string ) => {
        setType(vehicle);
        setHide(true);
        
    },[]);

  return (
    <div className="bg-primary pt-16.25 pb-15.5 flex flex-col gap-10"
    >
        {/* Section one */}
        <div 
            className={`max-w-270 w-full mx-auto flex flex-col items-center
                gap-8 lg:gap-17 px-4 lg:px-10 ${hide === false ? "block" : "hidden"}
            `}
        >
            <h2 className="heading-2 text-center w-full lg:w-122.5">
                Please select the most suitable 
                vehicle to pick up your item(s)
            </h2>

            {/* Cards */}
            <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-30`}
            >
                <div
                    className={`flex flex-col gap-22 py-6 pl-8 pr-10.75
                        border-2 border-neutral-color rounded-[12px]
                        items-center
                    `}
                >
                    <div className="flex flex-col gap-7">
                        <div
                            className="flex flex-col gap-4"
                        >
                            <Image
                                src={BikeIcon}
                                alt="Note Icon"
                            />
                            <h2
                                className="text-white text-[28px] md:text-[32px] font-semibold"
                            >
                                Motor Bike
                            </h2>
                            <p
                                className="text-white text-[20px] font-medium -mt-2"
                            >
                                Best for small parcels and documents.
                            </p>
                        </div>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Capacity: Up to 5kg
                        </p>

                        <p
                            className="text-white text-[18px] font-normal w-49"
                        >
                            Ideal Use Cases:
                            Envelopes
                            Small packages
                            Same-day city delivery
                        </p>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Estimated Delivery Time: 1–3 hours (within city)
                        </p>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Starting From: ₦3,000
                        </p>

                    </div>

                    <Button
                        onClick={() => handleType('motorcycle')}
                        className="text-[24px] font-medium py-5 px-8.5 w-67.5"
                    >
                        Select Motor Bike
                    </Button>

                </div>
                
                <div
                    className={`flex flex-col gap-22 py-6 pl-8 pr-10.75
                        border-2 border-neutral-color rounded-[12px]
                        items-center
                    `}
                >
                    <div className="flex flex-col gap-7">
                        <div
                            className="flex flex-col gap-4"
                        >
                            <Image
                                src={CarIcon}
                                alt="Note Icon"
                            />
                            <h2
                                className="text-white text-[28px] md:text-[32px] font-semibold"
                            >
                                Car
                            </h2>
                            <p
                                className="text-white text-[20px] font-medium -mt-2"
                            >
                                Best for Medium-sized packages.
                            </p>
                        </div>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Capacity: Up to 50kg
                        </p>

                        <p
                            className="text-white text-[18px] font-normal w-49"
                        >
                            Ideal Use Cases: <br/>
                            E-commerce parcels
                            Multiple small packages
                            Fragile items
                        </p>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Estimated Delivery Time: 2–5 hours
                        </p>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Starting From: ₦6,500
                        </p>

                    </div>

                    <Button onClick={() => handleType('car')}
                        className="text-[24px] font-medium py-5 px-8.5 w-67.5"
                    >
                        Select Car
                    </Button>

                </div>

                <div
                    className={`flex flex-col gap-22 py-6 pl-8 pr-10.75
                        border-2 border-neutral-color rounded-[12px]
                        items-center
                    `}
                >
                    <div className="flex flex-col gap-7">
                        <div
                            className="flex flex-col gap-4"
                        >
                            <Image
                                src={VanIcon}
                                alt="Note Icon"
                            />
                            <h2
                                className="text-white text-[28px] md:text-[32px] font-semibold"
                            >
                                Mini Van
                            </h2>
                            <p
                                className="text-white text-[20px] font-medium -mt-2"
                            >
                                Best for Bulk or business shipments.
                            </p>
                        </div>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Capacity: Up to 500kg
                        </p>

                        <p
                            className="text-white text-[18px] font-normal w-49"
                        >
                            Ideal Use Cases:
                            Bulk inventory
                            Office supplies
                            Event materials
                        </p>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Estimated Delivery Time: Same-day delivery
                        </p>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Starting From: ₦15,000
                        </p>

                    </div>

                    <Button
                        onClick={() => handleType('van')}
                        className="text-[24px] font-medium py-5 px-8.5 w-67.5"
                    >
                        Select Mini Van
                    </Button>

                </div>

                <div
                    className={`flex flex-col gap-22 py-6 pl-8 pr-10.75
                        border-2 border-neutral-color rounded-[12px]
                        items-center
                    `}
                >
                    <div className="flex flex-col gap-7">
                        <div
                            className="flex flex-col gap-4"
                        >
                            <Image
                                src={TruckIcon}
                                alt="Note Icon"
                            />
                            <h2
                                className="text-white text-[28px] md:text-[32px] font-semibold"
                            >
                                Truck
                            </h2>
                            <p
                                className="text-white text-[20px] font-medium -mt-2"
                            >
                                Best for Large or heavy cargo.
                            </p>
                        </div>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Capacity: Above 500kg
                        </p>

                        <p
                            className="text-white text-[18px] font-normal w-49"
                        >
                            Ideal Use Cases:
                            Furniture
                            Industrial goods
                            Warehouse transfers
                        </p>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Estimated Delivery Time: Scheduled delivery
                        </p>

                        <p
                            className="text-white text-[18px] font-normal"
                        >
                            Starting From: Custom pricing
                        </p>

                    </div>

                    <Button onClick={() => handleType('truck')}
                        className="text-[24px] font-medium py-5 px-8.5 w-67.5"
                    >
                        Select Truck
                    </Button>

                </div>

            </div>
        </div>

        <div className={`${hide === true ? 'block': 'hidden'}`}>
            <div className={`${hide === true ? 'block': 'hidden'}`}>
  <Steps vehicleType={type} />  {/* ✅ pass type here */}
</div>
        </div>
    </div>
  )
}

export default SchedulePickup