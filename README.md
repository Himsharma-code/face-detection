# Real-Time Multi-Camera Face Detection Dashboard

A microservices-based dashboard for real-time face detection across multiple camera streams.

## Architecture

- **Frontend**: React + TypeScript + Vite + Tailwind
- **Backend**: Hono + TypeScript + Prisma + PostgreSQL
- **Worker**: Go + OpenCV + FFmpeg + Face Detection
- **Media Server**: MediaMTX for WebRTC streaming

## Quick Start

### Using Docker (Recommended)

1. Clone the repository
2. Copy `.env.example` to `.env`
3. Run: `docker-compose up`
4. Open http://localhost:3000

### Manual Setup

#### Prerequisites

- Node.js 18+
- Go 1.19+
- PostgreSQL
- FFmpeg

#### Backend Setup

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm run dev
```
