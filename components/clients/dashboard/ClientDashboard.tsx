"use client";

import Image from "next/image";
import { MapPin, Plus, Search } from "lucide-react";

import { Button } from "../../ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TruckWhite from '../../../public/icons/Truck-white.svg';
import DeliveryBox from '../../../public/icons/DeliveryBox-white.svg';
import DeliverWhite from '../../../public/icons/Deliver-white.svg';
import Cancelled from '../../../public/icons/Cancelled.svg';
import Link from "next/link";

const ClientDashboard = () => {
  return (
    <div 
        className={`bg-primary relative flex flex-col gap-12.5
            pt-8 pb-15 px-4 lg:px-10
        `}
    >
        {/* Header */}
        <div
            className="max-w-360 w-full mx-auto flex flex-col lg:flex-row gap-6 justify-between"
        >
            <div className="flex flex-col gap-1 md:gap-3">
                <h2
                    className="heading-2 text-neutral-color"
                >
                    Welcome back, Abiola!
                </h2>
                <p
                    className="text-[#F3F4F6CC] text-[20px] font-medium"
                >
                    Manage your shipments and pickups here
                </p>
            </div>

            <div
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
            </div>
        </div>

        {/* Search */}
        <div
            className="relative max-w-360 w-full mx-auto flex flex-col"
        >
            <InputGroup 
                className={`max-w-256.5 h-15.5 bg-[#F3F4F64D] text-white py-4 pl-1 lg:pl-7
                    text-[20px] font-medium
                `}
            >
                <InputGroupInput 
                    placeholder="Search Shipments, Orders, Or Tracking IDs..." 
                    className="placeholder:text-[20px] placeholder:text-[#FFFFFF80]"
                />
                <InputGroupAddon align="inline-start">
                    <Search className="size-7 text-[#FFFFFF80]"/>
                </InputGroupAddon>
            </InputGroup>
        </div>

        {/* Cards */}
        <div className="w-full max-w-360 mx-auto overflow-x-auto">
            <div
                className={`relative w-full grid gap-6.5
                    grid-cols-4 min-w-305
                `}
            >
                <div
                    className={`bg-[#0E1A39] flex flex-col gap-4.75 rounded-[12px]
                        pt-6 pb-7.25 px-7
                    `}
                >
                    <div className="bg-[#3B82F633] w-14.5 h-14.5 rounded-[12px] grid place-content-center">
                        <Image 
                            src={TruckWhite}
                            alt="Truck White Icon"
                        />
                    </div>
                    
                    <div className="flex flex-col gap-2.25">
                        <h4
                            className="text-subtext text-[24px] font-medium"
                        >
                            Total Shipments
                        </h4>
                        <p
                            className="text-white text-[24px] font-semibold"
                        >
                            30
                        </p>
                    </div>
                </div>

                <div
                    className={`bg-[#0E1A39] flex flex-col gap-4.75 rounded-[12px]
                        pt-6 pb-7.25 px-7
                    `}
                >
                    <div className="bg-[#3B82F633] w-14.5 h-14.5 rounded-[12px] grid place-content-center">
                        <Image 
                            src={DeliveryBox}
                            alt="Delivery Box Icon"
                        />
                    </div>
                    
                    <div className="flex flex-col gap-2.25">
                        <h4
                            className="text-subtext text-[24px] font-medium"
                        >
                            Active Deliveries
                        </h4>
                        <p
                            className="text-white text-[24px] font-semibold"
                        >
                            2
                        </p>
                    </div>
                </div>

                <div
                    className={`bg-[#0E1A39] flex flex-col gap-4.75 rounded-[12px]
                        pt-6 pb-7.25 px-7
                    `}
                >
                    <div className="bg-[#3B82F633] w-14.5 h-14.5 rounded-[12px] grid place-content-center">
                        <Image 
                            src={DeliverWhite}
                            alt="Delivered White Icon"
                        />
                    </div>
                    
                    <div className="flex flex-col gap-2.25">
                        <h4
                            className="text-subtext text-[24px] font-medium"
                        >
                            Delivered
                        </h4>
                        <p
                            className="text-white text-[24px] font-semibold"
                        >
                            23
                        </p>
                    </div>
                </div>
                <div
                    className={`bg-[#0E1A39] flex flex-col gap-4.75 rounded-[12px]
                        pt-6 pb-7.25 px-7
                    `}
                >
                    <div className="bg-[#3B82F633] w-14.5 h-14.5 rounded-[12px] grid place-content-center">
                        <Image 
                            src={Cancelled}
                            alt="Cancelled Icon"
                        />
                    </div>
                    
                    <div className="flex flex-col gap-2.25">
                        <h4
                            className="text-subtext text-[24px] font-medium"
                        >
                            Cancelled
                        </h4>
                        <p
                            className="text-white text-[24px] font-semibold"
                        >
                            5
                        </p>
                    </div>
                </div>
            

            </div>
        </div>

        {/* Table Section */}
        <div className="w-full max-w-360 mx-auto flex flex-col gap-5 md:gap-9.5">
            <h2 className="text-white text-[28px] font-semibold">
              Recent Shipments      
            </h2>

            <Table className="border-separate border-spacing-0 min-w-305">
                <TableHeader>
                    <TableRow 
                        className={`bg-[#FFFFFF26] rounded-t-[24px] border-none
                            py-7 h-19.5 
                        `}
                    >
                        <TableHead className={`text-white text-[18px] font-semibold first:rounded-tl-[24px]
                            pl-10.5
                        `}
                        >
                            SHIPMENT ID
                        </TableHead>
                        <TableHead className="text-white text-[18px] font-semibold">
                            PICKUP LOCATION</TableHead>
                        <TableHead className="text-white text-[18px] font-semibold">
                            DESTINATION
                        </TableHead>
                        <TableHead className="text-white text-[18px] font-semibold">
                            STATUS
                        </TableHead>
                        <TableHead className="text-white text-[18px] font-semibold">
                            DELIVERY DATE
                        </TableHead>
                        <TableHead 
                        className={`text-white text-[18px] font-semibold last:rounded-tr-[24px]
                        `}
                        >
                            ACTION
                        </TableHead>                        
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow className="hover:bg-transparent">
                        <TableCell 
                            className={`text-white text-[14px] font-semibold pl-10.5 py-4`}
                        >
                            #LP-395069
                        </TableCell>
                        <TableCell 
                            className={`text-[#FFFFFF99] text-[14px] font-medium py-4
                            `}
                        >
                            <div className="flex flex-row gap-2.5">
                                <MapPin size={18} />
                                ABUJA
                            </div>
                        </TableCell>
                        <TableCell 
                            className={`text-[#FFFFFF99] text-[14px] font-medium py-4
                            `}
                        >
                            <div className="flex flex-row gap-2.5">
                                <MapPin size={18} />
                                LAGOS
                            </div>
                        </TableCell>
                        <TableCell 
                            className={`text-[#3B82F6] text-[14px] font-medium py-4
                            `}
                        >
                            <div 
                                className={`flex flex-row items-center gap-2.5 bg-[#3B82F61A] py-0.5 
                                    px-2.5 rounded-[12px] w-29.25
                                `}
                            >
                                <div className="bg-[#3B82F6] w-3 h-3 rounded-full"></div>
                                DELIVERED
                            </div>
                        </TableCell>
                        <TableCell 
                            className={`text-[#FFFFFF99] text-[14px] font-medium py-4
                            `}
                        >
                            Feb 8, 2026
                        </TableCell>
                        <TableCell 
                            className={`text-[#3B82F6] text-[14px] font-medium py-4
                            `}
                        >
                            <Link 
                                href="/"
                            >
                                VIEW DETAILS
                            </Link>
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>

        </div>

    </div>
  )
}

export default ClientDashboard