"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function PaymentPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isValid },
  } = useForm({ mode: "onChange" });

  const [transactions, setTransactions] = useState([]);

  const paymentType = watch("paymentType");

  const onSubmit = (data) => {
    const newTransaction = {
      id: transactions.length + 1,
      type: data.paymentType,
      bankName: data.bankName || "-",
      reference:
        data.paymentType === "Online"
          ? data.transactionId
          : data.paymentType === "Bank"
          ? data.accountNumber
          : "Cash Payment",
    };

    setTransactions([...transactions, newTransaction]);

    toast.success("Payment Submitted Successfully 💳");
    reset();
  };

  return (
    <div className="min-h-screen bg-liner-to-br from-blue-100 to-indigo-200 flex items-center justify-center p-4 text-black">
      
      {/* main ontainer */}
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 items-center lg:items-start justify-center">

        {/* paymet form*/}
        <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">
          
         
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => router.push("/")}
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              ← Back
            </button>

            <h2 className="text-2xl font-bold">
              Payment Details
            </h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <div>
              <label className="block text-sm font-medium">
                Select Payment Type
              </label>
              <select
                {...register("paymentType", { required: true })}
                className="w-full mt-1 border rounded-lg p-2"
              >
                <option value="">Choose Option</option>
                <option value="Cash">Cash</option>
                <option value="Bank">Bank</option>
                <option value="Online">Online</option>
              </select>
            </div>
            {paymentType === "Bank" && (
              <>
                <div>
                  <label className="block text-sm font-medium">
                    Select Bank
                  </label>
                  <select
                    {...register("bankName", { required: true })}
                    className="w-full mt-1 border rounded-lg p-2"
                  >
                    <option value="">Choose Bank</option>
                    <option value="BRAC Bank">BRAC Bank</option>
                    <option value="Dutch-Bangla Bank">
                      Dutch-Bangla Bank
                    </option>
                    <option value="Islami Bank Bangladesh">
                      Islami Bank Bangladesh
                    </option>
                    <option value="Sonali Bank">Sonali Bank</option>
                    <option value="Eastern Bank Limited">
                      Eastern Bank Limited (EBL)
                    </option>
                    <option value="City Bank">City Bank</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium">
                    Bank Account Number
                  </label>
                  <input
                    type="text"
                    {...register("accountNumber", { required: true })}
                    className="w-full mt-1 border rounded-lg p-2"
                  />
                </div>
              </>
            )}
            {paymentType === "Online" && (
              <div>
                <label className="block text-sm font-medium">
                  Transaction ID
                </label>
                <input
                  type="text"
                  {...register("transactionId", { required: true })}
                  className="w-full mt-1 border rounded-lg p-2"
                />
              </div>
            )}

            {/* btn */}
            <button
              type="submit"
              disabled={!isValid}
              className={`w-full py-2 rounded-xl transition ${
                isValid
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-400 text-white cursor-not-allowed"
              }`}
            >
              Submit Payment
            </button>
          </form>
        </div>

        {/* right side tn */}
        <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">
          <h3 className="text-xl font-bold mb-6 text-center">
            Transaction History
          </h3>

          {transactions.length === 0 ? (
            <p className="text-gray-500 text-center">
              No transactions yet.
            </p>
          ) : (
            transactions.map((item) => (
              <div
                key={item.id}
                className="border-b py-3 text-sm space-y-1"
              >
                <div className="flex justify-between">
                  <span className="font-semibold">Serial:</span>
                  <span>#{item.id}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-semibold">Type:</span>
                  <span>{item.type}</span>
                </div>

                {item.type === "Bank" && (
                  <div className="flex justify-between">
                    <span className="font-semibold">Bank:</span>
                    <span>{item.bankName}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="font-semibold">Reference:</span>
                  <span>{item.reference}</span>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}