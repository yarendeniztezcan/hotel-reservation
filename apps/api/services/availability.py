from datetime import datetime, timedelta
from typing import List, Dict
import redis.asyncio as redis
from prisma import Prisma

redis_client = redis.from_url("redis://localhost:6379", decode_responses=True)

class AvailabilityService:
    def __init__(self, prisma: Prisma):
        self.prisma = prisma

    async def check_availability(
        self, room_id: str, check_in: datetime, check_out: datetime, guests: int
    ) -> bool:
        """Check if room is available for date range using Redis + DB."""
        cache_key = f"avail:{room_id}:{check_in.date()}:{check_out.date()}"
        
        cached = await redis_client.get(cache_key)
        if cached is not None:
            return cached == "1"

        # Check each day in range
        current = check_in
        while current < check_out:
            inventory = await self.prisma.roominventory.find_unique(
                where={"roomId_date": {"roomId": room_id, "date": current}}
            )
            if not inventory or inventory.available < 1:
                await redis_client.setex(cache_key, 300, "0")
                return False
            current += timedelta(days=1)

        await redis_client.setex(cache_key, 300, "1")
        return True

    async def lock_inventory(self, room_id: str, check_in: datetime, check_out: datetime) -> bool:
        """Acquire distributed lock for booking."""
        lock_key = f"lock:inv:{room_id}:{check_in.date()}"
        acquired = await redis_client.set(lock_key, "1", nx=True, ex=30)
        return acquired is not None

    async def release_lock(self, room_id: str, check_in: datetime):
        await redis_client.delete(f"lock:inv:{room_id}:{check_in.date()}")

    async def decrement_inventory(self, room_id: str, check_in: datetime, check_out: datetime):
        """Atomically decrement available rooms for date range."""
        current = check_in
        while current < check_out:
            await self.prisma.roominventory.update(
                where={"roomId_date": {"roomId": room_id, "date": current}},
                data={"available": {"decrement": 1}}
            )
            # Invalidate cache
            await redis_client.delete(f"avail:{room_id}:{current.date()}")
            current += timedelta(days=1)

    async def get_calendar(self, room_id: str, days: int = 30) -> List[Dict]:
        """Get availability calendar for next N days."""
        today = datetime.now().date()
        dates = []
        for i in range(days):
            date = today + timedelta(days=i)
            inventory = await self.prisma.roominventory.find_unique(
                where={"roomId_date": {"roomId": room_id, "date": date}}
            )
            dates.append({
                "date": date.isoformat(),
                "available": inventory.available if inventory else 0,
                "price": float(inventory.price) if inventory and inventory.price else None,
            })
        return dates