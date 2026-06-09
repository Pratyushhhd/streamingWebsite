const { Resend } = require('resend');
const config = require('../config');

let resend = null;

function init() {
  if (!config.email.apiKey) {
    console.log('Email service disabled (no RESEND_API_KEY)');
    return;
  }
  resend = new Resend(config.email.apiKey);
}

async function send({ to, subject, html, text }) {
  if (!resend) {
    console.log('Email not sent (service disabled):', subject);
    return { id: 'mock-id' };
  }
  try {
    const result = await resend.emails.send({
      from: config.email.from,
      to,
      subject,
      html,
      text,
    });
    console.log('Email sent:', result.id);
    return result;
  } catch (err) {
    console.error('Email send failed:', err.message);
    throw err;
  }
}

async function sendWelcome(email, name) {
  return send({
    to: email,
    subject: 'Welcome to GoalStream Pro',
    html: `
      <div style="font-family:DM Sans,sans-serif;max-width:600px;margin:0 auto;padding:40px 20px;color:#1a1a1a;">
        <h1 style="font-family:Oswald,sans-serif;color:#00c853;">Welcome to GoalStream, ${name}!</h1>
        <p>You now have access to live scores, match highlights, and real-time notifications from the world's top football leagues.</p>
        <div style="background:#f5f5f5;padding:20px;border-radius:10px;margin:20px 0;">
          <h3>What's included:</h3>
          <ul>
            <li>Live scores from Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Champions League</li>
            <li>Real-time goal alerts via push notification</li>
            <li>Cloud-synced favorites across all devices</li>
            <li>Match reminders before kickoff</li>
          </ul>
        </div>
        <a href="${config.frontendUrl}" style="display:inline-block;background:#00c853;color:#000;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;">Open GoalStream</a>
        <p style="color:#888;font-size:12px;margin-top:30px;">If you didn't create this account, you can ignore this email.</p>
      </div>
    `,
    text: `Welcome to GoalStream, ${name}! You now have access to live scores, match highlights, and real-time notifications.`,
  });
}

async function sendPasswordReset(email, name, resetToken) {
  const resetUrl = `${config.frontendUrl}/reset-password?token=${resetToken}`;
  return send({
    to: email,
    subject: 'Reset your GoalStream password',
    html: `
      <div style="font-family:DM Sans,sans-serif;max-width:600px;margin:0 auto;padding:40px 20px;color:#1a1a1a;">
        <h1 style="font-family:Oswald,sans-serif;color:#00c853;">Password Reset</h1>
        <p>Hi ${name},</p>
        <p>We received a request to reset your GoalStream password. Click the button below to set a new password:</p>
        <a href="${resetUrl}" style="display:inline-block;background:#00c853;color:#000;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;margin:20px 0;">Reset Password</a>
        <p style="color:#888;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
        <p style="font-size:12px;color:#aaa;margin-top:30px;">${resetUrl}</p>
      </div>
    `,
    text: `Reset your GoalStream password: ${resetUrl} (expires in 1 hour)`,
  });
}

async function sendSubscriptionConfirmation(email, name, plan, expiryDate) {
  return send({
    to: email,
    subject: `GoalStream ${plan} Subscription Confirmed`,
    html: `
      <div style="font-family:DM Sans,sans-serif;max-width:600px;margin:0 auto;padding:40px 20px;color:#1a1a1a;">
        <h1 style="font-family:Oswald,sans-serif;color:#00c853;">You're now Pro!</h1>
        <p>Hi ${name},</p>
        <p>Your <strong>GoalStream ${plan}</strong> subscription is active.</p>
        <div style="background:#f5f5f5;padding:20px;border-radius:10px;margin:20px 0;">
          <p><strong>Plan:</strong> ${plan}</p>
          <p><strong>Renews:</strong> ${expiryDate}</p>
        </div>
        <p>Enjoy HD highlights, ad-free experience, and priority notifications.</p>
      </div>
    `,
    text: `Your GoalStream ${plan} subscription is active. Renews: ${expiryDate}`,
  });
}

module.exports = { init, send, sendWelcome, sendPasswordReset, sendSubscriptionConfirmation };
