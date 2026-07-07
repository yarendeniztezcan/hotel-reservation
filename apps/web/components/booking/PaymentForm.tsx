"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { GooglePayButton } from "@google-pay/button-react";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY!);

export default function PaymentForm({ clientSecret, amount }: { clientSecret: string; amount: number }) {
  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <PaymentFormInner amount={amount} />
    </Elements>
  );
}

function PaymentFormInner({ amount }: { amount: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<"card" | "googlepay">("card");

  const handleCardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // Stripe return url olarak frontend alan adını bekler
        return_url: `${window.location.origin}/booking/confirmation`,
      },
    });

    if (error) {
      console.error(error);
    }
  };

  const handleGooglePay = async (paymentData: google.payments.api.PaymentData) => {
    const res = await fetch("/api/payments/confirm-google-pay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: paymentData.paymentMethodData.tokenizationData.token }),
    });
    const result = await res.json();
    
    if (result.success) {
      // Sayfayı sert yüklemek (window.location.href) yerine Next.js Router kullanılır
      router.push("/booking/confirmation");
    }
  };

  return (
    <div className="space-y-6">
      <div className="border rounded-xl p-6">
        <h4 className="font-semibold mb-4">Select Payment Method</h4>
        
        <label className="flex items-center p-4 border rounded-lg cursor-pointer mb-3">
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === "card"}
            onChange={() => setPaymentMethod("card")}
            className="mr-3"
          />
          <span className="flex-1">Credit / Debit Card</span>
          <div className="flex gap-2">
            <span className="text-2xl">💳</span>
          </div>
        </label>

        <label className="flex items-center p-4 border rounded-lg cursor-pointer">
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === "googlepay"}
            onChange={() => setPaymentMethod("googlepay")}
            className="mr-3"
          />
          <span className="flex-1">Google Pay</span>
          <span className="text-2xl">G</span>
        </label>
      </div>

      {paymentMethod === "card" && (
        <form onSubmit={handleCardSubmit} className="border rounded-xl p-6">
          <PaymentElement />
          <button
            type="submit"
            disabled={!stripe}
            className="w-full mt-6 py-3 bg-gold-500 text-navy-900 rounded-lg font-bold disabled:opacity-50"
          >
            Pay ${amount.toFixed(2)}
          </button>
        </form>
      )}

      {paymentMethod === "googlepay" && (
        <div className="border rounded-xl p-6 text-center">
          <GooglePayButton
            environment="TEST"
            paymentRequest={{
              apiVersion: 2,
              apiVersionMinor: 0,
              allowedPaymentMethods: [
                {
                  type: "CARD",
                  parameters: {
                    allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"],
                    allowedCardNetworks: ["MASTERCARD", "VISA", "AMEX"],
                  },
                  tokenizationSpecification: {
                    type: "PAYMENT_GATEWAY",
                    parameters: {
                      gateway: "stripe",
                      "stripe:version": "2022-11-15",
                      "stripe:publishableKey": process.env.NEXT_PUBLIC_STRIPE_KEY!,
                    },
                  },
                },
              ],
              merchantInfo: {
                merchantId: "12345678901234567890",
                merchantName: "Grand Hotel",
              },
              transactionInfo: {
                totalPriceStatus: "FINAL",
                totalPriceLabel: "Total",
                totalPrice: (amount / 100).toString(),
                currencyCode: "USD",
                countryCode: "US",
              },
            }}
            onLoadPaymentData={handleGooglePay}
          />
        </div>
      )}
    </div>
  );
}