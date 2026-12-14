const fs = require("fs"), path = require("path"), c = require("./content");
const out = path.join(__dirname, "dist");
const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const urls = [];
const img = (n, alt, cls = "shot") => `<img class="${cls}" src="/assets/img/${n}.webp" alt="${esc(alt)}" loading="lazy">`;
const btn = (t, h = "/contact", k = "") => `<a class="btn ${k}" href="${h}">${t}</a>`;
const sec = (h, body, k = "") => `<section class="${k}"><div class="wrap">${h ? `<h2>${h}</h2>` : ""}${body}</div></section>`;
const list = a => `<ul class="ticks">${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const svc = s => c.services.find(x => x[0] === s);
const cards = a => `<div class="grid">${a.map(s => `<a class="card" href="/services/${s[0]}">${img(s[7], s[1])}<h3>${s[1]}</h3><p>${s[2]}</p></a>`).join("")}</div>`;
const aud = () => c.audiences.map(a => `<article class="split">${img(a[4], a[0])}<div><h3>${a[1]}</h3><p><b>${a[0]}.</b> ${a[2]} ${a[3]}</p>${a[5].map(s => `<a class="chip" href="/services/${s}">${svc(s)[1]}</a>`).join("")}</div></article>`).join("");
const steps = () => `<ol class="steps">${c.process.map(p => `<li><h3>${p[0]}</h3><p>${p[1]}</p></li>`).join("")}</ol>`;
const creds = () => `<h3>Official partners and certifications</h3>${c.credentials.length ? `<div class="chips">${c.credentials.map(x => `<a href="${x.url}"><img src="${x.badge}" alt="${esc(x.name)}" height="70"></a>`).join("")}</div>` : `<p>Credentials are listed here only once they have been earned and verified.</p>`}<h3>Platforms and tools we work with</h3><div class="chips">${c.platforms.map(p => `<span class="chip">${p}</span>`).join("")}</div><p class="small">Listing a platform does not imply partnership or endorsement.</p>`;
const brand = () => `<div class="brand"><h3>StorieSparq</h3><p>Our specialised brand for authors: book writing, editing, formatting, cover design, publishing support, book marketing, audiobook narration and author websites.</p><p>For writers and authors who want support from idea or unfinished manuscript to a polished, promoted book.</p>${btn("Visit StorieSparq", c.storiesparq)}</div>`;
const work = () => c.projects.length ? `<div class="grid">${c.projects.map(p => `<article class="card">${p.image ? `<img class="shot" src="${p.image}" alt="${esc(p.title)}">` : ""}<h3>${p.title}</h3><p>${p.client}. ${p.overview}</p><p>${p.services}</p>${p.outcome ? `<p><b>${p.outcome}</b></p>` : ""}</article>`).join("")}</div>` : `<div class="grid">${["Advertising creatives", "Landing pages", "Campaign projects"].map(t => `<div class="card empty"><h3>${t}</h3><p>Selected work will appear here.</p></div>`).join("")}</div>`;
const quotes = () => c.testimonials.length ? sec("What clients say", `<div class="grid">${c.testimonials.map(t => `<blockquote class="card"><p>${t.quote}</p><b>${t.name}</b>, ${t.role}</blockquote>`).join("")}</div>`) : "";
const postCards = a => `<div class="grid">${a.map(p => `<a class="card post" href="/insights/${p[0]}" data-cat="${p[1]}"><h3>${p[2]}</h3><p>${p[3]}</p><p class="small">${p[1]}</p></a>`).join("")}</div>`;
const nav = [["/", "Home"], ["/about", "About us"], ["/services", "Services"], ["/who-we-help", "Who we help"], ["/portfolio", "Our work"], ["/brands", "Our brands"], ["/partners", "Partners"], ["/insights", "Insights"], ["/contact", "Contact us"]];
const wa = c.whatsapp ? `<a class="wa" href="https://wa.me/${c.whatsapp}">WhatsApp us</a>` : "";

function page(url, title, desc, body, cta = true) {
  urls.push(url);
  const menu = nav.map(([h, t]) => h === "/services" ? `<div class="drop"><a href="${h}">${t}</a><div>${c.services.map(s => `<a href="/services/${s[0]}">${s[1]}</a>`).join("")}</div></div>` : `<a href="${h}">${t}</a>`).join("");
  const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: c.name, email: c.email, sameAs: [c.facebook] });
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | GoalGetters</title><meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">
${host ? `<link rel="canonical" href="${host + url}"><meta property="og:url" content="${host + url}"><meta property="og:image" content="${host}/assets/img/team.webp">` : ""}
<link rel="icon" href="/assets/img/favicon.png"><link rel="apple-touch-icon" href="/assets/img/favicon.png">
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=League+Spartan:wght@600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css"><script type="application/ld+json">${ld}</script></head><body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar"><a href="/"><img src="/assets/img/logo.png" alt="${c.name}" class="logo"></a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav">${menu}${btn("Get started")}</nav></div></header>
<main id="main">${body}${cta ? sec("Let’s work on your growth.", `<p>Tell us about your business. We reply within 24 hours.</p>${btn("Discuss your goals", "/contact", "dark")}`, "lime") : ""}</main>
<footer><div class="wrap cols"><div><img src="/assets/img/logo-light.png" alt="${c.name}" class="logo"><p>${c.tagline}</p></div><div>${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div><div><a href="mailto:${c.email}">${c.email}</a><a href="mailto:${c.email2}">${c.email2}</a><a href="${c.facebook}">Facebook</a><a href="/our-process">Our process</a><a href="/faq">FAQ</a><a href="/privacy-policy">Privacy policy</a><a href="/terms-and-conditions">Terms</a></div></div><p class="wrap small">© ${new Date().getFullYear()} ${c.name}</p></footer>${wa}<script src="/assets/main.js"></script></body></html>`;
  const file = path.join(out, url === "/" ? "index.html" : url.slice(1) + ".html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
const hero = (h, p, image, buttons = btn("Request a consultation")) => `<section class="hero"><div class="wrap split"><div><h1>${h}</h1><p>${p}</p>${buttons}</div>${img(image, "", "shot step")}</div></section>`;

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(__dirname, "assets"), path.join(out, "assets"), { recursive: true });

page("/", "Digital marketing solutions", c.tagline,
  hero("You have a business. Let’s help more people discover it.", "GoalGetters plans, creates, advertises and measures, so your marketing works toward your goals.", "shop", btn("Get started") + btn("Explore our services", "/services", "ghost")) +
  sec("Sound familiar?", `<div class="split"><div>${list(["You spend on ads and cannot tell what is working", "Your pages get views but few enquiries", "Good products stay unseen", "New business relies on referrals"])}</div><div><p>Left alone, these can cost you budget and potential customers. With a clear plan, sound tracking and better creative, you can see where you stand and choose your next move.</p>${btn("Find the right solution", "/services")}</div></div>`) +
  sec("What we do", cards(c.services), "tint") +
  sec("Who we help", `<div class="chips">${c.audiences.map(a => `<a class="chip" href="/who-we-help">${a[0]}</a>`).join("")}</div>`) +
  sec("Why choose GoalGetters", list(["Strategy comes before spending", "Creative, advertising and tracking under one roof", "Clear reports with practical next steps", "Honest expectations from the first conversation"]), "dark") +
  sec("How we work", steps()) + sec("Partners and platforms", creds(), "tint") + sec("Our work", work()) + sec("Our brands", brand(), "tint") + quotes() + sec("Insights", postCards(c.posts)));

page("/about", "About us", "Who GoalGetters Digital Solutions is and how we work.",
  hero("A marketing partner that starts with your goal.", "We combine strategy, advertising, creativity, technology and performance analysis for businesses, creators and organisations.", "team") +
  sec("Mission and vision", `<p>Our mission is to help clients strengthen their online presence and reach the right people. Our vision is a company that ambitious businesses trust to make marketing clear and measurable.</p>`) +
  sec("What we value", list(["Clarity: plain language and visible work", "Honesty: no invented results", "Creativity with a purpose", "Commitment to each client’s goals"]), "tint") + sec("Our approach", steps()));
page("/services", "Our services", "Nine digital marketing services from strategy to analysis.", hero("Choose the help you need.", "Start with one service or connect several.", "ads") + sec("Services", cards(c.services)));
for (const s of c.services) page("/services/" + s[0], s[1], s[2],
  hero(s[1], s[2], s[7]) + sec("The problem it solves", `<p>${s[3]}</p><h3>What is involved</h3>${list(s[4].split(";"))}<h3>What you gain</h3><p>${s[5]}</p><h3>Best for</h3><p>${s[6]}</p>${btn("Tell us about your project", "/contact?service=" + s[0])}`) +
  ({ "landing-page-design": sec("Design example", img("sample-web", "Web page layout for the Halvard clothing brand", "sample")), "graphic-design": sec("Design example", img("sample-ad", "Advert: digital marketing that turns ads into real growth", "sample")) }[s[0]] || "") +
  sec("Related services", cards(c.services.filter(x => x !== s).slice(0, 3)), "tint"));
page("/who-we-help", "Who we help", "Marketing support for online sellers, authors, coaches, real estate and service businesses.", sec("", `<h1>Marketing that fits your business.</h1>${aud()}`));
page("/our-process", "Our process", "Seven steps from consultation to review.", sec("", `<h1>Know what happens next.</h1>${steps()}`));
page("/portfolio", "Our work", "Selected GoalGetters projects.", sec("", `<h1>Our work</h1><p>We publish only genuine projects, with client permission.</p>${work()}`));
page("/partners", "Partners and certifications", "Verified credentials and the platforms we work with.", sec("", `<h1>Partners and certifications</h1>${creds()}`));
page("/brands", "Our brands and solutions", "StorieSparq, our book services brand.", sec("", `<h1>Our brands and solutions</h1>${brand()}`));
page("/insights", "Insights", "Practical notes on ads, tracking and landing pages.", sec("", `<h1>Insights</h1><input id="search" type="search" placeholder="Search articles" aria-label="Search articles"><div class="chips">${["All", ...new Set(c.posts.map(p => p[1]))].map(x => `<button class="chip" data-filter="${x}">${x}</button>`).join("")}</div>${postCards(c.posts)}<p id="none" hidden>No articles match. Try another word.</p>`));
for (const p of c.posts) page("/insights/" + p[0], p[2], p[3], sec("", `<article class="prose"><h1>${p[2]}</h1><p class="small">${p[1]}</p>${p[4].map(t => `<p>${t}</p>`).join("")}</article><h2>Related articles</h2>${postCards(c.posts.filter(x => x !== p))}`));

const field = (n, l, t = "text", req = "required") => `<label>${l}<input name="${n}" type="${t}" ${req}></label>`;
page("/contact", "Contact us", "Send an enquiry to GoalGetters. We reply within 24 hours.", sec("", `<div class="split top"><div><h1>Tell us about your business.</h1><p>We reply within 24 hours. We work remotely with clients worldwide.</p><p><a href="mailto:${c.email}">${c.email}</a><br><a href="mailto:${c.email2}">${c.email2}</a></p></div>
<form id="enquiry" method="POST" action="${c.formspreeId ? "https://formspree.io/f/" + c.formspreeId : ""}" data-email="${c.email}">${c.formspreeId && host ? `<input type="hidden" name="_next" value="${host}/thank-you">` : ""}
${field("name", "Full name")}${field("email", "Email address", "email")}${field("business", "Business name")}${field("link", "Website or social media link", "text", "")}
<label>Service required<select name="service" id="service" required><option value="">Choose a service</option>${c.services.map(s => `<option value="${s[0]}">${s[1]}</option>`).join("")}<option>Not sure yet</option></select></label>
<label>Monthly budget (optional)<select name="budget"><option>Prefer to discuss</option><option>Under $250</option><option>$250 to $1,000</option><option>Over $1,000</option></select></label>
<label>Project description<textarea name="message" rows="5" required></textarea></label><p class="small">We use these details to reply to you. See our <a href="/privacy-policy">privacy policy</a>.</p><button class="btn">Send enquiry</button></form></div>`), false);
page("/faq", "Frequently asked questions", "Answers about working with GoalGetters.", sec("", `<h1>Questions</h1>${c.faqs.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}`));
const legal = (u, t, ps) => page(u, t, t, sec("", `<article class="prose"><h1>${t}</h1>${ps.map(p => `<p>${p}</p>`).join("")}<p>Contact: ${c.email}</p></article>`), false);
legal("/privacy-policy", "Privacy policy", ["We collect the details you send through our enquiry form or email, and use them to respond and provide services. We do not sell them.", "The form may be processed by Formspree, and the site is hosted by Vercel. Fonts load from Google Fonts. These providers may process technical data such as your IP address.", "You may ask us to access, correct or delete your information."]);
legal("/terms-and-conditions", "Terms and conditions", ["Content on this website is general information and may change.", "Scope, fees, timelines and deliverables are agreed with each client before work begins.", "Our name, logo and content belong to GoalGetters Digital Solutions. Platform names belong to their owners."]);
page("/thank-you", "Thank you", "Your enquiry was sent.", sec("", `<h1>Thank you. Your enquiry is in.</h1><p>We reply within 24 hours.</p>${btn("Back to home", "/")}`), false);
page("/404", "Page not found", "Page not found.", sec("", `<h1>This page does not exist.</h1>${btn("Go to home", "/")}`), false);

const map = urls.filter(u => !["/404", "/thank-you"].includes(u));
if (host) fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${map.map(u => `<url><loc>${host + u}</loc></url>`).join("")}</urlset>`);
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n${host ? `Sitemap: ${host}/sitemap.xml\n` : ""}`);
console.log(urls.length + " pages built");
