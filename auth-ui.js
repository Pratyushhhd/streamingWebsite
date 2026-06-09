// GoalStream Auth UI
// Handles login, register, logout, and user state

let currentUser = null;
let isAuthModalOpen = false;

function initAuthUI() {
  // Check for existing session
  GoalStreamAPI.initAuth().then(user => {
    if (user) {
      currentUser = user;
      updateUIForUser(user);
    }
  }).catch(() => {
    // Not logged in, show as guest
  });

  // Add auth modal to DOM if not present
  if (!document.getElementById('authModal')) {
    createAuthModal();
  }
}

function createAuthModal() {
  const modal = document.createElement('div');
  modal.id = 'authModal';
  modal.className = 'auth-modal';
  modal.innerHTML = `
    <div class="auth-modal-content">
      <button class="auth-close" onclick="closeAuthModal()" aria-label="Close">
        <i class="fas fa-times"></i>
      </button>
      <div class="auth-tabs">
        <button class="auth-tab active" onclick="switchAuthTab('login')" data-tab="login">Sign In</button>
        <button class="auth-tab" onclick="switchAuthTab('register')" data-tab="register">Create Account</button>
      </div>

      <form id="loginForm" class="auth-form active" onsubmit="handleLogin(event)">
        <div class="auth-field">
          <label for="loginEmail">Email</label>
          <input type="email" id="loginEmail" required placeholder="you@example.com" autocomplete="email">
        </div>
        <div class="auth-field">
          <label for="loginPassword">Password</label>
          <input type="password" id="loginPassword" required placeholder="••••••••" minlength="8" autocomplete="current-password">
        </div>
        <button type="submit" class="auth-submit">Sign In</button>
        <p class="auth-alt"><a href="#" onclick="showForgotPassword();return false;">Forgot password?</a></p>
      </form>

      <form id="registerForm" class="auth-form" onsubmit="handleRegister(event)">
        <div class="auth-field">
          <label for="regName">Full Name</label>
          <input type="text" id="regName" required placeholder="John Doe" minlength="2" autocomplete="name">
        </div>
        <div class="auth-field">
          <label for="regEmail">Email</label>
          <input type="email" id="regEmail" required placeholder="you@example.com" autocomplete="email">
        </div>
        <div class="auth-field">
          <label for="regPassword">Password</label>
          <input type="password" id="regPassword" required placeholder="Min 8 characters" minlength="8" autocomplete="new-password">
        </div>
        <button type="submit" class="auth-submit">Create Account</button>
        <p class="auth-terms">By signing up, you agree to our Terms and Privacy Policy.</p>
      </form>

      <form id="forgotForm" class="auth-form" onsubmit="handleForgotPassword(event)">
        <div class="auth-field">
          <label for="forgotEmail">Email</label>
          <input type="email" id="forgotEmail" required placeholder="you@example.com">
        </div>
        <button type="submit" class="auth-submit">Send Reset Link</button>
        <p class="auth-alt"><a href="#" onclick="switchAuthTab('login');return false;">Back to sign in</a></p>
      </form>

      <div id="authError" class="auth-error"></div>
    </div>
  `;
  document.body.appendChild(modal);

  // Add CSS
  const style = document.createElement('style');
  style.textContent = `
    .auth-modal { display:none; position:fixed; inset:0; z-index:600; background:rgba(0,0,0,0.85); align-items:center; justify-content:center; }
    .auth-modal.show { display:flex; }
    .auth-modal-content { background:var(--bg3); border:1px solid var(--border2); border-radius:var(--radius-lg); width:90%; max-width:420px; padding:32px; position:relative; }
    .auth-close { position:absolute; top:16px; right:16px; width:32px; height:32px; border-radius:6px; background:var(--surface); color:var(--text2); display:flex; align-items:center; justify-content:center; cursor:pointer; border:none; }
    .auth-close:hover { color:var(--red); background:rgba(255,23,68,0.15); }
    .auth-tabs { display:flex; gap:8px; margin-bottom:24px; }
    .auth-tab { flex:1; padding:10px; border-radius:8px; font-size:14px; font-weight:600; color:var(--text3); background:none; border:1px solid var(--border); cursor:pointer; transition:all 0.15s; }
    .auth-tab.active { background:var(--green); color:#000; border-color:var(--green); }
    .auth-form { display:none; }
    .auth-form.active { display:block; }
    .auth-field { margin-bottom:16px; }
    .auth-field label { display:block; font-size:12px; font-weight:600; color:var(--text2); margin-bottom:6px; text-transform:uppercase; letter-spacing:0.5px; }
    .auth-field input { width:100%; background:var(--surface); border:1px solid var(--border); color:var(--text); padding:10px 12px; border-radius:8px; font-size:14px; outline:none; transition:border-color 0.15s; }
    .auth-field input:focus { border-color:var(--green); }
    .auth-submit { width:100%; background:var(--green); color:#000; font-family:var(--font-head); font-size:15px; font-weight:600; padding:12px; border-radius:8px; border:none; cursor:pointer; transition:all 0.2s; text-transform:uppercase; letter-spacing:1px; }
    .auth-submit:hover { background:#00e65c; transform:translateY(-1px); }
    .auth-submit:disabled { opacity:0.5; cursor:not-allowed; }
    .auth-alt { text-align:center; font-size:13px; color:var(--text3); margin-top:16px; }
    .auth-alt a { color:var(--green); }
    .auth-terms { text-align:center; font-size:11px; color:var(--text3); margin-top:12px; }
    .auth-error { color:var(--red); font-size:13px; text-align:center; margin-top:12px; display:none; }
    .auth-error.show { display:block; }
  `;
  document.head.appendChild(style);
}

function openAuthModal(tab = 'login') {
  const modal = document.getElementById('authModal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
  switchAuthTab(tab);
  trapFocus(modal.querySelector('.auth-modal-content'));
}

function closeAuthModal() {
  document.getElementById('authModal').classList.remove('show');
  document.body.style.overflow = '';
  document.getElementById('authError').classList.remove('show');
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.toggle('active', f.id === tab + 'Form'));
  document.getElementById('authError').classList.remove('show');
}

function showForgotPassword() {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  document.getElementById('forgotForm').classList.add('active');
  document.getElementById('authError').classList.remove('show');
}

function showAuthError(msg) {
  const el = document.getElementById('authError');
  el.textContent = msg;
  el.classList.add('show');
}

async function handleLogin(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.auth-submit');
  btn.disabled = true;
  try {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const user = await GoalStreamAPI.login(email, password);
    currentUser = user;
    updateUIForUser(user);
    closeAuthModal();
    showToast('Welcome back, ' + user.name + '!', 'success');
    // Sync cloud favorites
    syncCloudFavorites();
  } catch (err) {
    showAuthError(err.message || 'Login failed');
  } finally {
    btn.disabled = false;
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.auth-submit');
  btn.disabled = true;
  try {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const user = await GoalStreamAPI.register(email, password, name);
    currentUser = user;
    updateUIForUser(user);
    closeAuthModal();
    showToast('Account created! Welcome, ' + user.name, 'success');
  } catch (err) {
    showAuthError(err.message || 'Registration failed');
  } finally {
    btn.disabled = false;
  }
}

async function handleForgotPassword(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.auth-submit');
  btn.disabled = true;
  try {
    const email = document.getElementById('forgotEmail').value;
    await fetch(`${GoalStreamAPI.API_BASE || 'http://localhost:3000/api'}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    showToast('If an account exists, a reset email was sent', 'info');
    switchAuthTab('login');
  } catch (err) {
    showAuthError('Failed to send reset email');
  } finally {
    btn.disabled = false;
  }
}

function updateUIForUser(user) {
  // Update avatar
  const avatarBtn = document.getElementById('userAvatarBtn');
  if (avatarBtn) {
    const img = avatarBtn.querySelector('img');
    if (img) img.src = user.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=00c853&color=000&bold=true`;
    img.alt = user.name;
  }

  // Update dropdown
  const dropdown = document.getElementById('userDropdown');
  if (dropdown) {
    const firstLink = dropdown.querySelector('a');
    if (firstLink) firstLink.innerHTML = `<i class="fas fa-user"></i> ${user.name}`;
  }

  // Update profile page
  const profileName = document.querySelector('.profile-name');
  const profileEmail = document.querySelector('.profile-email');
  const profileBadge = document.querySelector('.profile-badge');
  const profileAvatar = document.querySelector('.profile-avatar img');

  if (profileName) profileName.textContent = user.name;
  if (profileEmail) profileEmail.textContent = user.email;
  if (profileBadge) profileBadge.textContent = user.subscription_tier === 'pro' ? '⚽ PRO MEMBER' : '⚽ FREE MEMBER';
  if (profileAvatar) {
    profileAvatar.src = user.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=00c853&color=000&bold=true&size=90`;
    profileAvatar.alt = user.name;
  }

  // Update nav actions to show logout instead of login
  const navActions = document.querySelector('.nav-actions');
  if (navActions && !document.getElementById('logoutBtn')) {
    const logoutBtn = document.createElement('button');
    logoutBtn.id = 'logoutBtn';
    logoutBtn.className = 'btn-icon';
    logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i>';
    logoutBtn.onclick = handleLogout;
    logoutBtn.setAttribute('aria-label', 'Sign out');
    navActions.appendChild(logoutBtn);
  }
}

function handleLogout() {
  GoalStreamAPI.logout();
  currentUser = null;
  // Reset UI to guest state
  const avatarBtn = document.getElementById('userAvatarBtn');
  if (avatarBtn) {
    const img = avatarBtn.querySelector('img');
    if (img) {
      img.src = 'https://ui-avatars.com/api/?name=Guest&background=5a6e5a&color=fff&bold=true';
      img.alt = 'Guest';
    }
  }
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.remove();
  showToast('Signed out', 'info');
}

async function syncCloudFavorites() {
  try {
    const cloudFavs = await GoalStreamAPI.loadCloudFavorites();
    // Merge with local
    const localFavs = JSON.parse(localStorage.getItem('gs_favorites') || '[]');
    const merged = [...new Set([...localFavs, ...cloudFavs])];
    localStorage.setItem('gs_favorites', JSON.stringify(merged));
    favorites = merged.map(String);
    if (currentPage === 'favorites') renderFavorites();
  } catch {}
}

// Override toggleFav to sync to cloud when logged in
const originalToggleFav = window.toggleFav;
window.toggleFav = async function(id) {
  originalToggleFav(id);
  if (currentUser) {
    const match = liveMatches.find(m => String(m.id) === String(id));
    if (match) {
      const isFav = favorites.includes(String(id));
      try {
        if (isFav) {
          await GoalStreamAPI.addCloudFavorite(match);
        } else {
          await GoalStreamAPI.removeCloudFavorite(id);
        }
      } catch {}
    }
  }
};

// Override navigate to load real data when on profile page
const originalNavigate = window.navigate;
window.navigate = function(page, opts = {}) {
  originalNavigate(page, opts);
  if (page === 'profile' && currentUser) {
    GoalStreamAPI.getMe().then(data => {
      if (data.user) updateUIForUser(data.user);
      if (data.preferences) updatePreferencesUI(data.preferences);
    }).catch(() => {});
  }
};

function updatePreferencesUI(prefs) {
  const toggles = document.querySelectorAll('.toggle input');
  const keys = ['match_alerts', 'goal_alerts', 'transfer_news', 'highlight_releases', 'autoplay', 'hd_quality'];
  toggles.forEach((input, i) => {
    if (keys[i] && prefs[keys[i]] !== undefined) {
      input.checked = prefs[keys[i]];
    }
  });
}

// Add preference saving
function setupPreferenceSaving() {
  document.querySelectorAll('.toggle input').forEach(input => {
    input.addEventListener('change', async () => {
      if (!currentUser) {
        showToast('Sign in to save preferences', 'info');
        return;
      }
      const key = input.closest('.setting-row').querySelector('h5').textContent.toLowerCase().replace(/\s+/g, '_');
      const mapping = {
        'match_alerts': 'match_alerts',
        'goal_alerts': 'goal_alerts',
        'transfer_news': 'transfer_news',
        'highlight_releases': 'highlight_releases',
        'auto-play': 'autoplay',
        'hd_quality': 'hd_quality',
      };
      const prefKey = mapping[key];
      if (prefKey) {
        try {
          await GoalStreamAPI.updatePreferences({ [prefKey]: input.checked });
          showToast('Preference saved', 'success');
        } catch {}
      }
    });
  });
}

// Stripe checkout
async function startStripeCheckout(plan) {
  if (!currentUser) {
    openAuthModal('login');
    showToast('Sign in to subscribe', 'info');
    return;
  }
  try {
    const res = await fetch('http://localhost:3000/api/payments/checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${JSON.parse(localStorage.getItem('gs_auth') || '{}').accessToken}`,
      },
      body: JSON.stringify({ plan }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      showToast('Checkout failed', 'error');
    }
  } catch {
    showToast('Payment service unavailable', 'error');
  }
}

// Focus trap helper
function trapFocus(element) {
  const focusable = element.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  first.focus();
  element.addEventListener('keydown', function(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initAuthUI();
  setupPreferenceSaving();

  // Add sign-in button to nav for guests
  const navActions = document.querySelector('.nav-actions');
  if (navActions) {
    const signInBtn = document.createElement('button');
    signInBtn.id = 'signInBtn';
    signInBtn.className = 'btn-icon';
    signInBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i>';
    signInBtn.onclick = () => openAuthModal('login');
    signInBtn.setAttribute('aria-label', 'Sign in');
    navActions.insertBefore(signInBtn, navActions.firstChild);
  }
});

// Expose
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.startStripeCheckout = startStripeCheckout;
