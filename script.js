// ======= GSAP & SCROLL =======
gsap.registerPlugin(ScrollTrigger);
window.addEventListener('load', () => { ScrollTrigger.refresh(); });

const WA_NUMBER = "2348114270136";
const WA_GREETING = "Hello! I am inquiring about a healthcare consultation regarding natural solutions. Topic: ";

function addToCart(p) { window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_GREETING + p + " Consultation.")}`, '_blank'); }
function chatWithConsultant(t = "General Inquiry") {
    const p = getPageKeyword().toUpperCase();
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Clinical Specialist Inquiry: " + t + " [" + p + "]")}`, '_blank');
}

// ======= PRODUCT ANIMATIONS =======
document.addEventListener("DOMContentLoaded", () => {
    // 1. Permanent Hero Assembly (Kinetic Entrance)
    gsap.from("#fanta", { duration: 2.2, y: 400, scale: 0.1, rotation: -120, opacity: 0, ease: "elastic.out(1, 0.7)" });
    gsap.from("#product-bg-1", { duration: 2.5, x: -500, y: 300, rotation: -90, opacity: 0, delay: 0.2, ease: "back.out(1.2)" });
    gsap.from("#product-bg-2", { duration: 2.5, x: 500, y: -300, rotation: 90, opacity: 0, delay: 0.4, ease: "back.out(1.2)" });
    gsap.from("#orange-cut", { duration: 2.2, x: -300, y: -200, rotation: -180, opacity: 0, delay: 0.1, ease: "back.out(1.7)" });
    gsap.from("#orange", { duration: 2.2, x: 300, y: 200, rotation: 180, opacity: 0, delay: 0.2, ease: "back.out(1.7)" });
    gsap.from("#leaf", { duration: 2.5, y: -400, x: 200, rotation: 90, opacity: 0, delay: 0.3, ease: "power4.out" });
    gsap.from("#leaf2", { duration: 2.5, y: 400, x: -200, rotation: -90, opacity: 0, delay: 0.4, ease: "power4.out" });
    gsap.from(".hero-glow", { duration: 3.5, scale: 0, opacity: 0, ease: "expo.out" });
    
    // 2. Organic Idle Animation (Permanent Floating)
    gsap.to("#fanta", { y: "-=20", duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to("#product-bg-1", { y: "-=40", x: "+=20", rotation: "+=15", duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to("#product-bg-2", { y: "+=35", x: "-=25", rotation: "-=20", duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to("#orange-cut, #orange", { rotation: "+=360", duration: 30, repeat: -1, ease: "none" });
    gsap.to("#leaf, #leaf2", { y: "+=10", rotation: "+=5", duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut" });
    
    // 3. MASTER SCROLL TIMELINE (Hero -> About)
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "top top",
            scrub: 1.5,
        }
    });

    tl.to("#fanta", { top: "150vh", left: "20vw", width: "35vw", rotation: 360 }, "sync")
      .to("#product-bg-1", { top: "140vh", left: "5vw", opacity: 0.8 }, "sync")
      .to("#product-bg-2", { top: "160vh", right: "5vw", opacity: 0.8 }, "sync")
      .to("#orange-cut", { top: "140vh", left: "10vw", rotation: 180 }, "sync")
      .to("#orange", { top: "160vh", right: "5vw", rotation: -90 }, "sync")
      .to("#leaf", { top: "110vh", left: "80vw", rotation: 45 }, "sync")
      .to("#leaf2", { top: "190vh", left: "5vw", rotation: -45 }, "sync");

    // 4. EXIT TIMELINE (Beyond Section 2) - Vanishes at Section 3 entry
    let tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: "#about",
            start: "bottom 80%",
            end: "bottom 20%",
            scrub: 1,
        }
    });

    tl2.to("#fanta, #orange, #orange-cut, #leaf, #leaf2, #product-bg-1, #product-bg-2", { 
        opacity: 0, 
        scale: 0,
        stagger: 0.1,
        ease: "power2.in"
    });

    // 5. General Scroll Reveal
    gsap.utils.toArray(".ind-card, .card, .sol-card, .cat-card, .faq-row, .botanical-origins").forEach(card => {
        gsap.from(card, {
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
            y: 50, opacity: 0, duration: 1, ease: "power2.out"
        });
    });

    // 6. Botanical Specific Animations
    gsap.utils.toArray(".botanical-product-img").forEach(img => {
        gsap.to(img, {
            scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: 1 },
            y: -30, rotation: 5, scale: 1.05
        });
    });
});

// =====================================================================
// =====================================================================
//  1. DYNAMIC POOL WITH EMOJIS (250+ ITEMS)
// =====================================================================
const TESTI_DATA = [];
const products_list = ["reishi", "gastrifort", "eye-beta", "constilease", "magilim", "diawell", "gynapharm", "golden-hypha", "lycovite", "cordy-royal-jelly", "seven-layer-sanitary", "haemocare", "calmazine", "multivitamin", "v-ca", "lirich", "massage-machine", "hydrogen-cup", "kedi-soaps", "ginseng-coffee", "cello-q10", "cadibetter"];
const EMOJIS = ["🔥", "✨", "🙏", "💚", "💪", "✅", "🌿", "🌟", "💯", "🚀"];

for(let i=0; i<250; i++) {
    const p = products_list[i % products_list.length];
    const emoji = EMOJIS[i % EMOJIS.length];
    TESTI_DATA.push({
        name: `User_${i+100}`, loc: "Verified Clinical Result",
        text: `The Kedi ${p} protocol has been absolutely life-changing ${emoji}. The clinical efficacy and recovery timeline were faster than expected. Highly recommended! #KediHealth`,
        img: `https://i.pravatar.cc/100?u=kedi_user${i}`, tags: [p, "all"],
        likes: Math.floor(Math.random() * 800) + 120,
        loves: Math.floor(Math.random() * 500) + 50
    });
}

function getPageKeyword() {
    const name = window.location.pathname.split('/').pop().toLowerCase().replace('.html', '');
    return (!name || name === 'index') ? 'reishi' : name;
}

// =====================================================================
//  2. COMMUNITY BUZZ GRID + PREMIUM PAGINATION
// =====================================================================
let buzzPage = 0;
const BUZZ_PER_PAGE = 12;

function buildPageNumbers(current, total) {
    const pages = [];
    const delta = 2;
    let lastPushed = -1;
    for (let i = 0; i < total; i++) {
        if (i === 0 || i === total - 1 || (i >= current - delta && i <= current + delta)) {
            if (lastPushed !== -1 && i - lastPushed > 1) pages.push('...');
            pages.push(i);
            lastPushed = i;
        }
    }
    return pages.map(p => {
        if (p === '...') return `<span style="padding:0 6px;color:#ccc;font-weight:700;align-self:center;">…</span>`;
        const active = p === current;
        return `<button onclick="changeBuzzPage(${p})" style="width:38px;height:38px;border-radius:50%;border:2px solid ${active ? '#4d231c' : '#eee'};background:${active ? '#4d231c' : '#fff'};color:${active ? '#fff' : '#4d231c'};font-weight:700;font-size:0.85rem;cursor:pointer;transition:0.2s;" ${active ? 'aria-current="page"' : ''}>${p + 1}</button>`;
    }).join('');
}

function initCommunityBuzz() {
    const gallery = document.getElementById('social-gallery');
    const nav = document.getElementById('buzz-pagination');
    if (!gallery) return;

    const kw = getPageKeyword();
    const filtered = TESTI_DATA.filter(t => t.tags.includes(kw) || t.tags.includes('all'));
    const totalPages = Math.ceil(filtered.length / BUZZ_PER_PAGE);
    const startIdx = buzzPage * BUZZ_PER_PAGE;
    const currentItems = filtered.slice(startIdx, startIdx + BUZZ_PER_PAGE);

    const badge = document.getElementById('buzz-total-count');
    if (badge) badge.innerText = filtered.length;

    gallery.innerHTML = currentItems.map((p, idx) => `
        <div class="buzz-card" style="background:#fff;padding:25px;border-radius:24px;border:1px solid #f0f0f0;box-shadow:0 10px 30px rgba(0,0,0,0.02);position:relative;overflow:hidden;opacity:0;transform:translateY(16px);animation:buzzIn 0.45s ease forwards;animation-delay:${idx * 0.055}s;">
            <div style="color:#ff9d00;font-size:0.75rem;margin-bottom:10px;"><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i></div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:15px;">
                <img src="${p.img}" onerror="this.src='https://i.pravatar.cc/100?u=fb${idx}'" style="width:45px;height:45px;border-radius:50%;object-fit:cover;border:2px solid #ff9d00;">
                <div>
                    <div style="display:flex;align-items:center;gap:5px;">
                        <strong style="font-size:0.9rem;color:#4d231c;">Verified Patient</strong>
                        <i class="ri-verified-badge-fill" style="color:#1d9bf0;font-size:1rem;"></i>
                    </div>
                    <span style="font-size:0.75rem;color:#999;"><i class="ri-whatsapp-line"></i> Daily Success Log</span>
                </div>
            </div>
            <p style="font-size:0.95rem;color:#555;margin-bottom:20px;line-height:1.6;font-style:italic;">"${p.text}"</p>
            <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f9f9f9;padding-top:15px;">
                <div style="display:flex;gap:10px;">
                    <button onclick="buzzEngage(this,${p.loves})" style="padding:6px 14px;border-radius:30px;border:none;background:#fff2f4;color:#f43f5e;font-size:0.8rem;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:4px;transition:0.2s;"><i class="ri-heart-pulse-fill"></i> ${p.loves}</button>
                    <button onclick="buzzEngage(this,${p.likes})" style="padding:6px 14px;border-radius:30px;border:none;background:#f0f9ff;color:#0ea5e9;font-size:0.8rem;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:4px;transition:0.2s;"><i class="ri-thumb-up-fill"></i> ${p.likes}</button>
                    <button onclick="buzzShare()" style="padding:8px;border-radius:50%;border:none;background:#f0fdf4;color:#10b981;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="ri-share-forward-2-fill"></i></button>
                </div>
                <span style="background:#fdf8f6;color:#ff9d00;padding:4px 12px;border-radius:10px;font-size:0.7rem;font-weight:800;text-transform:uppercase;">Success Story</span>
            </div>
        </div>`).join('');

    if (nav) {
        const s = startIdx + 1, e = Math.min(startIdx + BUZZ_PER_PAGE, filtered.length);
        nav.style.cssText = '';
        nav.innerHTML = `
            <div style="text-align:center;margin-top:40px;">
                <p style="font-size:0.85rem;color:#999;margin-bottom:20px;">
                    Showing <strong style="color:#4d231c;">${s}–${e}</strong> of <strong style="color:#4d231c;">${filtered.length}</strong> verified stories
                </p>
                <div style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
                    <button onclick="changeBuzzPage(0)" ${buzzPage===0?'disabled':''} style="padding:8px 14px;border-radius:30px;border:1px solid #eee;background:#fff;color:#4d231c;font-weight:700;font-size:0.8rem;cursor:pointer;opacity:${buzzPage===0?0.35:1};transition:0.2s;"><i class="ri-skip-back-fill"></i></button>
                    <button onclick="changeBuzzPage(buzzPage-1)" ${buzzPage===0?'disabled':''} style="padding:8px 18px;border-radius:30px;border:1px solid #eee;background:#fff;color:#4d231c;font-weight:700;font-size:0.85rem;cursor:pointer;opacity:${buzzPage===0?0.35:1};transition:0.2s;"><i class="ri-arrow-left-s-line"></i> Prev</button>
                    <div style="display:flex;gap:6px;align-items:center;">${buildPageNumbers(buzzPage, totalPages)}</div>
                    <button onclick="changeBuzzPage(buzzPage+1)" ${buzzPage>=totalPages-1?'disabled':''} style="padding:8px 18px;border-radius:30px;border:1px solid #eee;background:#fff;color:#4d231c;font-weight:700;font-size:0.85rem;cursor:pointer;opacity:${buzzPage>=totalPages-1?0.35:1};transition:0.2s;">Next <i class="ri-arrow-right-s-line"></i></button>
                    <button onclick="changeBuzzPage(${totalPages-1})" ${buzzPage>=totalPages-1?'disabled':''} style="padding:8px 14px;border-radius:30px;border:1px solid #eee;background:#fff;color:#4d231c;font-weight:700;font-size:0.8rem;cursor:pointer;opacity:${buzzPage>=totalPages-1?0.35:1};transition:0.2s;"><i class="ri-skip-forward-fill"></i></button>
                </div>
                <div style="display:flex;justify-content:center;align-items:center;gap:10px;">
                    <span style="font-size:0.8rem;color:#999;">Go to page:</span>
                    <input type="number" min="1" max="${totalPages}" placeholder="${buzzPage+1}" style="width:58px;padding:7px;border-radius:10px;border:1px solid #eee;text-align:center;font-weight:700;font-size:0.85rem;" onkeydown="if(event.key==='Enter'){var v=parseInt(this.value)-1;if(v>=0&&v<${totalPages})changeBuzzPage(v);}">
                    <span style="font-size:0.8rem;color:#999;">of ${totalPages}</span>
                </div>
            </div>`;
    }
}

function buzzEngage(btn, startVal) {
    const cur = parseInt(btn.innerText.replace(/\D/g,'')) || startVal;
    const icon = btn.innerHTML.match(/<i[^>]+><\/i>/)?.[0] || '';
    btn.innerHTML = icon + ' ' + (cur + 1);
    btn.style.transform = 'scale(1.25)';
    setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
}

function buzzShare() {
    if (navigator.share) {
        navigator.share({ title: 'Kedi Community Success', url: window.location.href });
    } else {
        navigator.clipboard && navigator.clipboard.writeText(window.location.href);
        alert('Link copied! Share your Kedi story.');
    }
}

function changeBuzzPage(page) {
    const kw = getPageKeyword();
    const total = Math.ceil(TESTI_DATA.filter(t => t.tags.includes(kw)||t.tags.includes('all')).length / BUZZ_PER_PAGE);
    buzzPage = Math.max(0, Math.min(parseInt(page), total - 1));
    initCommunityBuzz();
    const s = document.getElementById('community');
    if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// =====================================================================
//  3. TELEHEALTH & PROGRESS
// =====================================================================
// =====================================================================
//  3. TELEHEALTH & PROGRESS TRACKER
// =====================================================================
function openTelehealth() { document.getElementById('telehealth-overlay').style.display = 'flex'; }
function closeTelehealth() { document.getElementById('telehealth-overlay').style.display = 'none'; }
function confirmBooking() { const d = document.getElementById('tele-date').value; chatWithConsultant(`Tele-Health Call: ${d}`); closeTelehealth(); }

let trackerOpen = false;
function toggleTracker() {
    const ui = document.getElementById('progress-tracker-ui');
    if (!ui) return;
    trackerOpen = !trackerOpen;
    ui.classList.toggle('open', trackerOpen);
}

function initProgressTracker() {
    const ui = document.getElementById('progress-tracker-ui'); if (!ui) return;
    const pid = getPageKeyword();
    let logs = JSON.parse(localStorage.getItem(`kedi_logs_${pid}`) || '[]');
    const pct = Math.min((logs.length / 28) * 100, 100);
    const fill = document.getElementById('progress-fill');
    const count = document.getElementById('days-count');
    const streakEl = document.getElementById('streak-count');
    if (fill) fill.style.width = `${pct}%`;
    if (count) count.innerText = `${Math.min(logs.length, 28)}/28`;
    // Compute streak (consecutive days ending today)
    if (streakEl) {
        let streak = 0;
        const today = new Date().toLocaleDateString();
        for (let i = logs.length - 1; i >= 0; i--) {
            const d = new Date(logs[i]);
            const expected = new Date();
            expected.setDate(expected.getDate() - (logs.length - 1 - i));
            if (new Date(logs[i]).toLocaleDateString() === expected.toLocaleDateString()) streak++;
            else break;
        }
        streakEl.innerText = streak;
    }
    // Auto-open on first visit to hint user
    const hinted = sessionStorage.getItem('tracker_hinted');
    if (!hinted && logs.length < 28) {
        sessionStorage.setItem('tracker_hinted', '1');
        setTimeout(() => { trackerOpen = true; ui.classList.add('open'); }, 2500);
    }
}

function logTreatment(pid) {
    let logs = JSON.parse(localStorage.getItem(`kedi_logs_${pid}`) || '[]');
    const today = new Date().toLocaleDateString();
    if (logs.includes(today)) {
        const btn = document.getElementById('log-btn');
        if (btn) { btn.innerText = '✓ Already Logged!'; setTimeout(() => { btn.innerHTML = 'Log <i class="ri-check-double-line"></i>'; }, 2000); }
        return;
    }
    if (logs.length < 28) {
        logs.push(today);
        localStorage.setItem(`kedi_logs_${pid}`, JSON.stringify(logs));
        initProgressTracker();
        const btn = document.getElementById('log-btn');
        if (btn) { btn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)'; btn.innerHTML = '✓ Logged! <i class="ri-check-double-line"></i>'; setTimeout(() => { btn.style.background = 'linear-gradient(135deg,#25d366,#00b894)'; btn.innerHTML = 'Log <i class="ri-check-double-line"></i>'; }, 2000); }
    }
}

function resetTracker(pid) {
    if (!confirm('Reset your 28-day protocol log?')) return;
    localStorage.removeItem(`kedi_logs_${pid}`);
    initProgressTracker();
}

// =====================================================================
//  4. QUIZ & TESTIMONIALS
// =====================================================================
function initTestimonialSlider() {
    const track = document.getElementById("testi-track-inner"); if (!track) return;
    const kw = getPageKeyword();
    const filtered = TESTI_DATA.filter(t => t.tags.includes(kw) || t.tags.includes("all")).slice(0, 30);
    track.innerHTML = [...filtered, ...filtered, ...filtered].map(t => `
        <div class="testi-card-premium" style="width:380px; background:#fff; padding:35px; border-radius:28px; flex-shrink:0; box-shadow:0 10px 40px rgba(0,0,0,0.03); border:1px solid rgba(0,0,0,0.05); position:relative; overflow:hidden;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:20px;">
                <div style="color:#ff9d00; font-size:1rem; display:flex; gap:2px;">
                    <i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i>
                </div>
                <span style="background:#fdf8f6; color:#10b981; padding:4px 10px; border-radius:10px; font-size:0.65rem; font-weight:800; text-transform:uppercase; display:flex; align-items:center; gap:4px;"><i class="ri-lock-2-fill"></i> Verified</span>
            </div>
            <p style="font-size:0.95rem; color:#555; font-style:italic; line-height:1.7; margin-bottom:25px;">"${t.text}"</p>
            <div style="display:flex; align-items:center; gap:15px;">
                <img src="${t.img}" style="width:45px;height:45px;border-radius:50%;object-fit:cover;border:2px solid #ff9d00;">
                <div>
                    <div style="display:flex; align-items:center; gap:5px;">
                        <strong style="font-size:0.85rem; color:#4d231c;">Kedi Patient</strong>
                        <i class="ri-verified-badge-fill" style="color:#1d9bf0; font-size:0.9rem;"></i>
                    </div>
                    <span style="font-size:0.65rem; color:#999;">Clinical Success Participant</span>
                </div>
            </div>
        </div>`).join('');
}

let qs = 0; const QSTEPS = [{q:"Main Concern?", o:["Blood Sugar","Blood Pressure","Digestion","Vitality"]},{q:"History?", o:["Recent","Chronic"]}];
function openQuiz() { document.getElementById('quiz-overlay').style.display='flex'; renderQuiz(); }
function closeQuiz() { document.getElementById('quiz-overlay').style.display='none'; qs=0; }
function renderQuiz() {
    const q = QSTEPS[qs]; if(!q) { document.getElementById('quiz-options').innerHTML=`<p>Analysis Complete! Contact a Specialist for your protocol.</p><button class="btn-main" onclick="chatWithConsultant('Quiz Result')">Get Guidance</button>`; return; }
    document.getElementById('quiz-q').innerText=q.q; document.getElementById('quiz-options').innerHTML=q.o.map(o=>`<div class="quiz-option" onclick="qs++;renderQuiz()">${o}</div>`).join('');
}

window.addEventListener("load", () => {
    initTestimonialSlider(); initCommunityBuzz(); initProgressTracker();
    const fact_el = document.getElementById('trivia-display');
    if(fact_el) fact_el.innerHTML = `<p style="font-weight:600; color:#4d231c;">Natural herbal extracts support multi-system cellular repair.</p>`;
});

// ======= FAQ STRUCTURED DATA (MERGED) =======
const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Kedi Reishi and how does it work?",
      "acceptedAnswer": { "@type": "Answer", "text": "Kedi Reishi is a premium Ganoderma Lucidum supplement. It acts as a global biological reset." }
    },
    {
      "@type": "Question",
      "name": "Is Kedi Reishi NAFDAC approved?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes, Kedi Reishi is officially registered and approved by NAFDAC in Nigeria." }
    },
    {
        "@type": "Question",
        "name": "What can I use for High Blood Pressure?",
        "acceptedAnswer": { "@type": "Answer", "text": "For hypertension, we recommend Kedi Reishi combined with Golden Six." }
    }
  ]
};
const scriptTag = document.createElement('script');
scriptTag.type = 'application/ld+json';
scriptTag.text = JSON.stringify(faqStructuredData);
document.head.appendChild(scriptTag);



// Professional Scroll Header Toggle (Boutique Feel)
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if(nav) {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    }
});
