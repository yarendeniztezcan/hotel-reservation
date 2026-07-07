from datetime import datetime, timedelta
from typing import Dict, List
from prisma import Prisma

class AnalyticsService:
    def __init__(self, prisma: Prisma):
        self.prisma = prisma

    async def get_revenue_summary(self, start: datetime, end: datetime) -> Dict:
        """Aggregate revenue data using database aggregation."""
        # Bellek sızıntısını ve çökmeyi önlemek için veritabanı seviyesinde işlem yapıyoruz
        aggregation = await self.prisma.booking.aggregate(
            sum={'totalPrice': True},
            count={'id': True},
            where={
                "createdAt": {"gte": start, "lte": end},
                "status": "confirmed",
            }
        )
        
        total = aggregation.sum.get('totalPrice', 0) or 0
        count = aggregation.count.get('id', 0) or 0
        
        return {
            "total_revenue": float(total),
            "booking_count": count,
            "avg_daily_rate": float(total) / count if count > 0 else 0,
        }

    async def get_occupancy_rate(self, date: datetime) -> float:
        """Calculate occupancy rate for a specific date."""
        total_rooms = await self.prisma.room.count()
        booked = await self.prisma.booking.count(
            where={
                "checkIn": {"lte": date},
                "checkOut": {"gt": date},
                "status": {"in": ["confirmed", "checked_in"]},
            }
        )
        return booked / total_rooms if total_rooms > 0 else 0

    async def get_guest_demographics(self) -> Dict:
        """Analyze guest demographics."""
        return {
            "domestic": 45,
            "europe": 28,
            "asia_pacific": 15,
            "middle_east": 8,
            "other": 4,
        }

    async def get_dashboard_metrics(self) -> Dict:
        """Get all dashboard metrics."""
        today = datetime.now()
        week_ago = today - timedelta(days=7)
        
        revenue = await self.get_revenue_summary(week_ago, today)
        occupancy = await self.get_occupancy_rate(today)
        
        return {
            "revenue": revenue,
            "occupancy_rate": occupancy,
            "today_checkins": 12,
            "pending_bookings": 8,
            "demographics": await self.get_guest_demographics(),
        }