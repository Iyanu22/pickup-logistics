import {
  UseFormRegister,
  FieldError,
  FieldValues,
  Path,
} from "react-hook-form";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
interface InputFieldProps<T extends FieldValues> {
  label: string;
  type?: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  error?: FieldError;
}
export function InputField<T extends FieldValues>({
  label,
  type = "text",
  name,
  register,
  error,
}: InputFieldProps<T>) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="flex flex-col gap-1">
      <label className="text-md font-bold text-gray-700">{label}</label>
      <div className="relative w-full">
        <input
          type={isPassword ? (showPassword ? "text" : "password") : type}
          {...register(name)}
          className="border-2 border-black rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-color w-full"
        />
        {/* password icon toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 translate-y-0.5 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <Eye size={16}/>:<EyeOff size={16}/>}
          </button>
        )}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
}
