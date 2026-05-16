
/* ============================================================
   CopyAI Pro — Interactive App Logic
   ============================================================ */

// ── Cursor Glow ──────────────────────────────────────────────
const glow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

// ── Navbar scroll ────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hamburger ────────────────────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  links.style.flexDirection = 'column';
  links.style.position = 'absolute';
  links.style.top = '70px';
  links.style.left = '0';
  links.style.right = '0';
  links.style.background = 'rgba(5,5,16,0.98)';
  links.style.padding = '1rem 2rem';
  links.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
});

// ── Particle Canvas ──────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '#6366f1' : '#ec4899';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    // draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#6366f1';
          ctx.globalAlpha = (1 - dist/100) * 0.08;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    particles.forEach(p => { p.update(); p.draw(); });
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();
})();

// ── Counter Animation ────────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

// ── Intersection Observer ────────────────────────────────────
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // counters
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .step, #hero').forEach(el => io.observe(el));
// observe hero for counters
io.observe(document.getElementById('hero'));

// ── Tilt Effect on Feature Cards ────────────────────────────
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y*8}deg) rotateY(${x*8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── Hero Chat Mockup ─────────────────────────────────────────
const heroChatBody = document.getElementById('chat-body');
const heroDemoInput = document.getElementById('demo-input');
const heroDemoSend  = document.getElementById('demo-send');

const heroConvo = [
  { role: 'bot', text: "👋 Hey! I'm your AI Copywriter. Ask me to write anything — product descriptions, chat replies, CTAs, you name it!" },
];

const heroBotReplies = {
  default: [
    "✨ Here's a high-converting version: *\"Don't miss out — your cart is waiting! Complete your order now and get 10% off with code COMEBACK.\"*",
    "🎯 Crafted for maximum engagement: *\"Hey [Name], we noticed you left something behind. Your items are almost gone — grab them before they sell out!\"*",
    "💬 Personalized reply: *\"We'd love to help! Our team is available 24/7. What can we assist you with today?\"*",
    "🚀 Power copy incoming: *\"Transform your workflow in minutes. Join 10,000+ teams already saving 5 hours a week.\"*",
    "⚡ Conversion-optimized: *\"Limited time offer: Get 3 months free when you upgrade today. No credit card required.\"*",
  ]
};

function addHeroMsg(role, text) {
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  div.innerHTML = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
  heroChatBody.appendChild(div);
  heroChatBody.scrollTop = heroChatBody.scrollHeight;
}

heroConvo.forEach(m => addHeroMsg(m.role, m.text));

let heroReplyIdx = 0;
function sendHeroMessage() {
  const val = heroDemoInput.value.trim();
  if (!val) return;
  addHeroMsg('user', val);
  heroDemoInput.value = '';
  setTimeout(() => {
    const replies = heroBotReplies.default;
    addHeroMsg('bot', replies[heroReplyIdx % replies.length]);
    heroReplyIdx++;
  }, 800);
}

heroDemoSend.addEventListener('click', sendHeroMessage);
heroDemoInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendHeroMessage(); });

// ── Demo Section ─────────────────────────────────────────────
const scenarios = {
  ecommerce: {
    title: 'E-Commerce Assistant',
    desc: 'AI that upsells, cross-sells, and recovers abandoned carts — all through natural conversation.',
    bullets: ['✓ Personalized product recommendations', '✓ Cart abandonment recovery', '✓ Post-purchase upsell flows'],
    greeting: "🛍️ Welcome! I'm your AI shopping assistant. I can help you find the perfect product, recover abandoned carts, or craft irresistible upsell messages. What would you like to create?",
    quickReplies: ['Write a cart recovery message', 'Create a product recommendation', 'Draft an upsell offer'],
    responses: {
      'cart': "🛒 **Cart Recovery Copy:**\n\n\"Hey [Name]! Your cart misses you 💔 You left behind some amazing items. Complete your order in the next 2 hours and we'll throw in FREE shipping. Your items are almost sold out!\"\n\n*Conversion rate: +34% vs generic reminders*",
      'product': "🎯 **Product Recommendation:**\n\n\"Based on your recent purchase, we think you'll love our [Product]. Customers who bought [Previous Item] rated this 4.9/5 ⭐ — and it's 20% off today only!\"\n\n*Click-through rate: +67%*",
      'upsell': "💰 **Upsell Message:**\n\n\"You're one step away from VIP status! Add just $15 more to unlock free priority shipping + a mystery gift 🎁 Upgrade your order now?\"\n\n*Average order value increase: +$28*",
      'default': "✨ Here's compelling e-commerce copy crafted for maximum conversions:\n\n\"Don't wait — only 3 left in stock! 🔥 Customers are viewing this right now. Secure yours before it's gone and enjoy our 30-day hassle-free returns.\"\n\n*Urgency + social proof = 2.4x conversion lift*"
    }
  },
  saas: {
    title: 'SaaS Onboarding',
    desc: 'Reduce churn and boost activation with AI-crafted onboarding messages that actually get read.',
    bullets: ['✓ Personalized onboarding sequences', '✓ Feature adoption nudges', '✓ Churn prevention messages'],
    greeting: "💻 Hi! I specialize in SaaS onboarding copy. I'll help you craft messages that activate users, drive feature adoption, and slash churn. What do you need?",
    quickReplies: ['Write a welcome message', 'Create a feature nudge', 'Draft a churn prevention message'],
    responses: {
      'welcome': "🎉 **Welcome Message:**\n\n\"Welcome to [Product], [Name]! 🚀 You're 3 steps away from your first win. Start with [Key Feature] — 89% of users who try it in week 1 are still with us a year later. Ready?\"\n\n*Activation rate: +52%*",
      'feature': "⚡ **Feature Adoption Nudge:**\n\n\"[Name], did you know [Feature] can save you 3 hours every week? 🕐 Teams using it close 40% more deals. You haven't tried it yet — want a 2-minute walkthrough?\"\n\n*Feature adoption: +78%*",
      'churn': "💙 **Churn Prevention:**\n\n\"We noticed you haven't logged in for a while, [Name]. We've added 5 new features since your last visit — including [Top Feature] that your team would love. Come back and see what's new?\"\n\n*Re-engagement rate: +41%*",
      'default': "🎯 **SaaS Onboarding Copy:**\n\n\"You're almost there, [Name]! Complete your profile to unlock personalized recommendations. It takes 60 seconds and unlocks your full dashboard. Let's finish setup →\"\n\n*Completion rate: +63% vs generic prompts*"
    }
  },
  support: {
    title: 'Customer Support',
    desc: 'Turn support tickets into loyalty moments with empathetic, on-brand AI responses.',
    bullets: ['✓ Empathetic issue resolution', '✓ Escalation prevention', '✓ CSAT-boosting language'],
    greeting: "🎧 Hello! I craft customer support responses that resolve issues AND build loyalty. Every interaction is a chance to turn a frustrated customer into a brand advocate. What scenario shall we tackle?",
    quickReplies: ['Handle a complaint', 'Write a refund response', 'Craft an apology message'],
    responses: {
      'complaint': "🤝 **Complaint Response:**\n\n\"Hi [Name], I completely understand your frustration, and I'm truly sorry this happened. This isn't the experience we want for you. I've escalated this to our senior team and you'll have a resolution within 2 hours. As a token of our apology, here's a $20 credit on us.\"\n\n*CSAT improvement: +28 points*",
      'refund': "💳 **Refund Response:**\n\n\"Hi [Name], I've processed your full refund — it'll appear in 3-5 business days. I've also added a 15% discount to your account for your next order. We'd love another chance to get it right for you.\"\n\n*Retention after refund: +34%*",
      'apology': "💙 **Apology Message:**\n\n\"[Name], we let you down and we own that completely. Our team has identified the root cause and implemented a fix. Here's exactly what happened and what we've done to prevent it: [explanation]. Thank you for your patience — it means everything.\"\n\n*Trust recovery rate: +67%*",
      'default': "✨ **Support Response:**\n\n\"Hi [Name]! Thanks for reaching out — I'm on it right now. I can see your account and I'll have this sorted for you in the next 10 minutes. You're in good hands! 🙌\"\n\n*First-contact resolution: +45%*"
    }
  },
  sales: {
    title: 'Sales Outreach',
    desc: 'AI-crafted outreach that gets replies — personalized, compelling, and never spammy.',
    bullets: ['✓ Personalized cold outreach', '✓ Follow-up sequences', '✓ Objection handling scripts'],
    greeting: "💰 Ready to close more deals? I write sales copy that gets replies — not spam filters. Personalized, value-first, and conversion-optimized. What are we selling today?",
    quickReplies: ['Write a cold outreach', 'Create a follow-up', 'Handle an objection'],
    responses: {
      'cold': "📧 **Cold Outreach:**\n\n\"Hi [Name], I noticed [Company] just [trigger event]. Congrats! We helped [Similar Company] achieve [specific result] in 90 days using [your solution]. Worth a 15-minute chat to see if we can do the same for you?\"\n\n*Reply rate: 34% (industry avg: 8%)*",
      'follow': "🔄 **Follow-Up Message:**\n\n\"[Name], just circling back on my last note. I know your inbox is a warzone 😅 I'll keep this short: [one-line value prop]. If now's not the right time, just say the word and I'll check back in Q2.\"\n\n*Response rate: +52% vs generic follow-ups*",
      'objection': "🛡️ **Objection Handler:**\n\n\"Totally fair — budget is always a consideration. Here's what I'd suggest: let's start with a pilot on just [small scope]. Most clients see ROI within 60 days, which more than covers the investment. Want to see the numbers?\"\n\n*Objection-to-close rate: +38%*",
      'default': "🚀 **Sales Copy:**\n\n\"[Name], quick question: if you could [achieve key outcome] without [main pain point], would that be worth 15 minutes of your time? We've done exactly that for [3 similar companies]. Happy to share how.\"\n\n*Meeting booking rate: +41%*"
    }
  }
};

let currentScenario = 'ecommerce';
const demoMessages = document.getElementById('demo-messages');
const quickRepliesEl = document.getElementById('quick-replies');
const typingInd = document.getElementById('typing-ind');
const demoChatInput = document.getElementById('demo-chat-input');
const demoChatSend = document.getElementById('demo-chat-send');
const scenarioInfo = document.getElementById('scenario-info');

function addDemoMsg(role, text) {
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  div.innerHTML = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
  demoMessages.appendChild(div);
  demoMessages.scrollTop = demoMessages.scrollHeight;
}

function showTyping() {
  typingInd.style.display = 'inline-flex';
}
function hideTyping() {
  typingInd.style.display = 'none';
}

function setQuickReplies(replies) {
  quickRepliesEl.innerHTML = '';
  replies.forEach(r => {
    const btn = document.createElement('button');
    btn.className = 'qr-btn';
    btn.textContent = r;
    btn.addEventListener('click', () => sendDemoMessage(r));
    quickRepliesEl.appendChild(btn);
  });
}

function loadScenario(key) {
  currentScenario = key;
  const s = scenarios[key];
  demoMessages.innerHTML = '';
  quickRepliesEl.innerHTML = '';
  scenarioInfo.innerHTML = `
    <h4>${s.title}</h4>
    <p>${s.desc}</p>
    <ul>${s.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
  `;
  showTyping();
  setTimeout(() => {
    hideTyping();
    addDemoMsg('bot', s.greeting);
    setQuickReplies(s.quickReplies);
  }, 800);
}

function getBotResponse(input, scenario) {
  const s = scenarios[scenario];
  const lower = input.toLowerCase();
  for (const [key, val] of Object.entries(s.responses)) {
    if (key !== 'default' && lower.includes(key)) return val;
  }
  // keyword matching
  if (lower.includes('cart') || lower.includes('abandon')) return s.responses['cart'] || s.responses['default'];
  if (lower.includes('welcome') || lower.includes('onboard')) return s.responses['welcome'] || s.responses['default'];
  if (lower.includes('complaint') || lower.includes('angry') || lower.includes('upset')) return s.responses['complaint'] || s.responses['default'];
  if (lower.includes('cold') || lower.includes('outreach') || lower.includes('email')) return s.responses['cold'] || s.responses['default'];
  return s.responses['default'];
}

function sendDemoMessage(text) {
  const val = text || demoChatInput.value.trim();
  if (!val) return;
  addDemoMsg('user', val);
  demoChatInput.value = '';
  quickRepliesEl.innerHTML = '';
  showTyping();
  const delay = 900 + Math.random() * 600;
  setTimeout(() => {
    hideTyping();
    addDemoMsg('bot', getBotResponse(val, currentScenario));
    setQuickReplies(scenarios[currentScenario].quickReplies);
  }, delay);
}

demoChatSend.addEventListener('click', () => sendDemoMessage());
demoChatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendDemoMessage(); });
document.getElementById('reset-demo').addEventListener('click', () => loadScenario(currentScenario));

document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    loadScenario(pill.dataset.scenario);
  });
});

loadScenario('ecommerce');

// ── Testimonials Slider ──────────────────────────────────────
(function initTestimonials() {
  const track = document.getElementById('testi-track');
  const cards = track.querySelectorAll('.testi-card');
  const dotsEl = document.getElementById('testi-dots');
  let current = 0;
  const total = cards.length;
  const visibleCount = () => window.innerWidth < 640 ? 1 : window.innerWidth < 900 ? 2 : 3;

  // Create dots
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, total - visibleCount()));
    const cardWidth = cards[0].offsetWidth + 24; // gap
    track.style.transform = `translateX(-${current * cardWidth}px)`;
    dotsEl.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  document.getElementById('testi-prev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('testi-next').addEventListener('click', () => goTo(current + 1));

  // Auto-advance
  setInterval(() => goTo((current + 1) % (total - visibleCount() + 1)), 4000);
})();

// ── CTA Form ─────────────────────────────────────────────────
document.getElementById('cta-btn').addEventListener('click', () => {
  const email = document.getElementById('cta-email').value.trim();
  const btn = document.getElementById('cta-btn');
  if (!email || !email.includes('@')) {
    document.getElementById('cta-email').style.borderColor = '#ef4444';
    setTimeout(() => document.getElementById('cta-email').style.borderColor = '', 2000);
    return;
  }
  btn.innerHTML = '<span>🎉 You\'re on the list!</span>';
  btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
  document.getElementById('cta-email').value = '';
  setTimeout(() => {
    btn.innerHTML = '<span>Get Early Access</span><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    btn.style.background = '';
  }, 3000);
});

// ── Scroll Reveal ────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .testi-card, .step, .demo-container, .cta-content').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ── Smooth active nav link ───────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#f0f0ff' : '';
  });
});

// ── Testi avatar colors ──────────────────────────────────────
document.querySelectorAll('.testi-avatar').forEach(el => {
  el.style.background = el.style.getPropertyValue('--bg') || '#6366f1';
  el.style.color = 'white';
});
