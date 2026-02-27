"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

export default function PaymentForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  const paymentType = watch("paymentType");

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Payment Submitted Successfully!");
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Payment Form
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Customer Name */}
          <div>
            <label className="block text-sm font-medium">Customer Name</label>
            <input
              type="text"
              {...register("customerName", { required: "Name is required" })}
              className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            />
            {errors.customerName && (
              <p className="text-red-500 text-sm">
                {errors.customerName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
              className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium">Phone</label>
            <input
              type="tel"
              {...register("phone", { required: "Phone is required" })}
              className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone.message}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium">Amount</label>
            <input
              type="number"
              step="0.01"
              {...register("amount", {
                required: "Amount is required",
                min: {
                  value: 1,
                  message: "Amount must be greater than 0",
                },
              })}
              className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            />
            {errors.amount && (
              <p className="text-red-500 text-sm">{errors.amount.message}</p>
            )}
          </div>

          {/* Payment Type */}
          <div>
            <label className="block text-sm font-medium">Payment Type</label>
            <select
              {...register("paymentType", {
                required: "Select payment type",
              })}
              className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select</option>
              <option value="Cash">Cash</option>
              <option value="Bank">Bank</option>
              <option value="Online">Online</option>
            </select>
            {errors.paymentType && (
              <p className="text-red-500 text-sm">
                {errors.paymentType.message}
              </p>
            )}
          </div>

          {/* Conditional Field - Bank */}
          {paymentType === "Bank" && (
            <div>
              <label className="block text-sm font-medium">Bank Name</label>
              <input
                type="text"
                {...register("bankName", {
                  required: "Bank Name is required",
                })}
                className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              />
              {errors.bankName && (
                <p className="text-red-500 text-sm">
                  {errors.bankName.message}
                </p>
              )}
            </div>
          )}

          {/* Conditional Field - Online */}
          {paymentType === "Online" && (
            <>
              <div>
                <label className="block text-sm font-medium">
                  Transaction ID
                </label>
                <input
                  type="text"
                  defaultValue="TXN123456"
                  {...register("transactionId", {
                    required: "Transaction ID is required",
                  })}
                  className="mt-1 w-full border rounded-lg p-2 bg-gray-100"
                  readOnly
                />
                {errors.transactionId && (
                  <p className="text-red-500 text-sm">
                    {errors.transactionId.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Submit Payment
          </button>
        </form>
      </div>
    </div>
  );
}