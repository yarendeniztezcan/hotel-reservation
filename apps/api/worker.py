import asyncio
import json
import redis.asyncio as redis
from services.notification_service import NotificationService

redis_client = redis.from_url("redis://localhost:6379", decode_responses=True)
notification_service = NotificationService()

async def process_email_queue():
    """Background worker to process email queue."""
    while True:
        item = await redis_client.brpop("queue:emails", timeout=1)
        if item:
            _, data = item
            payload = json.loads(data)
            await notification_service.send_email(
                to=payload["to"],
                template=payload["template"],
                data=payload,
            )
            print(f"Email sent to {payload['to']}")

async def process_sms_queue():
    """Background worker to process SMS queue."""
    while True:
        item = await redis_client.brpop("queue:sms", timeout=1)
        if item:
            _, data = item
            payload = json.loads(data)
            await notification_service.send_sms(
                to=payload["to"],
                body=payload["body"],
            )
            print(f"SMS sent to {payload['to']}")

async def main():
    await asyncio.gather(
        process_email_queue(),
        process_sms_queue(),
    )

if __name__ == "__main__":
    asyncio.run(main())