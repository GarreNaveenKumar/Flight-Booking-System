// src/components/hotelbooking/HotelPaymentForm.jsx
import { useState } from "react";

const inputClass = `w-full border border-gray-200
  rounded-xl px-4 py-3 text-sm text-gray-700
  focus:outline-none focus:ring-2 focus:ring-sky-400
  focus:border-transparent transition-all
  placeholder:text-gray-300`;

const labelClass =
  "block text-sm font-medium text-gray-600 mb-1.5";

const errorClass =
  "text-red-400 text-xs mt-1.5 flex items-center gap-1";

function CardPreview({ cardNumber, cardHolder, expiry }) {
  const formatCard = (num) => {
    const clean  = num.replace(/\s/g, "");
    const groups = clean.match(/.{1,4}/g) || [];
    return groups.join(" ").padEnd(19, "•").slice(0, 19);
  };

  return (
    <div
      className="relative w-full h-44 rounded-2xl p-6
        mb-6 overflow-hidden select-none"
      style={{
        background:
          "linear-gradient(135deg, #0ea5e9, #1d4ed8)",
      }}>
      <div className="absolute -top-8 -right-8 w-40 h-40
        rounded-full bg-white/10" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48
        rounded-full bg-white/10" />

      <div className="relative z-10 h-full flex flex-col
        justify-between">
        <div className="flex justify-between items-center">
          <span className="text-white/80 text-sm font-medium">
            TravelEase Card
          </span>
          <span className="text-white text-xl font-bold">
            VISA
          </span>
        </div>
        <div className="w-10 h-7 bg-yellow-300/80
          rounded-md" />
        <div className="text-white font-mono text-lg
          tracking-widest">
          {formatCard(cardNumber)}
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-white/60 text-xs mb-0.5">
              Card Holder
            </p>
            <p className="text-white font-medium text-sm
              uppercase tracking-wide">
              {cardHolder || "YOUR NAME"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-xs mb-0.5">
              Expires
            </p>
            <p className="text-white font-medium text-sm">
              {expiry || "MM/YY"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HotelPaymentForm({
  register,
  errors,
  watch,
}) {
  const [payMethod, setPayMethod] = useState("card");
  const [showCVV,   setShowCVV]   = useState(false);

  const cardNumber = watch("hotelCardNumber")  || "";
  const cardHolder = watch("hotelCardHolder")  || "";
  const expiry     = watch("hotelExpiry")      || "";

  const formatCardNumber = (e) => {
    let val = e.target.value
      .replace(/\D/g, "").slice(0, 16);
    val = val.match(/.{1,4}/g)?.join(" ") || val;
    e.target.value = val;
  };

  const formatExpiry = (e) => {
    let val = e.target.value
      .replace(/\D/g, "").slice(0, 4);
    if (val.length > 2)
      val = val.slice(0, 2) + "/" + val.slice(2);
    e.target.value = val;
  };

  return (
    <div className="bg-white rounded-2xl border
      border-gray-100 shadow-sm p-6 mb-5">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-purple-50
          flex items-center justify-center text-xl">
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
      </div>

      {/* Payment Method Tabs */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { id: "card", label: "Card",        icon: "💳" },
          { id: "upi",  label: "UPI",         icon: "📱" },
          { id: "nb",   label: "Net Banking", icon: "🏦" },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setPayMethod(m.id)}
            className={`flex flex-col items-center gap-1
              py-3 px-2 rounded-xl border text-xs
              font-medium transition-all
              ${payMethod === m.id
                ? "border-sky-500 bg-sky-50 text-sky-600"
                : "border-gray-200 text-gray-400"
              }`}>
            <span className="text-xl">{m.icon}</span>
            {m.label}
          </button>
        ))}
      </div>

      {/* Card Payment */}
      {payMethod === "card" && (
        <div>
          <CardPreview
            cardNumber={cardNumber}
            cardHolder={cardHolder}
            expiry={expiry}
          />

          <div className="mb-4">
            <label className={labelClass}>Card Number</label>
            <input
              {...register("hotelCardNumber", {
                required: "Card number is required",
                minLength: {
                  value:   19,
                  message: "Enter 16-digit number",
                },
              })}
              onInput={formatCardNumber}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              className={inputClass}
            />
            {errors.hotelCardNumber && (
              <p className={errorClass}>
                ⚠ {errors.hotelCardNumber.message}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label className={labelClass}>
              Card Holder Name
            </label>
            <input
              {...register("hotelCardHolder", {
                required: "Name is required",
              })}
              placeholder="John Doe"
              className={inputClass}
            />
            {errors.hotelCardHolder && (
              <p className={errorClass}>
                ⚠ {errors.hotelCardHolder.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className={labelClass}>
                Expiry Date
              </label>
              <input
                {...register("hotelExpiry", {
                  required: "Required",
                  pattern: {
                    value:
                      /^(0[1-9]|1[0-2])\/([0-9]{2})$/,
                    message: "Format: MM/YY",
                  },
                })}
                onInput={formatExpiry}
                placeholder="MM/YY"
                maxLength={5}
                className={inputClass}
              />
              {errors.hotelExpiry && (
                <p className={errorClass}>
                  ⚠ {errors.hotelExpiry.message}
                </p>
              )}
            </div>
            <div>
              <label className={labelClass}>CVV</label>
              <div className="relative">
                <input
                  {...register("hotelCvv", {
                    required: "CVV required",
                    minLength: {
                      value:   3,
                      message: "Min 3 digits",
                    },
                  })}
                  type={showCVV ? "text" : "password"}
                  placeholder="•••"
                  maxLength={4}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowCVV(!showCVV)}
                  className="absolute right-3 top-1/2
                    -translate-y-1/2 text-gray-400 text-sm">
                  {showCVV ? "🙈" : "👁"}
                </button>
              </div>
              {errors.hotelCvv && (
                <p className={errorClass}>
                  ⚠ {errors.hotelCvv.message}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* UPI */}
      {payMethod === "upi" && (
        <div>
          <label className={labelClass}>UPI ID</label>
          <input
            {...register("hotelUpiId", {
              required: "UPI ID required",
            })}
            placeholder="yourname@upi"
            className={inputClass}
          />
          <div className="flex gap-3 mt-3 flex-wrap">
            {["GPay", "PhonePe", "Paytm", "BHIM"].map(
              (app) => (
                <button key={app} type="button"
                  className="border border-gray-200
                    rounded-xl px-4 py-2 text-sm
                    text-gray-600 hover:border-sky-400">
                  {app}
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* Net Banking */}
      {payMethod === "nb" && (
        <div>
          <label className={labelClass}>Select Bank</label>
          <div className="grid grid-cols-2 gap-3">
            {["SBI","HDFC","ICICI","Axis",
              "Kotak","PNB"].map((bank) => (
              <label key={bank}
                className="flex items-center gap-2
                  border border-gray-200 rounded-xl
                  px-4 py-3 cursor-pointer
                  hover:border-sky-400 transition-all">
                <input
                  type="radio"
                  value={bank}
                  {...register("hotelBank")}
                  className="accent-sky-500"
                />
                <span className="text-sm text-gray-600">
                  {bank}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Security */}
      <div className="mt-6 bg-green-50 border
        border-green-100 rounded-xl px-4 py-3
        flex items-center gap-3">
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