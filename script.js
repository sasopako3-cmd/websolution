'use strict';

const STORAGE_KEY = 'websolution_admin_only_v1';

const DEFAULT_SERVICES = [
  {
    title: '🌐 Site Web Professionnel — 999 DH',
    desc: "Votre vitrine digitale clé en main. Un site web rapide, moderne et optimisé mobile qui transforme les visiteurs en clients. Idéal pour les commerces, restaurants, cliniques et prestataires de services.",
    features: [
      'Design sur-mesure avec votre identité visuelle',
      'Jusqu\'à 5 pages (Accueil, Services, À propos, Contact, etc.)',
      'Mobile & tablette 100% responsive',
      'Bouton WhatsApp intégré — vos clients vous contactent en 1 clic',
      'Formulaire de contact avec notifications',
      '🎁 HÉBERGEMENT : Serveur partagé haute performance — 1 AN OFFERT'
    ],
    stat: "75% des utilisateurs jugent la crédibilité d'une entreprise sur son site web.",
    price: "999 DH"
  },
  {
    title: '📱 Réseaux Sociaux + SEO — 400 DH/mois',
    desc: "Le combo gagnant : on gère vos réseaux sociaux ET on vous propulse sur Google. Pendant que vous servez vos clients, on vous ramène les prochains. Résultats mesurables chaque mois.",
    features: [
      'Gestion complète Facebook + Instagram (12 posts/mois)',
      'Création de contenu visuel professionnel',
      'Optimisation SEO de votre site (on-page + off-page)',
      'Référencement Google Maps (fiche optimisée)',
      'Rapport mensuel de performance avec statistiques',
      'Campagnes publicitaires Meta (budget pub non inclus)',
      '🎁 HÉBERGEMENT : Cloud hosting optimisé SEO — inclus tant que vous êtes abonné'
    ],
    stat: "Les entreprises avec une présence active sur les réseaux + SEO voient +60% de trafic en 3 mois.",
    price: "400 DH/mois"
  },
  {
    title: '🚀 Application Sur-Mesure — 4 000 DH',
    desc: "Des applications web puissantes adaptées à votre métier. Menu digital pour restaurant, plateforme de location de voitures, système de réservation, catalogue produits — tout est possible.",
    features: [
      'Application web responsive (fonctionne sur tous les appareils)',
      'Panel admin pour gérer votre contenu vous-même',
      'Exemples : Menu restaurant avec QR Code, Location de voitures avec réservation, Catalogue e-commerce',
      'Base de données sécurisée pour vos produits/services',
      'Notifications et système de contact intégré',
      'Formation d\'utilisation incluse (on vous montre tout)',
      '🎁 HÉBERGEMENT : VPS dédié haute performance — 6 MOIS OFFERTS + domaine .ma inclus'
    ],
    stat: "Les restaurants avec menu digital voient +35% de commandes. Les loueurs avec app en ligne gagnent +50% de réservations.",
    price: "4 000 DH"
  },
  {
    title: '📍 Google Maps Business — 200 DH',
    desc: "Faites apparaître votre commerce sur Google Maps avec une fiche optimisée. Quand quelqu'un cherche \"restaurant près de moi\" ou \"coiffeur Tanger\" — c'est VOUS qui apparaissez en premier.",
    features: [
      'Création et optimisation de votre fiche Google Business',
      'Photos professionnelles de votre commerce',
      'Horaires, numéro, site web — tout bien configuré',
      'Stratégie pour obtenir des avis 5 étoiles ⭐',
      'Apparition dans les résultats \"près de moi\"',
      '🎁 HÉBERGEMENT : Aucun hébergement nécessaire — c\'est Google qui héberge gratuitement !'
    ],
    stat: "46% des recherches Google ont une intention locale. Sans Google Maps, vous êtes invisible.",
    price: "200 DH"
  },
  {
    title: '👑 Pack Domination Totale — 4 999 DH',
    desc: "Vous voulez TOUT ? Site web + Application + Réseaux Sociaux + SEO + Google Maps — le pack ultime pour écraser la concurrence. On prend tout en charge pendant que vous comptez vos nouveaux clients.",
    features: [
      '✅ Site Web Pro (valeur 999 DH)',
      '✅ Application Sur-Mesure (valeur 4 000 DH)',
      '✅ 3 mois de gestion Réseaux + SEO (valeur 1 200 DH)',
      '✅ Google Maps Business (valeur 200 DH)',
      '✅ Logo et charte graphique complète',
      '✅ Économie totale : vous économisez 1 400 DH',
      '🎁 HÉBERGEMENT : Infrastructure cloud premium — 1 AN COMPLET OFFERT + domaine + SSL + email pro'
    ],
    stat: "Nos clients avec le Pack Domination ont vu leur chiffre d'affaires augmenter de 80% en moyenne la première année.",
    price: "4 999 DH au lieu de 6 399 DH"
  }
];

/* ═══ INIT ═══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  const data = getStorage();
  const svcs = data.services?.length ? data.services : JSON.parse(JSON.stringify(DEFAULT_SERVICES));

  applyBrand(data.brand);
  applyPromo(data.promo);
  applySocial(data.social);
  applyPricing(data.pricing, svcs);
  renderServicesUI(svcs);
  renderProjectsUI(data.projects || []);

  // Contact form
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      submitForm(data.social?.whatsapp || '212717430045');
    });
  }

  // Hero mini form → WhatsApp redirect
  const heroForm = document.getElementById('heroMiniForm');
  if (heroForm) {
    heroForm.addEventListener('submit', e => {
      e.preventDefault();
      const phone = document.getElementById('heroPhone')?.value?.trim();
      if (phone) {
        const waNum = data.social?.whatsapp || '212717430045';
        const msg = `Bonjour websolution ! 👋\nJe suis intéressé par vos services.\nMon numéro: ${phone}\nMerci de me recontacter !`;
        window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');
      }
    });
  }

  // Mobile nav
  const toggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // Scroll reveal
  initReveal();

  // Counter animation
  animateCounter();
});

/* ═══ Brand ══════════════════════════════════════════════════════════ */
function applyBrand(brand) {
  if (!brand) return;
  if (brand.logo) {
    document.querySelectorAll('.brand').forEach(el => {
      el.innerHTML = `<img src="${brand.logo}" alt="Logo" class="brand-logo-img">`;
    });
  }
  if (brand.heroLine1 || brand.heroLine2) {
    const title = document.querySelector('.hero-title');
    if (title) title.innerHTML = `${brand.heroLine1 || 'websolution'}<br>${brand.heroLine2 || 'Agence de<br>communication'}`;
  }
  if (brand.heroDesc) {
    const desc = document.querySelector('.hero-desc');
    if (desc) desc.textContent = brand.heroDesc;
  }
}

/* ═══ Promo ══════════════════════════════════════════════════════════ */
function applyPromo(promo) {
  const banner = document.getElementById('promoBanner');
  if (!banner || !promo?.enabled || !promo.text) return;
  banner.style.display = 'block';
  banner.innerHTML = promo.link ? `<a href="${promo.link}">${promo.text}</a>` : promo.text;
}

/* ═══ Social ═════════════════════════════════════════════════════════ */
function applySocial(social) {
  if (!social) return;
  if (social.insta) { const el = document.getElementById('instaIconLink'); if (el) el.href = social.insta; }
  if (social.fb) { const el = document.getElementById('fbIconLink'); if (el) { el.href = social.fb; el.style.display = 'inline-flex'; } }
  if (social.whatsapp) {
    const wa = document.getElementById('floatingWa');
    if (wa) wa.href = `https://wa.me/${social.whatsapp}`;
    document.querySelectorAll('.phone-text').forEach(el => {
      const num = social.whatsapp.replace(/^212/, '');
      el.textContent = `+212 ${num}`;
    });
    document.querySelectorAll('.top-wa').forEach(el => el.href = `https://wa.me/${social.whatsapp}`);
  }
  if (social.email) {
    document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
      el.href = `mailto:${social.email}`;
      el.textContent = social.email;
    });
  }
}

/* ═══ Pricing ════════════════════════════════════════════════════════ */
function applyPricing(pricing, svcs) {
  if (!pricing) return;
  ['p1', 'p2', 'p3', 'p4', 'p5'].forEach((k, i) => { if (pricing[k] && svcs[i]) svcs[i].price = pricing[k]; });
}

/* ═══ Services (vertical tabs) ═══════════════════════════════════════ */
function renderServicesUI(svcs) {
  const tabsEl = document.getElementById('serviceTabs');
  const contentEl = document.getElementById('serviceContent');
  if (!tabsEl || !contentEl) return;

  tabsEl.innerHTML = svcs.map((s, i) => `
    <div class="service-tab ${i === 0 ? 'active' : ''}" data-tab="${i}" role="button" tabindex="0">
      <span>${s.title}</span>
      <span class="tab-arrow">→</span>
    </div>
  `).join('');

  contentEl.innerHTML = svcs.map((s, i) => {
    const feats = (s.features || []).map(f => `<li><span class="check">✓</span><span>${f}</span></li>`).join('');
    return `
      <div class="service-panel ${i === 0 ? 'active' : ''}" data-panel="${i}">
        <h3>${s.title}</h3>
        <p class="panel-desc">${s.desc || ''}</p>
        <ul class="panel-features">${feats}</ul>
        ${s.stat ? `<div class="panel-stat"><span class="arrow-up">↑</span><p>${s.stat}</p></div>` : ''}
        ${s.price ? `<div class="panel-price-tag"><span class="price-icon-sparkle">⚡</span><span class="price-amount">${s.price}</span></div>` : ''}
        <a href="#contact" class="btn btn-dark">OBTENIR UN DEVIS →</a>
      </div>
    `;
  }).join('');

  tabsEl.querySelectorAll('.service-tab').forEach(tab => {
    const go = () => {
      tabsEl.querySelectorAll('.service-tab').forEach(t => t.classList.remove('active'));
      contentEl.querySelectorAll('.service-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      contentEl.querySelector(`[data-panel="${tab.dataset.tab}"]`)?.classList.add('active');
    };
    tab.addEventListener('click', go);
    tab.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(); });
  });
}

/* ═══ Projects ═══════════════════════════════════════════════════════ */
function renderProjectsUI(projects) {
  const c = document.getElementById('projectsContainer');
  if (!c) return;
  const fallback = [
    { title: "Nour Market", category: "Commerce", desc: "Site vitrine pour un commerce local." },
    { title: "Café Paris", category: "Restaurant", desc: "Menu en ligne et réservations." },
    { title: "Dr. Lahlou", category: "Santé", desc: "Prise de rendez-vous en ligne." }
  ];
  const items = projects.length ? projects : fallback;
  c.innerHTML = items.map(p => `
    <article class="project-card reveal">
      <div class="project-thumb">
        ${p.image ? `<img src="${p.image}" alt="${p.title}">` : `<div style="width:100%;height:210px;background:linear-gradient(135deg,#eee,#ddd);display:flex;align-items:center;justify-content:center;font-size:2rem;color:#bbb;">🌐</div>`}
      </div>
      <div class="project-info">
        <h3>${p.title}</h3>
        <span class="chip">${p.category}</span>
        ${p.desc ? `<p>${p.desc}</p>` : ''}
      </div>
    </article>
  `).join('');
}

/* ═══ Contact submit ═════════════════════════════════════════════════ */
function submitForm(waNumber) {
  const name = (document.getElementById('name')?.value || '').trim();
  const contact = (document.getElementById('contactInfo')?.value || '').trim();
  const service = (document.getElementById('bizType')?.value || '').trim();
  const msg = (document.getElementById('message')?.value || '').trim();
  if (!name || !contact) { alert('Veuillez renseigner votre nom et vos coordonnées.'); return; }
  const text = `Bonjour websolution ! 👋\n\nJe voudrais obtenir un devis.\n\nNom: ${name}\nContact: ${contact}\nService: ${service}\n\nDétails:\n${msg}`;
  fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, contact, service, msg }) }).catch(() => { });
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
}

/* ═══ Scroll reveal ══════════════════════════════════════════════════ */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length || typeof IntersectionObserver === 'undefined') { els.forEach(el => el.classList.add('is-visible')); return; }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/* ═══ Counter animation ══════════════════════════════════════════════ */
function animateCounter() {
  const el = document.querySelector('.counter');
  if (!el) return;
  const target = 2120240443;
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString('fr-FR');
  }, 25);
}

/* ═══ Utils ══════════════════════════════════════════════════════════ */
function getStorage() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; } }
