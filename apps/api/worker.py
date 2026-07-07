import asyncio
import json
import logging
import redis.asyncio as redis
from services.notification_service import NotificationService

# Worker için Loglama yapılandırması
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

redis_client = redis.from_url("redis://localhost:6379", decode_responses=True)
notification_service = NotificationService()

async def process_email_queue():
    """Background worker to process email queue."""
    while True:
        try:
            item = await redis_client.brpop("queue:emails", timeout=1)
            if item:
                _, data = item
                payload = json.loads(data)
                success = await notification_service.send_email(
                    to=payload["to"],
                    template=payload["template"],
                    data=payload,
                )
                if success:
                    logger.info(f"Email sent successfully to {payload['to']}")
                else:
                    logger.error(f"Email failed to {payload['to']}, pushing to failed queue.")
                    # Veri kaybını önlemek için Dead Letter Queue
                    await redis_client.lpush("queue:emails_failed", data)
        except Exception as e:
            logger.error(f"Error processing email queue: {e}")
            await asyncio.sleep(1) # Hata döngüsünde yavaşlatma

async def process_sms_queue():
    """Background worker to process SMS queue."""
    while True:
        try:
            item = await redis_client.brpop("queue:sms", timeout=1)
            if item:
                _, data = item
                payload = json.loads(data)
                success = await notification_service.send_sms(
                    to=payload["to"],
                    body=payload["body"],
                )
                if success:
                    logger.info(f"SMS sent successfully to {payload['to']}")
                else:
                    logger.error(f"SMS failed to {payload['to']}, pushing to failed queue.")
                    # Veri kaybını önlemek için Dead Letter Queue
                    await redis_client.lpush("queue:sms_failed", data)
        except Exception as e:
            logger.error(f"Error processing SMS queue: {e}")
            await asyncio.sleep(1)

async def main():
    logger.info("Worker started processing queues...")
    await asyncio.gather(
        process_email_queue(),
        process_sms_queue(),
    )

if __name__ == "__main__":
    asyncio.run(main())