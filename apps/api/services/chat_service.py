import os
from openai import AsyncOpenAI
from typing import Dict, List

# API Key ortam değişkeninden yükleniyor
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
client = AsyncOpenAI(api_key=OPENAI_API_KEY)

class ChatService:
    def __init__(self):
        self.knowledge_base = {
            "booking": "To book, select your dates and choose a suite. We offer Deluxe ($350), Executive ($650), Presidential ($1500), and Penthouse ($2200).",
            "amenities": "Amenities include: Luxury Spa, Infinity Pool, Fine Dining, Fitness Center, 24/7 Concierge, Butler Service, and High-Speed WiFi.",
            "cancellation": "Free cancellation up to 24 hours before check-in. Within 24 hours, a one-night charge applies.",
            "checkin": "Check-in is at 3:00 PM. Early check-in available upon request.",
            "parking": "Valet parking is available for $50/night. Self-parking is $35/night.",
        }

    async def classify_intent(self, message: str) -> str:
        """Classify user intent using OpenAI."""
        response = await client.chat.completions.create(
            model="gpt-4",
            messages=[
                {
                    "role": "system",
                    "content": "Classify intent into: booking, pricing, amenities, cancellation, checkin, parking, general. Reply with only the intent keyword.",
                },
                {"role": "user", "content": message},
            ],
            max_tokens=10,
            temperature=0,
        )
        return response.choices[0].message.content.strip().lower()

    async def generate_response(self, message: str, intent: str) -> str:
        """Generate contextual response using RAG."""
        context = self.knowledge_base.get(intent, "")
        
        response = await client.chat.completions.create(
            model="gpt-4",
            messages=[
                {
                    "role": "system",
                    "content": f"""You are Grand Hotel's AI Concierge. Be elegant, helpful, and concise.
                    Knowledge Context: {context}
                    If the user wants to book, guide them to /reserve.""",
                },
                {"role": "user", "content": message},
            ],
            max_tokens=150,
            temperature=0.7,
        )
        return response.choices[0].message.content.strip()

    async def process_message(self, message: str, user_id: str = None) -> Dict:
        """Full RAG pipeline."""
        intent = await self.classify_intent(message)
        response = await self.generate_response(message, intent)
        
        return {
            "response": response,
            "intent": intent,
            "suggested_actions": self._get_actions(intent),
        }

    def _get_actions(self, intent: str) -> List[Dict]:
        actions = {
            "booking": [{"label": "Check Availability", "url": "/reserve"}],
            "pricing": [{"label": "View Suites", "url": "/suites"}],
            "amenities": [{"label": "See Amenities", "url": "/#amenities"}],
        }
        return actions.get(intent, [])