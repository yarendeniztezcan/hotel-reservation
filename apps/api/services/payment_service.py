import stripe
from typing import Dict, Optional

stripe.api_key = "sk_test_..."

class PaymentService:
    async def create_intent(
        self, amount: int, currency: str = "usd", booking_id: Optional[str] = None
    ) -> Dict:
        """Create Stripe PaymentIntent supporting Google Pay."""
        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency=currency,
            payment_method_types=["card"],
            metadata={"booking_id": booking_id or ""},
            automatic_payment_methods={"enabled": True},
        )
        return {
            "client_secret": intent.client_secret,
            "payment_intent_id": intent.id,
        }

    async def confirm_google_pay(self, token: str, amount: int, currency: str = "usd") -> Dict:
        """Confirm payment using Google Pay token via Stripe."""
        # Create payment method from Google Pay token
        payment_method = stripe.PaymentMethod.create(
            type="card",
            card={"token": token},
        )
        
        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency=currency,
            payment_method=payment_method.id,
            confirm=True,
            metadata={"source": "google_pay"},
        )
        
        return {
            "status": intent.status,
            "payment_intent_id": intent.id,
        }

    async def refund(self, payment_intent_id: str, amount: Optional[int] = None) -> Dict:
        """Process refund."""
        intent = stripe.PaymentIntent.retrieve(payment_intent_id)
        refund = stripe.Refund.create(
            payment_intent=payment_intent_id,
            amount=amount,
        )
        return {"refund_id": refund.id, "status": refund.status}