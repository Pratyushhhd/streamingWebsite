# GoalStream — Full-Stack Football Dashboard

A production-ready football scores, highlights, and news platform with real-time WebSocket updates, Stripe payments, push notifications, and an admin dashboard.

## What's Included

### Frontend (6 files)
- `index.html` — Accessible, SEO-ready PWA markup
- `style.css` — Production CSS with a11y, print, motion preferences
- `script.js` — Hardened client with error boundaries, demo fallback, offline detection
- `api.js` — Backend API client (auth, favorites, WebSocket, push)
- `auth-ui.js` — Login/register modals, user state, Stripe checkout
- `admin.html` — Admin dashboard for user management, payments, logs
- `manifest.json` — PWA manifest
- `sw.js` — Service worker for offline caching

### Backend (20 files)
- `server.js` — Express server with Helmet, CORS, CSP, rate limiting
- `config.js` — Centralized environment configuration
- `db.js` — PostgreSQL pool with transactions
- `redis.js` — Redis cache wrapper
- `middleware/auth.js` — JWT access + refresh tokens
- `middleware/error.js` — Centralized error handling
- `middleware/logger.js` — Request audit logging
- `routes/auth.js` — Register, login, refresh, logout, password reset, welcome email
- `routes/favorites.js` — Cloud-synced favorites
- `routes/sports.js` — Proxied TheSportsDB API with 60s Redis cache
- `routes/notifications.js` — Push tokens, match reminders
- `routes/payments.js` — Stripe subscriptions, webhooks, cancellations
- `routes/admin.js` — User management, payment tracking, API logs, analytics
- `services/email.js` — Resend: welcome, password reset, subscription confirmations
- `services/liveScores.js` — WebSocket server + 30s polling + goal detection
- `services/push.js` — Firebase Cloud Messaging
- `scripts/init-db.js` — Database schema + demo admin
- `Dockerfile` — Production container
- `docker-compose.yml` — Full stack: API + PostgreSQL + Redis
- `package.json` — Dependencies

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                              │
│  index.html + style.css + script.js + api.js + auth-ui.js   │
│  PWA | Offline | WebSocket | Push Notifications | Stripe      │
└──────────────────────────┬────────────────────────────────────┘
                           │ HTTPS
┌──────────────────────────▼────────────────────────────────────┐
│                      EXPRESS SERVER                           │
│  Auth | Rate Limit | Helmet | CORS | CSP | Logging            │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  │  Auth   │ │ Sports  │ │Favorites│ │ Payments│ │  Admin  │  │
│  │ Routes  │ │ Routes  │ │ Routes  │ │ Routes  │ │ Routes  │  │
│  └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘  │
│       │           │           │           │           │       │
│  ┌────┴───────────┴───────────┴───────────┴───────────┴────┐ │
│  │              PostgreSQL + Redis + WebSocket               │ │
│  └──────────────────────────────────────────────────────────┘ │
└──────────────────────────┬────────────────────────────────────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
        ┌─────────┐  ┌─────────┐  ┌─────────┐
        │TheSports│  │ Firebase│  │  Stripe │
        │   DB    │  │   FCM   │  │         │
        └─────────┘  └─────────┘  └─────────┘
```

## Quick Start

### One-Command Setup (with Docker)

```bash
# 1. Clone and enter directory
cd goalstream

# 2. Run setup script
chmod +x setup.sh
./setup.sh

# 3. Start the backend
cd backend
npm run dev

# 4. Open frontend
# Serve index.html with any static server, or open directly in browser
# For admin panel, open admin.html
```

### Manual Setup

```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your secrets
npm install
npm run db:init
npm run dev

# Frontend
# Open index.html in browser, or serve with:
# npx serve . (or python -m http.server 5500)
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DB_HOST` | Yes | PostgreSQL host |
| `DB_PASSWORD` | Yes | PostgreSQL password |
| `REDIS_URL` | Yes | Redis connection URL |
| `JWT_SECRET` | Yes | 64+ char random string |
| `JWT_REFRESH_SECRET` | Yes | 64+ char random string |
| `STRIPE_SECRET_KEY` | No | Stripe secret (for payments) |
| `STRIPE_WEBHOOK_SECRET` | No | Stripe webhook secret |
| `STRIPE_PRICE_MONTHLY` | No | Stripe price ID for monthly |
| `STRIPE_PRICE_YEARLY` | No | Stripe price ID for yearly |
| `FIREBASE_PROJECT_ID` | No | Firebase project (for push) |
| `RESEND_API_KEY` | No | Resend API key (for email) |

## API Endpoints

### Auth
- `POST /api/auth/register` — Create account (sends welcome email)
- `POST /api/auth/login` — Login
- `POST /api/auth/refresh` — Refresh access token
- `POST /api/auth/logout` — Logout (revokes all tokens)
- `POST /api/auth/forgot-password` — Request password reset email
- `POST /api/auth/reset-password` — Reset password with token
- `GET /api/auth/me` — Current user + preferences
- `PATCH /api/auth/me` — Update profile
- `PATCH /api/auth/preferences` — Update settings

### Sports Data
- `GET /api/sports/matches/today` — Today's matches (cached 60s)
- `GET /api/sports/standings/:league` — League table
- `GET /api/sports/leagues` — Available leagues

### Favorites
- `GET /api/favorites` — List favorites
- `POST /api/favorites` — Add favorite
- `DELETE /api/favorites/:match_id` — Remove

### Notifications
- `POST /api/notifications/token` — Register push token
- `DELETE /api/notifications/token` — Remove token
- `POST /api/notifications/reminders` — Set match reminder
- `GET /api/notifications/reminders` — List reminders

### Payments (Stripe)
- `POST /api/payments/checkout-session` — Create Stripe checkout
- `GET /api/payments/status` — Check subscription status
- `POST /api/payments/cancel` — Cancel subscription
- `POST /api/payments/webhook` — Stripe webhook (raw body)

### Admin (requires admin role)
- `GET /api/admin/dashboard` — Stats, revenue, recent payments
- `GET /api/admin/users` — List users with pagination
- `PATCH /api/admin/users/:id` — Update user role/tier
- `GET /api/admin/api-logs` — Request audit logs
- `GET /api/admin/payments` — All payment records

### WebSocket
- `ws://localhost:3000/ws/live-scores` — Real-time score stream

## Database Schema

```sql
users              — id, email, password_hash, name, avatar, role, subscription_tier, stripe_ids
refresh_tokens     — id, user_id, token_hash, device_info, expires_at, revoked_at
favorites          — id, user_id, match_id, home_team, away_team, league
watch_history      — id, user_id, highlight_id, title, league, watched_at
user_preferences   — user_id, match_alerts, goal_alerts, transfer_news, etc.
payments           — id, user_id, stripe_ids, plan, amount, status, expires_at
push_tokens        — id, user_id, token, platform
reminders          — id, user_id, match_id, match_time, notified
admin_audit        — id, admin_id, action, target_type, target_id, details
api_logs           — id, endpoint, method, ip, user_id, response_time, status
```

## Deployment Options

### Railway (Easiest — $5/month)
```bash
railway login
railway init
railway up
# Add PostgreSQL and Redis plugins in Railway dashboard
```

### Render
1. Create PostgreSQL + Redis services
2. Connect GitHub repo
3. Set environment variables
4. Deploy

### DigitalOcean / AWS
```bash
docker build -t goalstream-api ./backend
docker push your-registry/goalstream-api
# Deploy with docker-compose on VPS
```

### Vercel (Frontend only)
```bash
# Upload index.html, style.css, script.js, api.js, auth-ui.js, manifest.json, sw.js
# Point API_BASE in api.js to your backend domain
```

## Security Checklist

- [ ] Change JWT secrets to 64+ random characters
- [ ] Enable DB_SSL for cloud databases
- [ ] Remove demo admin user (admin@goalstream.app / admin123)
- [ ] Set FRONTEND_URL to actual domain
- [ ] Enable HTTPS (Cloudflare / Nginx)
- [ ] Configure Stripe live mode (not test)
- [ ] Set up Firebase project for push notifications
- [ ] Add Resend API key for email delivery
- [ ] Set up log monitoring (Sentry, Datadog)
- [ ] Enable Stripe webhook signature verification
- [ ] Add Content Security Policy nonces in production
- [ ] Rate limit webhook endpoints separately

## License
MIT
