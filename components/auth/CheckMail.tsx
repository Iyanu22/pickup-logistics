import Button from "../ui/AuthButton"
import Link from "next/link"
export default function CheckMail() {
   
        return(
             <div className="min-h-screen bg-white">
      {/* <Navbar /> */}
      <div className="max-w-md mx-auto mt-10 px-4 pb-20">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 text-center">Check mail</h1>
        <p className="text-base text-gray-500 mt-1 text-center">
          We&apos;ve sent an Email to the address
        </p>
        <p className="text-accent-color text-center">************lar@gmail.com</p>
            <Button label="Check Email" type="submit" variant="forgot" fullWidth />
            <Link href="./login" className="underline block text-center mt-2 font-medium text-md">BACK TO LOGIN</Link>
        </div>
        </div>
        )
    
}