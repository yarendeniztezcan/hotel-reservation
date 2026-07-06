from prisma import Prisma
from contextlib import asynccontextmanager

prisma = Prisma()

@asynccontextmanager
async def get_db():
    await prisma.connect()
    try:
        yield prisma
    finally:
        await prisma.disconnect()