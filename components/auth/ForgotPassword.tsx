"use client"
import Link from "next/link";
import { InputField } from "../ui/InputField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormData, loginSchema } from "@/lib/validations/login";
import Button from "../ui/AuthButton";


export default function ForgotPassword() {
    const{
      register,
      handleSubmit,
      formState: { errors }
    } = useForm<LoginFormData>({
      resolver: zodResolver(loginSchema)
  
    })
    const onSubmit = (data: LoginFormData) => {
    console.log(data)
    }
  return (
    <div className="max-w-md mx-auto mt-10 px-4 pb-20">
      <h1 className="text-3xl font-bold text-gray-800">Forgot Password?</h1>
      <p className="text-xs mb-3">We&apos;ll send you an Email to reset your password</p>
      <form onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 mt-6">
      <InputField label="Email address" type="email" name="email"  register={register}
        error={errors.email}  />
        <Button label="Create Account" type="submit" variant="forgot" fullWidth />
      {/* <button className="w-full bg-accent-color text-white-color py-2 rounded font-medium hover:bg-orange-600 transition mt-6 cursor-pointer">Reset Password</button> */}
      <Link href="./login" className="underline block text-center mt-2 font-medium text-md">BACK TO LOGIN</Link>
      </form>
    </div>
  );
}
