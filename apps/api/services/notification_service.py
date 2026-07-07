import os
import logging
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from twilio.rest import Client
import firebase_admin
from firebase_admin import messaging
from typing import Dict, List

logger = logging.getLogger(__name__)

class NotificationService:
    def __init__(self):
        # Sırlar ortam değişkenlerine taşındı
        self.sendgrid_key = os.getenv("SENDGRID_API_KEY")
        self.twilio_sid = os.getenv("TWILIO_ACCOUNT_SID")
        self.twilio_token = os.getenv("TWILIO_AUTH_TOKEN")
        
        self.sendgrid = SendGridAPIClient(self.sendgrid_key) if self.sendgrid_key else None
        self.twilio = Client(self.twilio_sid, self.twilio_token) if self.twilio_sid and self.twilio_token else None
        
        # Firebase başlatma düzeltildi (Yorumdan çıkarıldı ve çoklu init hatası önlendi)
        if not firebase_admin._apps:
            try:
                firebase_admin.initialize_app()
            except Exception as e:
                logger.error(f"Firebase initialization failed: {e}")

    async def send_email(self, to: str, template: str, data: Dict) -> bool:
        """Send transactional email via SendGrid."""
        if not self.sendgrid:
            logger.error("SendGrid client is not configured.")
            return False

        templates = {
            "booking_confirmed": {
                "subject": "Your Grand Hotel Reservation is Confirmed",
                "body": f"Booking {data.get('booking_id')} confirmed!",
            },
            "booking_pending": {
                "subject": "Complete Your Grand Hotel Reservation",
                "body": "Please complete payment to confirm your booking.",
            },
        }
        
        t = templates.get(template, templates["booking_confirmed"])
        message = Mail(
            from_email="reservations@grandhotel.com",
            to_emails=to,
            subject=t["subject"],
            html_content=f"<strong>{t['body']}</strong>",
        )
        
        try:
            self.sendgrid.send(message)
            return True
        except Exception as e:
            logger.error(f"Email sending failed: {e}")
            return False

    async def send_sms(self, to: str, body: str) -> bool:
        """Send SMS via Twilio."""
        if not self.twilio:
            logger.error("Twilio client is not configured.")
            return False

        try:
            self.twilio.messages.create(
                body=body,
                from_=os.getenv("TWILIO_PHONE_NUMBER", "+12125550199"),
                to=to,
            )
            return True
        except Exception as e:
            logger.error(f"SMS sending failed: {e}")
            return False

    async def send_push(self, token: str, title: str, body: str) -> bool:
        """Send Firebase push notification."""
        try:
            message = messaging.Message(
                notification=messaging.Notification(title=title, body=body),
                token=token,
            )
            messaging.send(message)
            return True
        except Exception as e:
            logger.error(f"Push notification failed: {e}")
            return False

    async def queue_notification(self, user_id: str, type: str, title: str, body: str):
        """Queue notification for background worker."""
        # Add to Redis queue implementation here
        pass