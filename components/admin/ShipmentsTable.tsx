"use client";
import CardHeader from "./CardHeader";
import { List } from "lucide-react";
import {
  shipments,
  statusStyles,
  actionStyles,
} from "@/lib/constants/shipments";

export default function ShipmentsTable() {
  return (
    <div className="overflow-hidden mt-3">
      {/* Title */}
      <div className="bg-white px-4 py-2">
        <CardHeader
          title="All Shipments"
          action="View All"
          icon={List}
          showChevron={true}
          buttonSize="text-gray-800 text-xs flex flex-row items-center gap-1 cursor-pointer font-semibold"
        />
      </div>

      {/* Table - desktop */}
      <div className="bg-statcard-color overflow-x-auto hidden md:block">
        <table className="w-full text-sm min-w-175">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left px-4 py-3 text-white font-medium">
                Shipment ID
              </th>
              <th className="text-left px-4 py-3 text-white font-medium">
                Sender
              </th>
              <th className="text-left px-4 py-3 text-white font-medium">
                Destination
              </th>
              <th className="text-left px-4 py-3 text-white font-medium">
                Driver
              </th>
              <th className="text-left px-4 py-3 text-white font-medium">
                Status
              </th>
              <th className="text-left px-4 py-3 text-white font-medium">
                Date
              </th>
              <th className="text-left px-4 py-3 text-white font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {shipments.map((shipment) => (
              <tr
                key={shipment.id}
                className="border-b border-white/10 hover:bg-white/5 transition"
              >
                <td className="px-4 py-4 text-white">{shipment.id}</td>
                <td className="px-4 py-4 text-white">{shipment.sender}</td>
                <td className="px-4 py-4 text-white">{shipment.destination}</td>
                <td className="px-4 py-4 text-white">
                  {shipment.driver || "-"}
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[shipment.status]}`}
                  >
                    {shipment.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-white">{shipment.date}</td>
                <td className="px-4 py-4">
                  <span
                    className={`text-xs font-medium ${actionStyles[shipment.action]}`}
                  >
                    {shipment.action}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards - shows on mobile only */}
      <div className="bg-statcard-color md:hidden">
        {shipments.map((shipment) => (
          <div
            key={shipment.id}
            className="border-b border-white/10 px-4 py-4 flex flex-col gap-2"
          >
            {/* Row 1 - ID and Action */}
            <div className="flex items-center justify-between">
              <p className="text-white text-xs font-bold">{shipment.id}</p>
              <span
                className={`text-xs font-medium ${actionStyles[shipment.action]}`}
              >
                {shipment.action}
              </span>
            </div>

            {/* Row 2 - Sender and Destination */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-xs">Sender</p>
                <p className="text-white text-xs">{shipment.sender}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs">Destination</p>
                <p className="text-white text-xs">{shipment.destination}</p>
              </div>
            </div>

            {/* Row 3 - Driver and Date */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-xs">Driver</p>
                <p className="text-white text-xs">{shipment.driver || "-"}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs">Date</p>
                <p className="text-white text-xs">{shipment.date}</p>
              </div>
            </div>

            {/* Row 4 - Status */}
            <div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[shipment.status]}`}
              >
                {shipment.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="bg-statcard-color flex items-center justify-between px-4 py-3 border-t border-white/10">
        <p className="text-gray-400 text-xs">Showing 4 of 100 - Shipments</p>

        {/* Pagination */}
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`w-7 h-7 rounded text-xs cursor-pointer
                ${
                  page === 1
                    ? "bg-accent-color text-white"
                    : "text-gray-400 hover:bg-white/10"
                }`}
            >
              {page}
            </button>
          ))}
          <button className="w-7 h-7 rounded text-xs text-gray-400 hover:bg-white/10 cursor-pointer">
            ...
          </button>
          <button className="w-7 h-7 rounded text-xs text-gray-400 hover:bg-white/10 cursor-pointer">
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
