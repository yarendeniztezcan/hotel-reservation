from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from contextlib import asynccontextmanager
import stripe
import redis.asyncio as redis
from datetime import datetime, timedelta
from typing import Optional, List
from pydantic import BaseModel, EmailStr
import jwt
import os
from openai import AsyncOpenAI

# ─── Configuration ─────────────────────────────────────────
STRIPE_SECRET_KEY = os.getenv("STRIPE_SECRET_KEY")
STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET")
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
DATABASE_URL = os.getenv("DATABASE_URL")
JWT_SECRET = os.getenv("JWT_SECRET")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

stripe.api_key = STRIPE_SECRET_KEY
openai_client = AsyncOpenAI(api_key=OPENAI_API_KEY)
redis_client = redis.from_url(REDIS_URL, decode_responses=True)

# ─── Prisma Client (simplified) ─────────────────────────────
# In production: from prisma import Prisma
# prisma = Prisma()

app = FastAPI(title="Grand Hotel API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://grandhotel.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer()

# ─── Pydantic Models ───────────────────────────────────────
class BookingCreate(BaseModel):
    roomId: str
    checkIn: datetime
    checkOut: datetime
    guests: int
    specialRequests: Optional[str] = None

class PaymentIntentCreate(BaseModel):
    amount: int  # cents
    currency: str = "usd"
    bookingId: Optional[str] = None

class ChatMessage(BaseModel):
    message: str
    userId: Optional[str] = None

class ReviewCreate(BaseModel):
    bookingId: str
    rating: int
    comment: str
    photos: Optional[List[str]] = []

# ─── Auth Utilities ────────────────────────────────────────
def create_token(user_id: str, email: str, role: str = "guest") -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "role": role,
        "exp": datetime.utcnow() + timedelta(days=7),
        "iat": datetime.utcnow(),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=["HS256"])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

def require_admin(user: dict = Depends(get_current_user)):
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

# ─── Availability Engine (Redis + Optimistic Locking) ──────
async def check_availability(room_id: str, check_in: datetime, check_out: datetime, guests: int) -> bool:
    """Check real-time availability using Redis cache with DB fallback."""
    cache_key = f"availability:{room_id}:{check_in.date()}:{check_out.date()}"
    
    # Check Redis first
    cached = await redis_client.get(cache_key)
    if cached is not None:
        return cached == "1"
    
    # DB check (Prisma query simplified)
    # In production: query RoomInventory for each date in range
    available = True  # Placeholder for actual DB logic
    
    # Cache result for 5 minutes
    await redis_client.setex(cache_key, 300, "1" if available else "0")
    return available

async def lock_inventory(room_id: str, check_in: datetime, check_out: datetime) -> bool:
    """Optimistic locking for inventory during booking."""
    lock_key = f"lock:inventory:{room_id}"
    acquired = await redis_client.set(lock_key, "1", nx=True, ex=30)
    return acquired is not None

async def release_inventory_lock(room_id: str):
    await redis_client.delete(f"lock:inventory:{room_id}")

# ─── Routes ────────────────────────────────────────────────

@app.get("/health")
async def health():
    return {"status": "ok", "timestamp": datetime.utcnow()}

# ─── Auth ──────────────────────────────────────────────────
@app.post("/auth/google")
async def auth_google(token: str):
    """Verify Google ID token and create/login user."""
    # Verify with Google API, create user in DB, return JWT
    user_id = "user_" + token[:8]  # Simplified
    access_token = create_token(user_id, "user@gmail.com")
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/auth/login")
async def login(email: EmailStr, password: str):
    # Verify password hash, return JWT
    access_token = create_token("user_123", email)
    return {"access_token": access_token, "token_type": "bearer"}

# ─── Rooms ─────────────────────────────────────────────────
@app.get("/rooms")
async def list_rooms(
    check_in: Optional[str] = None,
    check_out: Optional[str] = None,
    guests: Optional[int] = None,
    room_type: Optional[str] = None,
):
    """List rooms with availability filtering."""
    # In production: query Prisma with filters
    rooms = []  # Return from DB
    return {"rooms": rooms, "count": len(rooms)}

@app.get("/rooms/{room_id}/availability")
async def room_availability(room_id: str, check_in: str, check_out: str):
    """Get day-by-day availability for a room."""
    dates = []
    start = datetime.strptime(check_in, "%Y-%m-%d")
    end = datetime.strptime(check_out, "%Y-%m-%d")
    current = start
    while current < end:
        # Check DB for each date
        dates.append({
            "date": current.strftime("%Y-%m-%d"),
            "available": True,  # From DB
            "price": 350.00,
        })
        current += timedelta(days=1)
    return {"dates": dates}

# ─── Bookings ──────────────────────────────────────────────
@app.post("/bookings")
async def create_booking(data: BookingCreate, user: dict = Depends(get_current_user)):
    # 1. Check availability with optimistic locking
    if not await check_availability(data.roomId, data.checkIn, data.checkOut, data.guests):
        raise HTTPException(status_code=409, detail="Room no longer available")
    
    if not await lock_inventory(data.roomId, data.checkIn, data.checkOut):
        raise HTTPException(status_code=409, detail="Concurrent booking in progress")
    
    try:
        # 2. Calculate total price
        nights = (data.checkOut - data.checkIn).days
        # Get room price from DB
        total = 350.00 * nights  # Simplified
        
        # 3. Create booking in DB (status: pending)
        booking = {
            "id": "bk_" + os.urandom(4).hex(),
            "userId": user["sub"],
            "roomId": data.roomId,
            "checkIn": data.checkIn,
            "checkOut": data.checkOut,
            "guests": data.guests,
            "totalPrice": total,
            "status": "pending",
            "paymentStatus": "pending",
        }
        
        # 4. Create Stripe PaymentIntent
        intent = stripe.PaymentIntent.create(
            amount=int(total * 100),
            currency="usd",
            metadata={"booking_id": booking["id"]},
            automatic_payment_methods={"enabled": True},
        )
        booking["paymentIntentId"] = intent.id
        
        # 5. Update booking with payment intent
        # await prisma.booking.create({...})
        
        # 6. Cache booking
        await redis_client.setex(f"booking:{booking['id']}", 3600, str(booking))
        
        # 7. Queue confirmation email
        await redis_client.lpush("queue:emails", str({
            "to": user["email"],
            "template": "booking_pending",
            "booking_id": booking["id"],
        }))
        
        return {
            "booking": booking,
            "client_secret": intent.client_secret,
        }
        
    finally:
        await release_inventory_lock(data.roomId)

@app.get("/bookings")
async def list_bookings(user: dict = Depends(get_current_user)):
    # Return user's bookings from DB
    return {"bookings": []}

@app.get("/admin/bookings")
async def admin_bookings(admin: dict = Depends(require_admin)):
    # Return all bookings with filters
    return {"bookings": []}

# ─── Payments (Stripe + Google Pay) ────────────────────────
@app.post("/payments/create-intent")
async def create_payment_intent(data: PaymentIntentCreate):
    """Create Stripe PaymentIntent supporting Google Pay."""
    try:
        intent = stripe.PaymentIntent.create(
            amount=data.amount,
            currency=data.currency,
            payment_method_types=["card", "google_pay"],
            metadata={"booking_id": data.bookingId or ""},
        )
        return {
            "client_secret": intent.client_secret,
            "payment_intent_id": intent.id,
        }
    except stripe.error.StripeError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/webhooks/stripe")
async def stripe_webhook(payload: dict):
    """Handle Stripe webhooks for payment confirmation."""
    event_type = payload.get("type")
    
    if event_type == "payment_intent.succeeded":
        payment_intent = payload["data"]["object"]
        booking_id = payment_intent["metadata"].get("booking_id")
        
        # Update booking status to confirmed
        # await prisma.booking.update({where: {id: booking_id}, data: {status: "confirmed", paymentStatus: "paid"}})
        
        # Add loyalty points
        # await prisma.user.update({...})
        
        # Send confirmation email
        await redis_client.lpush("queue:emails", str({
            "to": "user@example.com",
            "template": "booking_confirmed",
            "booking_id": booking_id,
        }))
        
        # Send SMS via Twilio
        await redis_client.lpush("queue:sms", str({
            "to": "+1234567890",
            "body": f"Your booking {booking_id} is confirmed!",
        }))
        
    elif event_type == "payment_intent.payment_failed":
        payment_intent = payload["data"]["object"]
        booking_id = payment_intent["metadata"].get("booking_id")
        # Update booking status to payment_failed
        # Release inventory lock
    
    return {"status": "success"}

# ─── Reviews ───────────────────────────────────────────────
@app.post("/reviews")
async def create_review(data: ReviewCreate, user: dict = Depends(get_current_user)):
    # Verify user has completed booking
    # Create review with isApproved = False (pending moderation)
    return {"review": {"id": "rev_123", **data.dict()}}

@app.get("/reviews")
async def list_reviews(room_id: Optional[str] = None):
    # Return approved reviews
    return {"reviews": []}

# ─── AI Chatbot (RAG + OpenAI) ─────────────────────────────
@app.post("/chat")
async def chat_message(data: ChatMessage):
    """AI Concierge with RAG pipeline."""
    # 1. Classify intent
    intent_prompt = f"Classify the user intent: {data.message}. Options: booking, pricing, amenities, general"
    intent_response = await openai_client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": intent_prompt}],
        max_tokens=10,
    )
    intent = intent_response.choices[0].message.content.strip().lower()
    
    # 2. Retrieve relevant knowledge (RAG)
    knowledge = ""
    if intent in ["booking", "pricing"]:
        knowledge = "Room rates: Deluxe $350, Executive $650, Presidential $1500, Penthouse $2200. Check availability via /rooms."
    elif intent == "amenities":
        knowledge = "Amenities: Spa, Infinity Pool, Fine Dining, Fitness Center, 24/7 Concierge, Butler Service."
    
    # 3. Generate response
    system_prompt = f"""You are Grand Hotel's AI Concierge. Be elegant, helpful, and concise.
    Hotel Knowledge: {knowledge}
    User Intent: {intent}"""
    
    response = await openai_client.chat.completions.create(
        model="gpt-4",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": data.message},
        ],
        max_tokens=150,
        temperature=0.7,
    )
    
    reply = response.choices[0].message.content.strip()
    
    # 4. Log conversation
    await redis_client.lpush("chat_logs", str({
        "userId": data.userId,
        "message": data.message,
        "response": reply,
        "intent": intent,
    }))
    
    return {"response": reply, "intent": intent}

# ─── Notifications ─────────────────────────────────────────
@app.post("/admin/notifications/send")
async def send_notification(
    user_id: str,
    type: str,  # email, sms, push
    title: str,
    body: str,
    admin: dict = Depends(require_admin),
):
    """Queue notification for processing."""
    await redis_client.lpush(f"queue:{type}s", str({
        "user_id": user_id,
        "title": title,
        "body": body,
    }))
    return {"status": "queued"}

# ─── Analytics ─────────────────────────────────────────────
@app.get("/admin/analytics")
async def get_analytics(
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    admin: dict = Depends(require_admin),
):
    """Revenue, occupancy, and guest analytics."""
    # Aggregate from DB
    return {
        "revenue": {"total": 184500, "week": 45200, "month": 184500},
        "occupancy": {"rate": 0.87, "by_room": {}},
        "guests": {"total": 1240, "new": 340, "returning": 900},
        "demographics": {"domestic": 45, "europe": 28, "asia": 15, "other": 12},
    }

# ─── Startup ───────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    # await prisma.connect()
    yield
    # await prisma.disconnect()
    await redis_client.close()

app.router.lifespan_context = lifespan

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)