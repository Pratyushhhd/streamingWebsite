# GoalStream Deployment Checklist

## Pre-Launch

### 1. Environment Setup
- [ ] Copy `.env.example` to `.env`
- [ ] Generate JWT secrets (64+ random chars each)
- [ ] Set `FRONTEND_URL` to production domain
- [ ] Set `NODE_ENV=production`

### 2. Database
- [ ] Provision PostgreSQL (Supabase, Railway, AWS RDS, or self-hosted)
- [ ] Provision Redis (Upstash, Redis Cloud, or self-hosted)
- [ ] Run `npm run db:init` to create schema
- [ ] Remove demo admin user OR change password
- [ ] Enable SSL for database connections (`DB_SSL=true`)

### 3. Stripe Payments
- [ ] Create Stripe account
- [ ] Create two products: Pro Monthly ($4.99) and Pro Yearly ($39.99)
- [ ] Copy price IDs to `STRIPE_PRICE_MONTHLY` and `STRIPE_PRICE_YEARLY`
- [ ] Set webhook endpoint: `https://api.yourdomain.com/api/payments/webhook`
- [ ] Subscribe to events: checkout.session.completed, invoice.payment_failed, customer.subscription.deleted
- [ ] Copy webhook signing secret to `STRIPE_WEBHOOK_SECRET`
- [ ] Switch to live mode (not test mode) before launch

### 4. Firebase Push Notifications
- [ ] Create Firebase project
- [ ] Download service account JSON
- [ ] Extract and set: project_id, private_key_id, private_key, client_email, client_id
- [ ] Register web app in Firebase Console
- [ ] Copy Firebase config to frontend for FCM token registration

### 5. Email (Resend)
- [ ] Create Resend account
- [ ] Verify domain (goalstream.app or your domain)
- [ ] Copy API key to `RESEND_API_KEY`
- [ ] Set `EMAIL_FROM` to verified sender
- [ ] Test welcome email and password reset

### 6. Frontend
- [ ] Update `API_BASE` in `api.js` to production API URL
- [ ] Update `WS_BASE` in `api.js` to production WebSocket URL
- [ ] Update `manifest.json` start_url and icons
- [ ] Remove all YouTube embeds (copyright risk) or replace with official links
- [ ] Test PWA installability (Chrome DevTools > Application > Manifest)
- [ ] Test offline mode (Chrome DevTools > Network > Offline)

### 7. Security
- [ ] Enable HTTPS (Cloudflare, Let's Encrypt, or load balancer)
- [ ] Set secure CSP headers (remove 'unsafe-inline' in production)
- [ ] Add HSTS header
- [ ] Enable CORS only for production frontend URL
- [ ] Rate limit webhook endpoints separately
- [ ] Add DDoS protection (Cloudflare free tier)
- [ ] Set up Sentry or similar for error tracking

### 8. Monitoring
- [ ] Set up log aggregation (Datadog, Logtail, CloudWatch)
- [ ] Set up uptime monitoring (UptimeRobot, Pingdom)
- [ ] Set up alerting for 500 errors
- [ ] Monitor database connection pool usage
- [ ] Monitor Redis memory usage

## Launch Day

- [ ] Deploy backend with `docker-compose up -d`
- [ ] Verify health check: `curl https://api.yourdomain.com/health`
- [ ] Verify WebSocket: `wscat -c wss://api.yourdomain.com/ws/live-scores`
- [ ] Test user registration flow end-to-end
- [ ] Test Stripe checkout flow (use test mode first)
- [ ] Test password reset email
- [ ] Test push notification registration
- [ ] Test admin dashboard login
- [ ] Deploy frontend to CDN (Cloudflare Pages, Vercel, S3)
- [ ] Verify frontend can reach API (check CORS)
- [ ] Run Lighthouse audit (aim for 90+ on all metrics)

## Post-Launch

- [ ] Monitor error logs for 48 hours
- [ ] Check Stripe webhook delivery success rate
- [ ] Monitor API response times
- [ ] Check database storage growth
- [ ] Review user sign-up funnel
- [ ] Set up Google Analytics 4 or Plausible
- [ ] Create social media accounts for GoalStream
- [ ] Submit to Google Search Console
- [ ] Test on mobile devices (iOS Safari, Android Chrome)
- [ ] Test on slow networks (3G throttling in DevTools)

## Legal
- [ ] Add Terms of Service page
- [ ] Add Privacy Policy page
- [ ] Add Cookie Consent banner (EU compliance)
- [ ] Add DMCA Policy
- [ ] Ensure no copyrighted content (no video streams, no highlight clips without license)
- [ ] Add affiliate disclaimers if linking to betting/bookmakers
- [ ] Register trademark (optional)

## Scaling (when you hit 1000+ users)
- [ ] Add CDN for static assets (Cloudflare, BunnyCDN)
- [ ] Add load balancer (Nginx, HAProxy, or cloud LB)
- [ ] Scale PostgreSQL (read replicas)
- [ ] Add Redis Cluster for caching
- [ ] Implement database connection pooling (PgBouncer)
- [ ] Add API response caching headers
- [ ] Optimize images (WebP, responsive sizes)
- [ ] Implement database partitioning for api_logs
- [ ] Add automated backups (daily PostgreSQL dumps)
- [ ] Set up staging environment for testing
