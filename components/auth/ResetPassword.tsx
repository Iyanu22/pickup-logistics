"use client";
import Link from "next/link";
import { InputField } from "@/components/ui/InputField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupFormData } from "@/lib/validations/signup";
import  Button from "../ui/AuthButton";

export default function ResetPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

   const onSubmit = (data: SignupFormData) => {
    console.log("submitted data", data); //api immoortation later
  };
  console.log("form error", errors);
   return (
    <div className="min-h-screen bg-white">
      {/* <Navbar /> */}
      <div className="max-w-md mx-auto mt-10 px-4 pb-20">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 text-center">Reset Password</h1>
        <p className="text-base text-gray-500 mt-1 text-center">
          Enter your new password
        </p>
        <form  onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 mt-6">
        <InputField
            label="Enter password"
            type="password"
            name="password"
            register={register}
            error={errors.password}
          />
          <InputField
            label="Confirm password"
            type="password"
            name="confirmPassword"
            register={register}
            error={errors.confirmPassword}
          />
           <Button label="Confirm" type="submit" variant="forgot" fullWidth />
           <Link href="./login" className="underline block text-center mt-2 font-medium text-md">BACK TO LOGIN</Link>
           </form>
        </div>
        </div>
  )}