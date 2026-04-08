"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema, LoginFormData } from "@/lib/validations/login"
import { InputField } from "../ui/InputField";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation"
import Button from "../ui/AuthButton";
import { loginUser } from "@/lib/api/auth"

export default function LoginForm() {
  const router = useRouter()
  const [serverError, setServerError] = useState("")   
  const [isLoading, setIsLoading] = useState(false)
  const{
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)

  })
  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    setServerError("")

    try {
      const response = await loginUser(data)
      localStorage.setItem("token", response.token)
      router.push("/admin")
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Invalid email or password")
    } finally {
      setIsLoading(false)
    }
  }
  
    return (
    // Heading
    <div className="max-w-md mx-auto mt-10 px-4 pb-20">
      <h1 className="text-3xl font-bold text-gray-800">
        Log in to your account
      </h1>
      <p className="text-base text-gray-500 mt-1">
        Start managing your shipments more efficiently today.
      </p>
      {/* Form page*/}
      <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 mt-6"
        >
      <div className="flex flex-col gap-4 mt-6">
        <InputField label="Email address" type="email" name="email"
        register={register}
        error={errors.email}
        />
        <InputField label="Password" type="password"  name="password"
        register={register}
        error= {errors.password}
        />

        <Link
          href="/forgotpassword"
          className="text-sm text-accent-color hover:underline"
        >
          Forgot password
        </Link>

        {/* Double columns */}
        <div className="grid grid-cols-2 gap-4"></div>
      </div>
      {/* <button className="w-full bg-accent-color text-white-color py-3 rounded font-medium hover:bg-orange-600 transition cursor-pointer">
        Log In
      </button> */}
      <Button label="Log In" type="submit" variant="primary" fullWidth isLoading={isLoading}
  loadingText="Logging in..."/>

      {/* horizontal line */}
      <div className="flex items-center gap-3 text-xs text-gray-400  mt-6">
        <hr className="flex-1 border-accent-color" /> OR CONTINUE WITH{" "}
        <hr className="flex-1 border-accent-color" />
      </div>
      {/* button for google */}
      <button className="w-full border border-gray-300 py-2 flex items-center justify-center gap-2 text-sm hover:bg-gray-50 overflow-hidden mt-4 cursor-pointer">
        <Image
          src="https://www.google.com/favicon.ico"
          width={16}
          height={16}
          alt="google-icon"
          className="w-4 h-4"
        />
        Google
      </button>
      

      {/* link for login */}
      <p className="text-center text-sm mt-4">
        Don&apos;t have an account?{" "}
        <Link href="./signup" className=" text-accent-color">
          Sign up here
        </Link>
      </p>
      </form>
    </div>
  );
}
