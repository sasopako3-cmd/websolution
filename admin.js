/* ─── Admin Panel Logic ─────────────────────────────────────────────── */
'use strict';

const STORAGE_KEY = 'websolution_admin_only_v1';

const DEFAULT_SERVICES = [
  {
    title: '🌐 Site Web Professionnel — 999 DH',
    desc: "Votre vitrine digitale clé en main. Un site web rapide, moderne et optimisé mobile qui transforme les visiteurs en clients.",
    features: ['Design sur-mesure', 'Jusqu\'à 5 pages', 'Mobile 100% responsive', 'Bouton WhatsApp intégré', 'Formulaire de contact', '🎁 HÉBERGEMENT : Serveur partagé — 1 AN OFFERT'],
    stat: "75% des utilisateurs jugent la crédibilité d'une entreprise sur son site web."
  },
  {
    title: '📱 Réseaux Sociaux + SEO — 400 DH/mois',
    desc: "Le combo gagnant : on gère vos réseaux sociaux ET on vous propulse sur Google.",
    features: ['Gestion Facebook + Instagram (12 posts/mois)', 'Contenu visuel pro', 'SEO on-page + off-page', 'Google Maps optimisé', 'Rapport mensuel', '🎁 HÉBERGEMENT : Cloud hosting SEO — inclus'],
    stat: "+60% de trafic en 3 mois pour les entreprises avec réseaux + SEO."
  },
  {
    title: '🚀 Application Sur-Mesure — 4 000 DH',
    desc: "Menu restaurant, location de voitures, catalogue produits — des apps adaptées à votre métier.",
    features: ['App web responsive', 'Panel admin inclus', 'QR Code menu, réservation, e-commerce', 'Base de données sécurisée', 'Formation incluse', '🎁 HÉBERGEMENT : VPS dédié — 6 MOIS OFFERTS + domaine .ma'],
    stat: "+35% de commandes avec menu digital, +50% de réservations avec app en ligne."
  },
  {
    title: '📍 Google Maps Business — 200 DH',
    desc: "Apparaissez sur Google Maps en premier quand on cherche votre activité.",
    features: ['Fiche Google Business optimisée', 'Photos professionnelles', 'Horaires et infos configurées', 'Stratégie avis 5 étoiles', '🎁 Hébergé par Google gratuitement'],
    stat: "46% des recherches Google ont une intention locale."
  },
  {
    title: '👑 Pack Domination Totale — 4 999 DH',
    desc: "Site + App + Réseaux + SEO + Maps — le pack ultime. Vous économisez 1 400 DH.",
    features: ['✅ Site Web Pro', '✅ Application Sur-Mesure', '✅ 3 mois Réseaux + SEO', '✅ Google Maps Business', '✅ Logo et charte graphique', '🎁 HÉBERGEMENT : Cloud premium — 1 AN + domaine + SSL + email pro'],
    stat: "+80% de chiffre d'affaires en moyenne la première année."
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const data = getStorage();
  let logoUrl = data.brand?.logo || null;
  let projects = data.projects || [];
  let services = data.services || JSON.parse(JSON.stringify(DEFAULT_SERVICES));

  /* ── Populate fields ── */
  v('siteName', data.brand?.name || '');
  v('heroLine1', data.brand?.heroLine1 || '');
  v('heroLine2', data.brand?.heroLine2 || '');
  v('heroDesc', data.brand?.heroDesc || '');
  v('promoText', data.promo?.text || '');
  v('promoLink', data.promo?.link || '');
  v('whatsappNumber', data.social?.whatsapp || '');
  v('emailAddr', data.social?.email || '');
  v('instaLink', data.social?.insta || 'https://www.instagram.com/websolution0101');
  v('fbLink', data.social?.fb || '');
  v('price1', data.pricing?.p1 || '');
  v('price2', data.pricing?.p2 || '');
  v('price3', data.pricing?.p3 || '');
  v('price4', data.pricing?.p4 || '');
  v('price5', data.pricing?.p5 || '');

  const promoChk = $('promoEnabled');
  if (promoChk) promoChk.checked = data.promo?.enabled || false;

  /* ── Logo ── */
  if (logoUrl) showLogoPreview(logoUrl);

  $('logoUpload')?.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = ev => { logoUrl = ev.target.result; showLogoPreview(logoUrl); };
    r.readAsDataURL(file);
  });

  $('removeLogoBtn')?.addEventListener('click', () => {
    logoUrl = null;
    const p = $('logoPreview');
    p.src = ''; p.style.display = 'none';
    $('removeLogoBtn').style.display = 'none';
    $('logoUpload').value = '';
  });

  /* ── Services ── */
  renderServicesAdmin(services);

  /* ── Projects ── */
  renderProjectsAdmin(projects, services, logoUrl);

  $('addProjectBtn')?.addEventListener('click', () => {
    projects.push({ title: 'Nouveau Projet', category: '', desc: '', image: '' });
    renderProjectsAdmin(projects);
  });

  /* ── Save ── */
  $('saveBtn')?.addEventListener('click', () => {
    collectServices(services);
    collectProjects(projects);

    const payload = {
      brand: { name: val('siteName'), logo: logoUrl, heroLine1: val('heroLine1'), heroLine2: val('heroLine2'), heroDesc: val('heroDesc') },
      promo: { enabled: $('promoEnabled')?.checked || false, text: val('promoText'), link: val('promoLink') },
      social: { whatsapp: val('whatsappNumber'), email: val('emailAddr'), insta: val('instaLink'), fb: val('fbLink') },
      pricing: { p1: val('price1'), p2: val('price2'), p3: val('price3'), p4: val('price4'), p5: val('price5') },
      services,
      projects
    };

    setStorage(payload);

    const s = $('statusMsg');
    s.textContent = `✓ Enregistré à ${new Date().toLocaleTimeString()}`;
    s.className = 'ok';
  });

  /* ─────────────────────────────────────── helpers ──── */
  function renderServicesAdmin(svcs) {
    const container = $('servicesContainer');
    if (!container) return;
    container.innerHTML = svcs.map((s, i) => `
      <div class="project-item">
        <strong style="font-size:.82rem;color:var(--red);text-transform:uppercase;letter-spacing:.06em;">Service ${i + 1}</strong>
        <div class="field" style="margin-top:.8rem;">
          <label>Titre</label>
          <input type="text" class="svc-title" data-i="${i}" value="${esc(s.title)}">
        </div>
        <div class="field">
          <label>Description</label>
          <textarea class="svc-desc" data-i="${i}" rows="2">${esc(s.desc)}</textarea>
        </div>
        <div class="field">
          <label>Fonctionnalités (une par ligne)</label>
          <textarea class="svc-feat" data-i="${i}" rows="4">${(s.features || []).join('\n')}</textarea>
        </div>
        <div class="field">
          <label>Statistique / chiffre fort</label>
          <input type="text" class="svc-stat" data-i="${i}" value="${esc(s.stat || '')}">
        </div>
      </div>
    `).join('');
  }

  function collectServices(svcs) {
    document.querySelectorAll('.svc-title').forEach(el => svcs[+el.dataset.i].title = el.value);
    document.querySelectorAll('.svc-desc').forEach(el => svcs[+el.dataset.i].desc = el.value);
    document.querySelectorAll('.svc-feat').forEach(el => svcs[+el.dataset.i].features = el.value.split('\n').map(l => l.trim()).filter(Boolean));
    document.querySelectorAll('.svc-stat').forEach(el => svcs[+el.dataset.i].stat = el.value);
  }

  function renderProjectsAdmin(proj) {
    const c = $('projectsContainer');
    if (!c) return;
    c.innerHTML = proj.map((p, i) => `
      <div class="project-item">
        <button type="button" class="remove-btn" data-i="${i}">Supprimer</button>
        <div class="field">
          <label>Titre du projet</label>
          <input type="text" class="p-title" data-i="${i}" value="${esc(p.title)}">
        </div>
        <div class="grid-2">
          <div class="field">
            <label>Catégorie</label>
            <input type="text" class="p-cat" data-i="${i}" value="${esc(p.category)}">
          </div>
          <div class="field">
            <label>Description courte</label>
            <input type="text" class="p-desc" data-i="${i}" value="${esc(p.desc || '')}">
          </div>
        </div>
        <div class="field">
          <label>Image du projet</label>
          <input type="file" class="p-img-file" data-i="${i}" accept="image/*">
          <img class="img-preview" id="pv${i}" src="${p.image || ''}" style="${p.image ? 'display:block;' : ''}">
        </div>
      </div>
    `).join('');

    c.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', () => { proj.splice(+btn.dataset.i, 1); renderProjectsAdmin(proj); });
    });
    c.querySelectorAll('.p-title').forEach(el => el.addEventListener('input', () => proj[+el.dataset.i].title = el.value));
    c.querySelectorAll('.p-cat').forEach(el => el.addEventListener('input', () => proj[+el.dataset.i].category = el.value));
    c.querySelectorAll('.p-desc').forEach(el => el.addEventListener('input', () => proj[+el.dataset.i].desc = el.value));
    c.querySelectorAll('.p-img-file').forEach(el => {
      el.addEventListener('change', () => {
        const i = +el.dataset.i; const f = el.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = ev => { proj[i].image = ev.target.result; const pv = document.getElementById('pv' + i); pv.src = ev.target.result; pv.style.display = 'block'; };
        r.readAsDataURL(f);
      });
    });
  }

  function collectProjects(proj) {
    document.querySelectorAll('.p-title').forEach(el => proj[+el.dataset.i].title = el.value);
    document.querySelectorAll('.p-cat').forEach(el => proj[+el.dataset.i].category = el.value);
    document.querySelectorAll('.p-desc').forEach(el => proj[+el.dataset.i].desc = el.value);
  }

  function showLogoPreview(url) {
    const p = $('logoPreview');
    p.src = url; p.style.display = 'block';
    const rb = $('removeLogoBtn');
    if (rb) rb.style.display = 'inline-flex';
  }
});

/* ─── Utilities ─────────────────────────────────────────────────────── */
function $(id) { return document.getElementById(id); }
function v(id, val) { const el = $(id); if (el) el.value = val; }
function val(id) { return ($(id)?.value || '').trim(); }
function esc(s) { return (s || '').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
function getStorage() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; } }
function setStorage(d) { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); }
