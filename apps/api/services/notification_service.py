from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from twilio.rest import Client
import firebase_admin
from firebase_admin import messaging
from typing import Dict, List

class NotificationService:
    def __init__(self):
        self.sendgrid = SendGridAPIClient("SG...")
        self.twilio = Client("AC...", "...")
        # firebase_admin.initialize_app()

    async def send_email(self, to: str, template: str, data: Dict) -> bool:
        """Send transactional email via SendGrid."""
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
            print(f"Email failed: {e}")
            return False

    async def send_sms(self, to: str, body: str) -> bool:
        """Send SMS via Twilio."""
        try:
            self.twilio.messages.create(
                body=body,
                from_="+12125550199",
                to=to,
            )
            return True
        except Exception as e:
            print(f"SMS failed: {e}")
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
            print(f"Push failed: {e}")
            return False

    async def queue_notification(self, user_id: str, type: str, title: str, body: str):
        """Queue notification for background worker."""
        # Add to Redis queue
        pass