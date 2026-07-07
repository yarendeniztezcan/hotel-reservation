# Grand Hotel Reservation System

Bu yazılım projesi, sınıf projesi olarak 6 kişilik bir ekip tarafından geliştirilmiştir.

## Mimari
- **Frontend:** Next.js, Tailwind CSS (`apps/web`)
- **Backend:** FastAPI, Python (`apps/api`)
- **Veritabanı:** PostgreSQL, Prisma (`packages/database`)
- **Önbellek:** Redis
- **Altyapı:** Docker & Docker Compose

## Kurulum ve Çalıştırma

1. Gerekli `.env` ortam değişkenlerini tanımlayın.
2. Sistemi Docker Compose ile ayağa kaldırın:
   ```bash
   docker-compose -f infra/docker-compose.yml up --build