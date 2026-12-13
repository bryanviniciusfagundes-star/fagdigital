import { mkdir, writeFile, copyFile } from 'node:fs/promises';
import { projects, release, steps } from './config.mjs';

const dist = new URL('./dist/', import.meta.url);
const esc = (text = '') => String(text).replace(/[&<>"']/g, char => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
));
function https(value) {
  if (!value) return '';
  const url = new URL(value);
  if (url.protocol !== 'https:') throw new Error('Expected HTTPS URL: ' + value);
  return esc(url.href);
}

const jump = (text, target = '#oferta') => `<a class="button" href="${target}">${text} <span aria-hidden="true">↗</span></a>`;
const cards = items => `<div class="cards">${items.map(item => `<article>${esc(item)}</article>`).join('')}</div>`;
const list = items => `<ul class="checklist">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
const section = (title, content, css = '') => `<section class="section ${css}"><h2>${title}</h2>${content}</section>`;
const faq = items => items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
const guarantee = section('Garantía de 7 días', '<p>Puedes solicitar el reembolso en Hotmart dentro de los 7 días posteriores a tu compra.</p>', 'panel');
const footer = p => `<footer><p>${p.name} · Producto digital · Pagos procesados por Hotmart.</p>${p.safety ? `<p>${p.safety}</p>` : ''}<small>Este sitio no está afiliado a Facebook. © 2026</small></footer>`;

function checkout(url, label, landing = false) {
  return url
    ? `<a class="button" data-checkout ${landing ? 'data-initiate' : ''} href="${https(url)}">${label} <span aria-hidden="true">↗</span></a>`
    : '<span class="button disabled" aria-disabled="true">Disponible próximamente</span>';
}

function visual(p, config, title = p.visual) {
  const photo = config.photo ? `<img alt="" width="1120" height="730" src="${https(config.photo)}" fetchpriority="high">` : '';
  return `<figure class="visual">${photo}<div class="device"><div class="device-screen"><small>${p.name}</small><strong>${title}</strong><div class="diagram" aria-hidden="true"><i></i><i></i><i></i></div><span>Biblioteca digital</span></div></div><figcaption>Ilustración del pack</figcaption></figure>`;
}

function layout(p, config, title, body, level, mode) {
  const root = '../'.repeat(level);
  const pixel = /^\d{5,25}$/.test(config.pixel || '') ? config.pixel : '';
  const promotionEnd = config.promotionEnd && /(?:Z|[+-]\d\d:\d\d)$/.test(config.promotionEnd) &&
    Number.isFinite(Date.parse(config.promotionEnd)) ? config.promotionEnd : '';
  return `<!doctype html>
<html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(p.intro)}">
${mode !== 'landing' || !config.published ? '<meta name="robots" content="noindex,nofollow">' : ''}
<link rel="stylesheet" href="${root}style.css"><script type="module" src="${root}client.mjs"></script></head>
<body class="${p.color} ${mode}" data-pixel="${pixel}" data-promotion-end="${esc(promotionEnd)}">
${mode === 'landing' ? '<div class="promo" hidden data-promo>La promoción termina en <b data-clock></b></div>' : ''}
<header><strong>${p.name}</strong>${mode === 'landing' ? '<a href="#oferta">Ver planes ↗</a>' : ''}</header>
<main>${body}</main>${footer(p)}</body></html>`;
}

function landing(p, c) {
  const cats = p.categories.split(',');
  const quantity = c.completeQuantity ? esc(c.completeQuantity) + ' · ' : '';
  const testimonials = (c.testimonials || []).filter(t => t.approved && t.name && t.quote);
  return layout(p,c,p.name,`
<section class="hero"><div>
  <p class="eyebrow">Biblioteca digital</p><h1>${p.title}</h1><p class="lead">${p.intro}</p>
  <ul class="chips">${cats.slice(0, 6).map(cat => `<li>${cat}</li>`).join('')}</ul>
  ${jump('Ver planes')}<p class="fine">${quantity}Pago único · Garantía de 7 días</p>
</div>${visual(p,c)}</section>
${section('¿Te pasa en cada nuevo trabajo?', list(p.pain), 'panel')}
${section('Una referencia para cada proyecto', cards(p.workflow))}
${section('Qué encontrarás en la biblioteca', cards(p.includes))}
${section('Cómo se organiza la biblioteca', cards(['Biblioteca','Categorías',p.kind,'Diseño','Materiales','Referencia de trabajo']))}
${c.demo ? section('Mira la biblioteca por dentro', `<a class="button" href="${https(c.demo)}">Ver demostración</a>`) : ''}
${section('Explora las categorías', `<ul class="gallery">${cats.map(cat => `<li>${cat}</li>`).join('')}</ul>${jump('Ver planes')}`)}
${section('Encuentra el proyecto que necesitas hoy', '<p>Consulta una referencia cuando llega el pedido y organiza el trabajo desde el primer presupuesto.</p>', 'panel')}
${section('Cómo funciona', cards(['Elige el plan','Compra en Hotmart','Revisa tu correo','Abre tus materiales','Consulta la biblioteca']))}
${c.bonusesConfirmed ? section('Bonos del Plan Completo', cards(p.bonuses)) : ''}
${section('Prepara tu próximo trabajo con más claridad', cards(['Consulta diseños antes de cotizar','Prevé los materiales','Organiza tus tiempos','Responde con una propuesta clara']))}
${testimonials.length ? section('Opiniones de compradores', testimonials.map(t => `<blockquote><p>${esc(t.quote)}</p><cite>${esc(t.name)}</cite></blockquote>`).join('')) : ''}
<section class="section" id="oferta"><h2>Elige tu acceso a la biblioteca</h2><p>Pago único. Hotmart muestra el importe final y los impuestos aplicables antes de pagar.</p>
<div class="plans">
  <article><h3>Plan Básico</h3><p class="price">US$ 4,90</p>${list(c.basicFeatures || ['Selección de la biblioteca digital','Pago único','Garantía de 7 días'])}${checkout(c.basic, 'Elegir Plan Básico', true)}</article>
  <article class="featured"><h3>Plan Completo</h3><p class="price">US$ 10,90</p>${list(c.completeFeatures || ['Acceso a la biblioteca completa','Pago único','Garantía de 7 días'])}${checkout(c.complete, 'Elegir Plan Completo', true)}</article>
</div></section>
${guarantee}
${section('Preguntas frecuentes', faq([
  ['¿Qué tipo de material recibo?', 'Una biblioteca digital de consulta sobre ' + p.field + '.'],
  ['¿Cómo llega mi acceso?', 'Hotmart envía las instrucciones por correo cuando se confirma el pago.'],
  ['¿Es una suscripción?', 'Es un pago único, sin mensualidades.'],
  ['¿Puedo consultar desde el celular?', 'Puedes consultar tus materiales desde el celular, la tablet o la computadora.']
]))}
${section('Consulta la biblioteca para tu próximo trabajo', jump('Ver planes'))}
`,1,'landing');
}

function funnel(p, c, slug) {
  const step = steps[slug];
  const isPro = step.item === 'pro';
  const product = isPro ? p.pro : 'Combo 3 en 1';
  const benefits = isPro ? p.proBenefits : p.combo;
  const description = isPro ? p.proDetail : 'Reúne tres materiales de ' + p.field + ' en un solo pago.';
  const headline = step.regular ? `El mismo ${product}, por US$ ${step.price}` : isPro ? p.proHeadline : 'Tres materiales para tu próximo trabajo';
  const widget = c.widgetEnabled ? '<div id="hotmart-sales-funnel"></div>' : '';
  const fallback = `<div data-fallback ${c.widgetEnabled ? 'hidden' : ''}>${checkout(c.checkouts?.[slug], 'Ver checkout de esta oferta')}<a class="skip" data-continue href="../${step.next}/">No, gracias. Prefiero continuar</a></div>`;
  return layout(p,c,product + ' | ' + p.name,`
<div class="stage"><span>Ofertas adicionales</span><progress aria-label="Etapa del recorrido de ofertas" max="100" value="${step.progress}"></progress></div>
<section class="hero"><div><p class="eyebrow">${step.regular ? 'Precio especial' : 'Complementa tu biblioteca'}</p><h1>${headline}</h1><p class="lead">${description}</p>${jump('Ver la oferta')}</div>${visual(p,c,product)}</section>
${step.regular ? section('Precio de esta oferta', `<div class="compare"><p>Precio habitual <s>US$ ${step.regular}</s></p><p>Precio especial <strong>US$ ${step.price}</strong></p></div>`) : ''}
${section('Qué incluye', cards(benefits))}
<section id="oferta" class="section panel"><h2>Agrega ${product} a tu biblioteca</h2><p class="price">US$ ${step.price}</p><p>Pago único · Importe final en Hotmart</p>${widget}${fallback}</section>
${guarantee}
${step.regular ? '' : section('Antes de decidir', faq([
  ['¿Reemplaza mi pack?', 'Es un complemento opcional. Tu acceso al pack se gestiona por separado.'],
  ['¿Es una suscripción?', 'Es un pago único.'],
  ['¿Cómo recibo el acceso?', 'Revisa tu correo de Hotmart cuando se confirme el pago.']
]))}
`,2,'funnel');
}

function thanks(p,c) {
  return layout(p,c,'Gracias | ' + p.name,`
<section class="section"><p class="eyebrow">Gracias por elegir ${p.name}</p><h1>Cómo acceder a tu biblioteca de ${p.field}</h1>
<p class="lead">Hotmart envía el acceso por correo después de confirmar el pago.</p>
${cards(['Revisa tu correo','Abre el mensaje de Hotmart','Entra a tus materiales','Guarda el acceso en tu celular'])}
${c.members ? `<a class="button" href="${https(c.members)}">Entrar a mis materiales ↗</a>` : ''}
${c.support ? `<p>¿Necesitas ayuda? <a href="mailto:${esc(c.support)}">${esc(c.support)}</a></p>` : ''}</section>
`,2,'thanks');
}

await mkdir(dist, { recursive: true });
for (const [slug, project] of Object.entries(projects)) {
  const config = release[slug];
  const pages = { '': landing(project, config), gracias: thanks(project, config) };
  for (const route of Object.keys(steps)) pages[route] = funnel(project, config, route);
  for (const [route, html] of Object.entries(pages)) {
    const directory = new URL(`${slug}/${route ? route + '/' : ''}`, dist);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), html);
  }
}
const catalog = Object.entries(projects).map(([slug,p]) => `<a class="button" href="./${slug}/">${p.name} ↗</a>`).join(' ');
await writeFile(new URL('index.html', dist), layout(projects.herreria, {}, 'Bibliotecas digitales', `<section class="section"><h1>Bibliotecas digitales</h1><div class="cards">${catalog}</div></section>`, 0, 'preview'));
for (const path of ['style.css', 'client.mjs']) await copyFile(new URL(path, import.meta.url), new URL(path, dist));
