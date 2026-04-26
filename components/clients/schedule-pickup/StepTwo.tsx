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
import { Input } from '@/components/ui/Input';
import { UseFormReturn } from 'react-hook-form';
import { ShipmentFormData } from './Steps';

const inputClass = "bg-transparent border-white/25 text-white placeholder:text-white/30 focus-visible:ring-accent-color py-7";

const StepTwo = ({ form }: { form: UseFormReturn<ShipmentFormData> }) => {
  const { control } = form;
  return (
    <FieldSet>
      <FieldLegend className="text-white text-xl font-medium mb-4">Pick up details</FieldLegend>
      <FieldGroup className="space-y-4">

        <Controller name="packageType" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Package Type</FieldLabel>
            <Input {...field} id={field.name} aria-invalid={fieldState.invalid}
              placeholder="Enter package type" className={inputClass} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        <Controller name="weight" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Weight (kg)</FieldLabel>
            <Input 
      {...field}
      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}  // ✅ convert to number
      id={field.name} 
      type="number" 
      step="0.1"
      aria-invalid={fieldState.invalid} 
      placeholder="0.0" 
      className={inputClass} 
    />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        <Controller name="quantity" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Quantity</FieldLabel>
            <Input
      {...field}
      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}  // ✅ convert to integer
      id={field.name}
      type="number"
      step="1"
      aria-invalid={fieldState.invalid}
      placeholder="0"
      className={inputClass}
    />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        <Controller name="specialInstructions" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Special Instruction</FieldLabel>
            <Input {...field} id={field.name} aria-invalid={fieldState.invalid}
              placeholder="Add a note" className={inputClass} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />

        
        <Controller name="estimatedPrice" control={control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-white/80">Estimated Price ($)</FieldLabel>
            <Input {...field} id={field.name}
              aria-invalid={fieldState.invalid} placeholder="$0" className={inputClass} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )} />      

      </FieldGroup>
    </FieldSet>
  )
}

export default StepTwo