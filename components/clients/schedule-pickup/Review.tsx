"use client";

import { UseFormReturn } from "react-hook-form";
import { MapPin, Package, Clock, User, Phone, Truck, Timer, AlertCircle } from "lucide-react";
import { ShipmentFormData } from "./Steps";

interface ReviewProps {
  form: UseFormReturn<ShipmentFormData>;
}

const ReviewRow = ({
  label,
  value,
}: {
  label: string;
  value: string | number | undefined;
}) => (
  <div className="flex flex-col gap-0.5 py-3 border-b border-white/10 last:border-none">
    <p className="text-white/50 text-xs font-medium uppercase tracking-widest">{label}</p>
    <p className="text-white text-[15px] font-medium">{value || "—"}</p>
  </div>
);

const SectionCard = ({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="rounded-2xl bg-white/5 border border-white/10 px-5 py-4 space-y-1">
    <div className="flex items-center gap-2 mb-2">
      <span className="text-accent-color">{icon}</span>
      <p className="text-white/70 text-xs font-semibold uppercase tracking-widest">{title}</p>
    </div>
    {children}
  </div>
);

const Review = ({ form }: ReviewProps) => {
  const data = form.getValues();

  const deliveryFee = 3000;
  const distanceFee = 500;
  const serviceCharge = 200;
  const total = deliveryFee + distanceFee + serviceCharge;

  const formatCurrency = (amount: number) =>
    `₦${amount.toLocaleString("en-US")}`;

  return (
    <div className="space-y-4 pb-4">
      {/* Pickup & Drop-off */}
      <SectionCard title="Delivery Route" icon={<MapPin size={16} />}>
        <ReviewRow label="Pickup Address" value={data.pickupAddress} />
        <ReviewRow label="Drop-off Address" value={data.dropoffAddress} />
      </SectionCard>

      {/* Schedule */}
      <SectionCard title="Schedule" icon={<Clock size={16} />}>
        <ReviewRow
          label="Pickup Date & Time"
          value={
            data.date && data.timeWindow
              ? `${data.date} · ${data.timeWindow}`
              : data.date || data.timeWindow
          }
        />
      </SectionCard>

      {/* Recipient */}
      <SectionCard title="Recipient" icon={<User size={16} />}>
        <ReviewRow label="Recipient Name" value={data.recipientName} />
        <ReviewRow label="Recipient Phone" value={data.phone} />
      </SectionCard>

      {/* Package Details */}
      <SectionCard title="Package Details" icon={<Package size={16} />}>
        <ReviewRow label="Package Type" value={data.packageType} />
        <ReviewRow label="Weight" value={data.weight ? `${data.weight}kg` : undefined} />
        <ReviewRow label="Quantity" value={data.quantity} />
        {data.specialInstructions && (
          <ReviewRow label="Special Instructions" value={data.specialInstructions} />
        )}
      </SectionCard>

      {/* Vehicle & Time */}
      <SectionCard title="Delivery Info" icon={<Truck size={16} />}>
        <ReviewRow label="Vehicle Type" value="Motor Bike" />
        <ReviewRow label="Estimated Delivery Time" value="1–3 hours" />
      </SectionCard>

      {/* Pricing Summary */}
      <div className="rounded-2xl bg-white/5 border border-white/10 px-5 py-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-accent-color">
            <Timer size={16} />
          </span>
          <p className="text-white/70 text-xs font-semibold uppercase tracking-widest">
            Pricing Summary
          </p>
        </div>

        <div className="space-y-2">
          {[
            { label: "Subtotal", amount: deliveryFee },
            { label: "Distance Fee", amount: distanceFee },
            { label: "Service Charge", amount: serviceCharge },
          ].map(({ label, amount }) => (
            <div key={label} className="flex justify-between items-center">
              <p className="text-white/60 text-sm">{label}</p>
              <p className="text-white/80 text-sm">{formatCurrency(amount)}</p>
            </div>
          ))}

          <div className="border-t border-white/15 pt-3 mt-2 flex justify-between items-center">
            <p className="text-white font-semibold text-base">Total Amount</p>
            <p className="text-accent-color font-bold text-lg">{formatCurrency(total)}</p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 px-1">
        <AlertCircle size={14} className="text-white/30 mt-0.5 shrink-0" />
        <p className="text-white/30 text-xs leading-relaxed">
          Note: Final price may vary slightly based on traffic or route adjustments.
        </p>
      </div>
    </div>
  );
};

export default Review;
