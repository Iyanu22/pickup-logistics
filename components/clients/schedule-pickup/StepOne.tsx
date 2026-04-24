"use client";

import { Controller } from 'react-hook-form';
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
  FieldSet,
  FieldLegend,
} from '@/components/ui/field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/Input';
import { UseFormReturn } from 'react-hook-form';
import { ShipmentFormData } from './Steps';



const inputClass = "bg-transparent border-white/25 text-white placeholder:text-white/30 focus-visible:ring-accent-color py-7";

const StepOne = ({ form }: { form: UseFormReturn<ShipmentFormData> }) => {
  const { control } = form;

  return (
    <FieldSet>
      <FieldLegend className="text-white text-xl font-medium mb-4">Pick up details</FieldLegend>
      <FieldGroup className="space-y-4">

        <Controller name="pickupAddress" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Pick up address</FieldLabel>
            <Input {...field} id={field.name} aria-invalid={fieldState.invalid}
              placeholder="Enter pickup address" className={inputClass} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        <Controller name="dropoffAddress" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Drop-off address</FieldLabel>
            <Input {...field} id={field.name} aria-invalid={fieldState.invalid}
              placeholder="Enter drop-off address" className={inputClass} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        <Controller name="recipientName" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Recipient name</FieldLabel>
            <Input {...field} id={field.name} aria-invalid={fieldState.invalid}
              placeholder="Full name" className={inputClass} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        
        <Controller name="phone" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Recipient phone</FieldLabel>
            <Input {...field} id={field.name} aria-invalid={fieldState.invalid}
              placeholder="+234..." className={inputClass} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        <Controller name="date" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Pickup date</FieldLabel>
            <Input {...field} id={field.name} type="date" aria-invalid={fieldState.invalid}
              className={`bg-transparent border-white/25 text-white focus-visible:ring-accent-color 
                [&::-webkit-calendar-picker-indicator]:invert 
                [&::-webkit-calendar-picker-indicator]:opacity-70 
                [&::-webkit-calendar-picker-indicator]:cursor-pointer py-7`}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        <Controller name="timeWindow" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className="text-white/80">Vehicle type</FieldLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <SelectTrigger aria-invalid={fieldState.invalid} className={inputClass}>
                <SelectValue placeholder="Select Time window" />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1f2e] border-white/10 text-white">
                <SelectItem value="9am-10am">9am-10am</SelectItem>
                <SelectItem value="11am-12pm">11am-12pm</SelectItem>
                <SelectItem value="1pm-2pm">1pm-2pm</SelectItem>
                <SelectItem value="3pm-5pm">3pm-5pm</SelectItem>
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

       

      </FieldGroup>
    </FieldSet>
  )
}

export default StepOne