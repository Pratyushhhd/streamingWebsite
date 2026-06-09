# GoalStream Backend

Production-ready Node.js/Express backend for GoalStream football dashboard.

## Architecture

```
Frontend (static) --> Express Server --> PostgreSQL (users, favorites, payments)
                        |
                        +--> Redis (cache)
                        +--> TheSportsDB (proxy)
                        +--> WebSocket (live scores)
                        +--> Firebase (push notifications)
                        +--> Stripe (payments)
                        +--> Resend (email)
```

## Features

- **JWT Authentication** — Access + refresh tokens, rotation, revocation, password reset
- **PostgreSQL** — Users, favorites, watch history, preferences, reminders, payments, admin audit
- **Redis Caching** — 60-second cache for sports API
- **WebSocket** — Real-time live scores every 30 seconds
- **Push Notifications** — Firebase Cloud Messaging for goal alerts
- **Stripe Payments** — Monthly/annual subscriptions, webhooks, cancellations
- **Email** — Welcome emails, password reset, subscription confirmations via Resend
- **Admin Dashboard** — User management, payment tracking, API logs, analytics
- **Rate Limiting** — 100 req/15min per IP
- **Security** — Helmet, CORS, CSP headers
- **Request Logging** — All API calls logged to DB
- **Docker** — One-command deployment

## Quick Start (Docker)

```bash
cd backend
cp .env.example .env
# Edit .env with your secrets
docker-compose up -d
npm run db:init
# API at http://localhost:3000
```

## Quick Start (Local)

```bash
npm install
cp .env.example .env
# Edit .env with your DB credentials
npm run db:init
npm run dev
```

## API Endpoints

### Auth
- `POST /api/auth/register` — Create account (sends welcome email)
- `POST /api/auth/login` — Login
- `POST /api/auth/refresh` — Refresh token
- `POST /api/auth/logout` — Logout
- `POST /api/auth/forgot-password` — Request password reset email
- `POST /api/auth/reset-password` — Reset password with token
- `GET /api/auth/me` — Current user + preferences
- `PATCH /api/auth/me` — Update profile
- `PATCH /api/auth/preferences` — Update settings

### Sports
- `GET /api/sports/matches/today` — Today's matches (cached)
- `GET /api/sports/standings/:league` — League table
- `GET /api/sports/leagues` — Available leagues

### Favorites
- `GET /api/favorites` — List favorites
- `POST /api/favorites` — Add favorite
- `DELETE /api/favorites/:match_id` — Remove

### Notifications
- `POST /api/notifications/token` — Register push token
- `DELETE /api/notifications/token` — Remove token
- `POST /api/notifications/reminders` — Set reminder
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
- `ws://localhost:3000/ws/live-scores` — Real-time scores

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 3000) |
| `DB_HOST` | Yes | PostgreSQL host |
| `DB_PASSWORD` | Yes | PostgreSQL password |
| `REDIS_URL` | Yes | Redis URL |
| `JWT_SECRET` | Yes | 64+ char random string |
| `JWT_REFRESH_SECRET` | Yes | 64+ char random string |
| `STRIPE_SECRET_KEY` | No | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | No | Stripe webhook endpoint secret |
| `STRIPE_PRICE_MONTHLY` | No | Stripe price ID for monthly plan |
| `STRIPE_PRICE_YEARLY` | No | Stripe price ID for yearly plan |
| `FIREBASE_PROJECT_ID` | No | For push notifications |
| `RESEND_API_KEY` | No | For transactional email |

## Database Schema

### Core Tables
- `users` — Accounts, roles, subscriptions, Stripe IDs
- `refresh_tokens` — JWT rotation tracking
- `favorites` — Cloud-synced match favorites
- `user_preferences` — Notification & streaming settings
- `watch_history` — Video watch tracking

### Payments
- `payments` — Stripe transactions, subscription status

### Operations
- `push_tokens` — Firebase device tokens
- `reminders` — Match reminders
- `admin_audit` — Admin action logging
- `api_logs` — Request audit trail

## Stripe Setup

1. Create Stripe account at https://stripe.com
2. Create two products in Stripe Dashboard:
   - Pro Monthly ($4.99/mo)
   - Pro Yearly ($39.99/yr)
3. Copy price IDs to `STRIPE_PRICE_MONTHLY` and `STRIPE_PRICE_YEARLY`
4. Add webhook endpoint: `https://your-api.com/api/payments/webhook`
5. Select events: `checkout.session.completed`, `invoice.payment_failed`, `customer.subscription.deleted`
6. Copy webhook signing secret to `STRIPE_WEBHOOK_SECRET`

## Production Security Checklist

- [ ] Change JWT secrets to 64+ random chars
- [ ] Enable DB_SSL for cloud databases
- [ ] Remove demo admin user (admin@goalstream.app / admin123)
- [ ] Set FRONTEND_URL to actual domain
- [ ] Enable HTTPS (Cloudflare/Nginx)
- [ ] Configure Stripe live mode (not test mode)
- [ ] Set up Firebase project for push notifications
- [ ] Add Resend API key for email delivery
- [ ] Set up log monitoring (Datadog, CloudWatch)
- [ ] Enable Stripe webhook signature verification

## License
MIT
