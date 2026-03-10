import Image from "next/image";
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-4 border-b">
      <div className="flex items-center gap-2">
        <span className="text-xl">
          <Image
            src="/images/logo.png"
            alt="LogisticsPro_logo"
            width={120}
            height={40}
          />
        </span>
      </div>
      <div className="flex gap-6 text-sm text-gray-600">
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">Track Shipment</a>
        <a href="#">Pricing</a>
        <a href="#">About</a>
      </div>
      <div className="flex-gap-3">
        <button className="border border-gray-400 px-4 py-1 rounded text-sm">
          Log in
        </button>
        <button className="bg-orange-500 text-white px-4 py-1 rounded text-sm">
          Sign Up
        </button>
      </div>
    </nav>
  );
}
