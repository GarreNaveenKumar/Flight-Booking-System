// src/components/booking/PaymentForm.jsx
import { useState } from "react";

const inputClass = `w-full border border-gray-200 rounded-xl px-4 py-3
  text-sm text-gray-700 focus:outline-none focus:ring-2
  focus:ring-sky-400 focus:border-transparent transition-all
  placeholder:text-gray-300`;

const labelClass = "block text-sm font-medium text-gray-600 mb-1.5";
const errorClass = "text-red-400 text-xs mt-1 flex items-center gap-1";

function CardPreview({ cardNumber, cardHolder, expiry, cardType }) {
  const formatCard = (num) => {
    const clean = num.replace(/\s/g, "");
    const groups = clean.match(/.{1,4}/g) || [];
    return groups.join(" ").padEnd(19, "•").slice(0, 19);
  };

  return (
    <div className="relative w-full h-44 rounded-2xl p-6 mb-6
      overflow-hidden select-none"
      style={{
        background: "linear-gradient(135deg, #0ea5e9 0%, #1d4ed8 100%)"
      }}>

      {/* Background circles */}
      <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full
        bg-white/10" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full
        bg-white/10" />

      {/* Card content */}
      <div className="relative z-10 h-full flex flex-col justify-between">

        <div className="flex justify-between items-center">
          <span className="text-white/80 text-sm font-medium">
            TravelEase Card
          </span>
          <span className="text-white text-2xl">
            {cardType === "visa" ? "VISA"
              : cardType === "master" ? "MC"
              : cardType === "amex" ? "AMEX"
              : "💳"}
          </span>
        </div>

        {/* Chip */}
        <div className="w-10 h-7 bg-yellow-300/80 rounded-md" />

        {/* Card Number */}
        <div className="text-white font-mono text-lg tracking-widest">
          {formatCard(cardNumber)}
        </div>

        <div className="flex justify-between items-end">
          <div>
            <p className="text-white/60 text-xs mb-0.5">Card Holder</p>
            <p className="text-white font-medium text-sm uppercase
              tracking-wide">
              {cardHolder || "YOUR NAME"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-xs mb-0.5">Expires</p>
            <p className="text-white font-medium text-sm">
              {expiry || "MM/YY"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PaymentForm({ register, errors, watch }) {
  const [payMethod, setPayMethod] = useState("card");

  const cardNumber  = watch("cardNumber")  || "";
  const cardHolder  = watch("cardHolder")  || "";
  const expiry      = watch("expiry")      || "";

  const getCardType = (num) => {
    if (num.startsWith("4"))  return "visa";
    if (num.startsWith("5"))  return "master";
    if (num.startsWith("37")) return "amex";
    return "other";
  };

  const formatCardNumber = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 16);
    val = val.match(/.{1,4}/g)?.join(" ") || val;
    e.target.value = val;
  };

  const formatExpiry = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (val.length > 2) val = val.slice(0, 2) + "/" + val.slice(2);
    e.target.value = val;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm p-6 mb-5">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-purple-50 flex
          items-center justify-center text-xl">
          💳
        </div>
        <div>
          <h2 className="font-bold text-gray-800 text-lg">
            Payment Details
          </h2>
          <p className="text-gray-400 text-sm">
            Secure 256-bit encrypted payment
          </p>
        </div>
        <div className="ml-auto flex gap-1">
          {["🔒", "💳", "🏦"].map((icon, i) => (
            <span key={i}
              className="text-lg">{icon}</span>
          ))}
        </div>
      </div>

      {/* Payment Method Tabs */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { id: "card",  label: "Credit/Debit Card", icon: "💳" },
          { id: "upi",   label: "UPI",               icon: "📱" },
          { id: "netbanking", label: "Net Banking",  icon: "🏦" },
        ].map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => setPayMethod(method.id)}
            className={`flex flex-col items-center gap-1 py-3 px-2
              rounded-xl border text-xs font-medium transition-all
              ${payMethod === method.id
                ? "border-sky-500 bg-sky-50 text-sky-600"
                : "border-gray-200 text-gray-400 hover:border-gray-300"
              }`}
          >
            <span className="text-xl">{method.icon}</span>
            {method.label}
          </button>
        ))}
      </div>

      {/* Card Payment */}
      {payMethod === "card" && (
        <div>
          {/* Live Card Preview */}
          <CardPreview
            cardNumber={cardNumber}
            cardHolder={cardHolder}
            expiry={expiry}
            cardType={getCardType(cardNumber.replace(/\s/g, ""))}
          />

          {/* Card Number */}
          <div className="mb-4">
            <label className={labelClass}>Card Number</label>
            <input
              {...register("cardNumber", {
                required: "Card number is required",
                minLength: { value: 19, message: "Enter 16-digit number" },
              })}
              onInput={formatCardNumber}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              className={inputClass}
            />
            {errors.cardNumber && (
              <p className={errorClass}>⚠ {errors.cardNumber.message}</p>
            )}
          </div>

          {/* Card Holder */}
          <div className="mb-4">
            <label className={labelClass}>Card Holder Name</label>
            <input
              {...register("cardHolder", {
                required: "Name is required",
              })}
              placeholder="John Doe"
              className={inputClass}
            />
            {errors.cardHolder && (
              <p className={errorClass}>⚠ {errors.cardHolder.message}</p>
            )}
          </div>

          {/* Expiry & CVV */}
          <div className="grid grid-cols-2 gap-4 mb-4">

            <div>
              <label className={labelClass}>Expiry Date</label>
              <input
                {...register("expiry", {
                  required: "Expiry required",
                  pattern: {
                    value: /^(0[1-9]|1[0-2])\/([0-9]{2})$/,
                    message: "Format: MM/YY",
                  },
                })}
                onInput={formatExpiry}
                placeholder="MM/YY"
                maxLength={5}
                className={inputClass}
              />
              {errors.expiry && (
                <p className={errorClass}>⚠ {errors.expiry.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>CVV</label>
              <input
                {...register("cvv", {
                  required: "CVV required",
                  minLength: { value: 3, message: "Enter 3 or 4 digits" },
                  maxLength: { value: 4, message: "Max 4 digits" },
                })}
                type="password"
                placeholder="•••"
                maxLength={4}
                className={inputClass}
              />
              {errors.cvv && (
                <p className={errorClass}>⚠ {errors.cvv.message}</p>
              )}
            </div>
          </div>

          {/* Save Card */}
          <label className="flex items-center gap-2 cursor-pointer
            text-sm text-gray-600">
            <input type="checkbox"
              {...register("saveCard")}
              className="accent-sky-500 w-4 h-4"
            />
            Save this card for future bookings
          </label>
        </div>
      )}

      {/* UPI Payment */}
      {payMethod === "upi" && (
        <div>
          <label className={labelClass}>UPI ID</label>
          <input
            {...register("upiId", {
              required: "UPI ID required",
              pattern: {
                value: /^[\w.-]+@[\w.-]+$/,
                message: "Enter valid UPI ID (e.g. name@upi)",
              },
            })}
            placeholder="yourname@upi"
            className={inputClass}
          />
          {errors.upiId && (
            <p className={errorClass}>⚠ {errors.upiId.message}</p>
          )}

          <div className="mt-4 flex gap-3 flex-wrap">
            {["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => (
              <button key={app} type="button"
                className="border border-gray-200 rounded-xl px-4 py-2
                  text-sm text-gray-600 hover:border-sky-400
                  hover:text-sky-500 transition-all">
                {app}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Net Banking */}
      {payMethod === "netbanking" && (
        <div>
          <label className={labelClass}>Select Your Bank</label>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {["SBI", "HDFC", "ICICI", "Axis",
              "Kotak", "PNB", "BOB", "Yes Bank"].map((bank) => (
              <label key={bank}
                className="flex items-center gap-2 border border-gray-200
                  rounded-xl px-4 py-3 cursor-pointer
                  hover:border-sky-400 transition-all">
                <input
                  type="radio"
                  value={bank}
                  {...register("bank")}
                  className="accent-sky-500"
                />
                <span className="text-sm text-gray-600">{bank}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Security Badge */}
      <div className="mt-6 bg-green-50 border border-green-100
        rounded-xl px-4 py-3 flex items-center gap-3">
        <span className="text-2xl">🔒</span>
        <div>
          <p className="text-green-700 font-medium text-sm">
            100% Secure Payment
          </p>
          <p className="text-green-500 text-xs">
            Your payment info is encrypted and never stored
          </p>
        </div>
      </div>
    </div>
  );
}