const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Joi = require('joi');
const { query, transaction } = require('../db');
const { authenticate } = require('../middleware/auth');
const email = require('../services/email');

const router = express.Router();

const PLANS = {
  monthly: { priceId: process.env.STRIPE_PRICE_MONTHLY, name: 'Pro Monthly', amount: 499 },
  yearly:  { priceId: process.env.STRIPE_PRICE_YEARLY,  name: 'Pro Yearly',  amount: 3999 },
};

// POST /api/payments/checkout-session
router.post('/checkout-session', authenticate, async (req, res, next) => {
  try {
    const { plan } = req.body;
    if (!PLANS[plan]) return res.status(400).json({ error: 'Invalid plan' });
    if (!PLANS[plan].priceId) return res.status(500).json({ error: 'Stripe not configured' });

    const userResult = await query('SELECT email, name FROM users WHERE id = $1', [req.userId]);
    const user = userResult.rows[0];

    const session = await stripe.checkout.sessions.create({
      customer_email: user.email,
      line_items: [{
        price: PLANS[plan].priceId,
        quantity: 1,
      }],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/profile?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/profile?canceled=true`,
      metadata: { userId: req.userId, plan },
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (err) { next(err); }
});

// POST /api/payments/webhook
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res, next) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const userId = session.metadata.userId;
      const plan = session.metadata.plan;
      const subscriptionId = session.subscription;
      const customerId = session.customer;

      const expires = plan === 'yearly'
        ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
        : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      await query(
        `UPDATE users SET subscription_tier = 'pro', subscription_expires_at = $1, stripe_customer_id = $2, stripe_subscription_id = $3 WHERE id = $4`,
        [expires, customerId, subscriptionId, userId]
      );

      await query(
        'INSERT INTO payments (user_id, stripe_session_id, stripe_subscription_id, stripe_customer_id, plan, amount, status, expires_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
        [userId, session.id, subscriptionId, customerId, plan, PLANS[plan].amount, 'active', expires]
      );

      const userResult = await query('SELECT email, name FROM users WHERE id = $1', [userId]);
      if (userResult.rows.length > 0) {
        const u = userResult.rows[0];
        email.sendSubscriptionConfirmation(u.email, u.name, PLANS[plan].name, expires.toDateString());
      }
    }

    if (event.type === 'invoice.payment_failed') {
      const subscription = event.data.object;
      await query(
        "UPDATE users SET subscription_tier = 'free' WHERE stripe_subscription_id = $1",
        [subscription.id]
      );
      await query(
        "UPDATE payments SET status = 'failed' WHERE stripe_subscription_id = $1",
        [subscription.id]
      );
    }

    if (event.type === 'customer.subscription.deleted') {
      const subscription = event.data.object;
      await query(
        "UPDATE users SET subscription_tier = 'free', subscription_expires_at = NULL WHERE stripe_subscription_id = $1",
        [subscription.id]
      );
      await query(
        "UPDATE payments SET status = 'canceled' WHERE stripe_subscription_id = $1",
        [subscription.id]
      );
    }

    res.json({ received: true });
  } catch (err) { next(err); }
});

// GET /api/payments/status
router.get('/status', authenticate, async (req, res, next) => {
  try {
    const result = await query(
      'SELECT subscription_tier, subscription_expires_at FROM users WHERE id = $1',
      [req.userId]
    );
    const user = result.rows[0];
    res.json({
      tier: user.subscription_tier,
      expiresAt: user.subscription_expires_at,
      isPro: user.subscription_tier === 'pro' && new Date(user.subscription_expires_at) > new Date(),
    });
  } catch (err) { next(err); }
});

// POST /api/payments/cancel
router.post('/cancel', authenticate, async (req, res, next) => {
  try {
    const result = await query('SELECT stripe_subscription_id FROM users WHERE id = $1', [req.userId]);
    const subId = result.rows[0]?.stripe_subscription_id;
    if (!subId) return res.status(400).json({ error: 'No active subscription' });

    await stripe.subscriptions.cancel(subId);
    await query(
      "UPDATE users SET subscription_tier = 'free', subscription_expires_at = NULL WHERE id = $1",
      [req.userId]
    );

    res.json({ message: 'Subscription canceled' });
  } catch (err) { next(err); }
});

module.exports = router;
