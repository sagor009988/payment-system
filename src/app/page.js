"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to Payment 
        </h1>
        <p className="text-gray-600 mb-6">
          Click here to payment
        </p>

        <button
          onClick={() => router.push("/payment")}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition duration-200 w-full"
        >
          Make Payment
        </button>
      </div>
    </div>
  );
}