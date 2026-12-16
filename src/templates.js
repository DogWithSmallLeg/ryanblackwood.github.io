import { profile, project, powerTiles, cavalierAudio, roles, skillGroups } from '../data.js';
import { icon } from './icons.js';
export const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e = escape;
const nav = [['Work','index.html#projects'],['3D library','models.html'],['Experience','index.html#experience'],['Skills','index.html#skills'],['About','index.html#about'],['Résumé','assets/files/RyanBResume.PDF']];
export function picture(name, alt, cls = '', eager = false) {
  return `<picture><source media="(max-width: 700px)" srcset="assets/images/${e(name)}-small.webp"><img class="${cls}" src="assets/images/${e(name)}.webp" alt="${e(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}
function header() {
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="site-header"><div class="wrap header-inner">
    <a class="brand" href="index.html" aria-label="Ryan Blackwood home"><span class="brand-mark">RB<span>.</span></span><span>Ryan Blackwood</span></a>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">${nav.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</nav>
    <div class="header-actions"><a class="resume-link" href="mailto:${e(profile.email)}">${icon('mail',17)}<span>Contact</span></a>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-nav">${icon('menu')}</button></div>
  </div></header>`;
}
function footer() {
  return `<footer class="footer"><div class="wrap footer-inner"><span>© 2026 ${e(profile.name)}</span><a href="index.html">Home</a><a href="mailto:${e(profile.email)}">Contact</a></div></footer>`;
}
export function layout(title, description, body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${e(description)}"><meta name="theme-color" content="#f7f6f2"><title>${e(title)}</title>
  <link rel="icon" type="image/svg+xml" href="favicon.svg"><link rel="stylesheet" href="styles.css">
  <noscript><style>@media(max-width:800px){.site-nav{display:flex;position:static;flex-wrap:wrap;padding:8px 0}.header-inner{flex-wrap:wrap;padding-block:12px}.menu-toggle{display:none}}</style></noscript>
  <script type="module" src="app.js"></script></head><body>${header()}<main id="main">${body}</main>${footer()}</body></html>`;
}
const eyebrow = t => `<div class="eyebrow"><span></span>${e(t)}</div>`;
const tags = items => `<ul class="tags">${items.map(t=>`<li>${e(t)}</li>`).join('')}</ul>`;
const networkArt = `<svg class="project-art" viewBox="0 0 480 270" role="img" aria-label="Conceptual network diagram connecting firewall, virtualization, and segmented networks">
  <defs><pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#c1cce2" stroke-width="1"/></pattern></defs>
  <rect width="480" height="270" fill="#e4eaf7"/><rect width="480" height="270" fill="url(#grid)"/>
  <g fill="none" stroke="#5273b6" stroke-width="2"><path d="M240 91v29m0 42v24m-132 0v-24h264v24m-132-24v24"/></g>
  <g fill="#f9fbff" stroke="#8ba3cd" stroke-width="1.5"><rect x="173" y="48" width="134" height="43" rx="8"/><rect x="173" y="120" width="134" height="42" rx="8"/><rect x="58" y="186" width="100" height="36" rx="7"/><rect x="190" y="186" width="100" height="36" rx="7"/><rect x="322" y="186" width="100" height="36" rx="7"/></g>
  <g fill="#243b67" font-family="system-ui,sans-serif" font-size="13" font-weight="600" text-anchor="middle"><text x="240" y="74">OPNsense</text><text x="240" y="146">Proxmox</text><text x="108" y="209">LAN</text><text x="240" y="209">Services</text><text x="372" y="209">VPN</text></g></svg>`;
const cadArt = `<svg class="project-art" viewBox="0 0 480 270" role="img" aria-label="Illustration of a dimensional CAD model">
  <defs><pattern id="cadgrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#c7d6d1" stroke-width="1"/></pattern></defs>
  <rect width="480" height="270" fill="#e4ede7"/><rect width="480" height="270" fill="url(#cadgrid)"/>
  <g stroke="#52766a" stroke-width="2" stroke-linejoin="round"><path d="m151 101 91-46 93 46-94 49z" fill="#c3d7cd"/><path d="m151 101 90 49v66l-90-49z" fill="#a8c4b7"/><path d="m241 150 94-49v65l-94 50z" fill="#89aa99"/>
  <ellipse cx="242" cy="102" rx="33" ry="16" fill="#e4ede7"/><path d="m164 177 68 37m17 8 88-46" fill="none" stroke-dasharray="4 5"/></g></svg>`;
export function home() {
  return layout('Ryan Blackwood | Technical Portfolio',profile.summary,`
  <section class="hero" id="summary"><div class="wrap hero-grid">
    <div class="hero-copy">${eyebrow('Technical portfolio')}<h1>Ryan Blackwood</h1>
    <p class="hero-title">Industrial controls &amp; technical systems</p><p class="hero-summary">${e(profile.summary)}</p>
    <div class="hero-actions"><a class="button primary" href="#projects">Explore my work ${icon('arrow',18)}</a><a class="button secondary" href="mailto:${e(profile.email)}">${icon('mail',18)} Get in touch</a><a class="button secondary" href="assets/files/RyanBResume.PDF">${icon('download',18)} View résumé</a></div></div>
    <figure class="portrait-card"><div class="portrait-stage"><div class="portrait-disc"></div><img src="assets/images/ryan-blackwood-portrait.webp" alt="Portrait of Ryan Blackwood" fetchpriority="high"></div>
    <figcaption><span class="portrait-location"><span class="location-dot"></span>Bloomington, MN</span><span>Ryan Blackwood</span></figcaption></figure>
  </div></section>
  <section class="focus-strip" aria-label="Focus areas"><div class="wrap focus-grid">
    ${[['chip','Industrial controls','Testing & instrumentation'],['network','Infrastructure','Networks & virtualization'],['cube','Manufacturing','CAD & additive fabrication']].map(([i,t,d])=>`<div class="focus-item"><span class="icon-box">${icon(i,24)}</span><div><strong>${t}</strong><small>${d}</small></div></div>`).join('')}
  </div></section>
  <section class="section wrap" id="projects">
    <div class="section-heading">${eyebrow('Portfolio')}<h2>Selected work</h2><p>Explore the projects behind my technical experience.</p></div>
    <article class="featured power-feature"><a class="featured-image" href="powertiles.html" aria-label="View PowerTiles case study">${picture('powertiles-assembled','PowerTiles prototype frame held in a gloved hand')}</a>
    <div class="featured-copy"><div class="category">Featured case study · Product design</div><h3>PowerTiles</h3><p>${e(powerTiles.description)}</p>
    <div class="status"><span></span>${e(powerTiles.status)}</div><a class="inline-link" href="powertiles.html">Read case study ${icon('arrow',18)}</a></div></article>
    <div class="project-grid">
      <article class="small-project"><a class="art-link project-thumbnail" href="project.html" aria-label="View Taurus restoration">${picture(project.image,'Refurbished Ford Taurus engine bay')}</a><div class="small-copy"><div class="category">Automotive restoration</div><h3>${e(project.title)}</h3><p>Engine rebuild and engine bay refurbishment.</p><a class="inline-link" href="project.html">View project ${icon('arrow',18)}</a></div></article>
      <article class="small-project"><a class="art-link" href="homelab.html" aria-label="View homelab infrastructure">${networkArt}</a><div class="small-copy"><div class="category">Infrastructure</div><h3>Homelab infrastructure</h3><p>Virtualization, network segmentation, routing, and VPN connectivity.</p><a class="inline-link" href="homelab.html">View project ${icon('arrow',18)}</a></div></article>
      <article class="small-project"><a class="art-link" href="manufacturing.html" aria-label="View CAD and additive manufacturing">${cadArt}</a><div class="small-copy"><div class="category">Manufacturing</div><h3>CAD &amp; additive manufacturing</h3><p>Functional component design and resin prototyping workflows.</p><a class="inline-link" href="manufacturing.html">View project ${icon('arrow',18)}</a></div></article>
      <article class="small-project"><a class="art-link project-thumbnail" href="cavalier-audio.html" aria-label="View Cavalier car audio project">${picture(cavalierAudio.image,'Speakers assembled with finished black mounts')}</a><div class="small-copy"><div class="category">Automotive · Fabrication</div><h3>${e(cavalierAudio.title)}</h3><p>Measured, printed, and painted custom speaker mounts.</p><a class="inline-link" href="cavalier-audio.html">View project ${icon('arrow',18)}</a></div></article>
    </div>
  </section>
  <section class="section model-callout"><div class="wrap model-callout-inner"><div>${eyebrow('CAD collection')}<h2>Explore the 3D library</h2><p>Inspect models from the tabletop, car audio, and tool organization projects.</p></div><a class="button primary" href="models.html">Open 3D library ${icon('arrow',18)}</a></div></section>
  <section class="section soft" id="experience"><div class="wrap">
    <div class="section-heading">${eyebrow('Career')}<h2>Work experience</h2><p>Industrial testing, technical support, and operations.</p></div>
    <div class="timeline">${roles.map(r=>`<article class="role"><div class="role-date">${e(r.dates)}</div><div><h3>${e(r.title)}</h3><div class="company">${e(r.company)}</div><p>${e(r.detail)}</p>${tags(r.tags)}</div></article>`).join('')}</div>
  </div></section>
  <section class="section wrap" id="skills"><div class="section-heading">${eyebrow('Capabilities')}<h2>Technical skills</h2><p>Tools and methods represented in my work.</p></div>
    <div class="skills-grid">${skillGroups.map((g,i)=>`<article class="skill-card"><span class="icon-box">${icon(['chip','network','cube'][i],24)}</span><h3>${e(g.title)}</h3><ul>${g.items.map(s=>`<li>${e(s)}</li>`).join('')}</ul></article>`).join('')}</div>
  </section>
  <section class="section soft" id="about"><div class="wrap about-grid"><div class="section-heading">${eyebrow('Profile')}<h2>About me</h2><p>I’m a technical professional based in ${e(profile.location)} with experience in industrial safety systems, computer repair, and manufacturing operations.</p><p>My interests include automotive restoration, home infrastructure, CAD, resin printing, and game development.</p></div>
    <div class="profile-details"><h3>Education &amp; development</h3><p><strong>Pinellas Gulf Coast Academy</strong><br>High School Diploma, 2020</p><p>Continuing development in OSHA 10 General Industry, NFPA 70E, networking, and industrial automation.</p></div></div></section>
  <section class="contact"><div class="wrap contact-inner"><div>${eyebrow('Contact')}<h2>Let’s connect</h2><p>For recruiting, technical discussions, or project collaboration.</p></div><a class="button primary" href="mailto:${e(profile.email)}">${icon('mail',18)} Email Ryan</a></div></section>`);
}
function caseHeader(category,title,description) {
  return `<section class="case-hero"><div class="wrap"><a class="back-link" href="index.html#projects">${icon('left',17)} Selected work</a>${eyebrow(category)}<h1>${e(title)}</h1><p>${e(description)}</p></div></section>`;
}
export function caseStudy() {
  return layout(`${project.title} | Ryan Blackwood`,project.description,`
  ${caseHeader('Automotive restoration',project.title,project.description)}
  <div class="wrap case-content"><div class="case-cover">${picture(project.image,'Refurbished Taurus engine bay after reassembly','',true)}</div>
  <section class="case-overview"><div>${eyebrow('Overview')}<h2>Engine restoration</h2></div><div>
  <p>The Taurus arrived with complete motor mount failure, a cracked intake manifold, a severe coolant leak, significant rust, and a failed emissions test.</p>
  <p>I rebuilt the engine, replaced gaskets and seals, and refurbished the engine bay. The engine now runs without leaking fluids. Bodywork remains the next phase. An emissions retest has not been documented here.</p></div></section>
  <section class="gallery-section" aria-labelledby="gallery-title"><div class="section-heading">${eyebrow('Documentation')}<h2 id="gallery-title">Restoration gallery</h2><p>Select a photo to view it at full size.</p></div>
  <div class="gallery">${project.gallery.map((g,i)=>`<a class="gallery-item" href="assets/images/${e(g.image)}.webp" data-photo="${i}" aria-label="View ${e(g.title)}"><span class="gallery-image">${picture(g.image,g.detail)}<span class="expand">${icon('expand',18)}</span></span><span class="gallery-caption"><small>${String(i+1).padStart(2,'0')}</small><strong>${e(g.title)}</strong></span></a>`).join('')}</div></section></div>
  <dialog class="lightbox" aria-label="Restoration photo viewer"><div class="lightbox-top"><span class="photo-count"></span><button type="button" class="lightbox-close" aria-label="Close photo viewer">${icon('close',24)}</button></div>
  <div class="lightbox-stage"><button type="button" class="photo-prev" aria-label="Previous photo">${icon('left',25)}</button><img class="lightbox-photo" alt=""><button type="button" class="photo-next" aria-label="Next photo">${icon('right',25)}</button></div>
  <div class="lightbox-caption" aria-live="polite"><strong></strong><p></p></div></dialog>`);
}
export function technicalProject(kind) {
  const network = kind === 'homelab';
  const title = network ? 'Homelab infrastructure' : 'CAD & additive manufacturing';
  const description = network ? 'A virtualized home infrastructure built around network segmentation and secure remote connectivity.' : 'Functional component design and resin-based prototyping using FreeCAD and additive manufacturing.';
  const points = network ? [
    ['Virtualization','Proxmox hosts virtual machines and applications.'],
    ['Network services','OPNsense provides firewall and routing services, with VLANs separating network segments.'],
    ['Connectivity','VPN connectivity and DNS services support access and hosted applications.']
  ] : [
    ['Design','Create functional components in FreeCAD.'],
    ['Prototyping','Produce prototypes using resin-based additive manufacturing.'],
    ['Iteration','Review fit and function to inform subsequent design work.']
  ];
  return layout(`${title} | Ryan Blackwood`,description,`${caseHeader(network ? 'Infrastructure' : 'Manufacturing',title,description)}
    <div class="wrap case-content"><div class="technical-art">${network ? networkArt : cadArt}</div>
    <section class="case-overview"><div>${eyebrow('Project overview')}<h2>${network ? 'System architecture' : 'Design workflow'}</h2></div>
    <div class="detail-list">${points.map(([t,d])=>`<article><h3>${e(t)}</h3><p>${e(d)}</p></article>`).join('')}</div></section>
    ${network ? '' : `<a class="inline-link" href="models.html">Explore the 3D model library ${icon('arrow',18)}</a>`}
    <a class="inline-link" href="index.html#projects">${icon('left',18)} Back to selected work</a></div>`);
}

export function powerTilesProject() {
  return layout('PowerTiles | Ryan Blackwood',powerTiles.description,`
    ${caseHeader('Product design · Tabletop gaming',powerTiles.title,powerTiles.description)}
    <div class="wrap case-content">
      <section class="power-intro" aria-label="PowerTiles overview">
        <div class="power-cover">${picture('powertiles-assembled','PowerTiles base with its frame visible','',true)}</div>
        <div class="power-intro-copy"><div class="status"><span></span>${e(powerTiles.status)}</div>
          <h2>Modular tabletop environments</h2>
          <p>PowerTiles is a tabletop terrain project designed to let players connect individual tiles into larger, customizable fantasy environments.</p>
          <p>The planned system pairs embedded neodymium magnets for tile connections with a powered play mat that would supply LEDs and other immersive electrical features.</p>
        </div>
      </section>
      <section class="case-overview"><div>${eyebrow('Design approach')}<h2>Built for modularity</h2></div>
        <div class="detail-list">
          <article><h3>Three-part base</h3><p>Each tile base is designed as three pieces so individual components can be accessed and replaced during repair or iteration.</p></article>
          <article><h3>Magnetic connections</h3><p>Embedded neodymium magnets are planned to let tiles click together as players expand and rearrange the tabletop.</p></article>
          <article><h3>Powered play mat</h3><p>The mat is still in design. The goal is to supply power to lighting and other immersive electrical components within the tiles.</p></article>
        </div>
      </section>
      <section class="gallery-section" aria-labelledby="power-gallery-title">
        <div class="section-heading">${eyebrow('Documentation')}<h2 id="power-gallery-title">Prototype gallery</h2><p>Printed components, assembly views, and the resin printing workstation.</p></div>
        <div class="gallery">${powerTiles.gallery.map((g,i)=>`<a class="gallery-item" href="assets/images/${e(g.image)}.webp" data-photo="${i}" aria-label="View ${e(g.title)}"><span class="gallery-image">${picture(g.image,g.detail)}<span class="expand">${icon('expand',18)}</span></span><span class="gallery-caption"><small>${String(i+1).padStart(2,'0')}</small><strong>${e(g.title)}</strong></span></a>`).join('')}</div>
      </section>
      <section class="case-overview"><div>${eyebrow('Product vision')}<h2>Future storefront</h2></div>
        <div><p>The goal is to offer custom tiles and tile sets through an online fantasy board game store. The physical prototypes are an early step toward that larger product line.</p></div>
      </section>
      <a class="inline-link" href="models.html?model=battletiles-l1">Inspect the tile models ${icon('arrow',18)}</a>
      <a class="inline-link" href="index.html#projects">${icon('left',18)} Back to selected work</a>
    </div>
    <dialog class="lightbox" data-gallery="powertiles" aria-label="PowerTiles photo viewer"><div class="lightbox-top"><span class="photo-count"></span><button type="button" class="lightbox-close" aria-label="Close photo viewer">${icon('close',24)}</button></div>
      <div class="lightbox-stage"><button type="button" class="photo-prev" aria-label="Previous photo">${icon('left',25)}</button><img class="lightbox-photo" alt=""><button type="button" class="photo-next" aria-label="Next photo">${icon('right',25)}</button></div>
      <div class="lightbox-caption" aria-live="polite"><strong></strong><p></p></div>
    </dialog>`);
}

export function cavalierAudioProject() {
  return layout('Cavalier Car Audio | Ryan Blackwood',cavalierAudio.description,`
    ${caseHeader('Automotive · Fabrication',cavalierAudio.title,cavalierAudio.description)}
    <div class="wrap case-content">
      <section class="power-intro" aria-label="Car audio project overview">
        <div class="power-cover">${picture(cavalierAudio.image,'Speakers assembled with painted custom mounts','',true)}</div>
        <div class="power-intro-copy"><div class="status"><span></span>${e(cavalierAudio.status)}</div>
          <h2>Custom speaker mounts</h2>
          <p>I measured the speakers, printed the mounts, and prepared and painted the finished parts for the Cavalier’s audio upgrade.</p>
        </div>
      </section>
      <section class="case-overview"><div>${eyebrow('Build process')}<h2>From measurements to mounts</h2></div>
        <div class="detail-list">
          <article><h3>Measure</h3><p>Recorded speaker dimensions and sketched the mounting geometry.</p></article>
          <article><h3>Print and fit</h3><p>Printed custom mounts and checked the speaker and fastener fit during the prototype stage.</p></article>
          <article><h3>Prepare and paint</h3><p>Prepared the printed surfaces and painted the finished mounts black.</p></article>
        </div>
      </section>
      <section class="gallery-section" aria-labelledby="cavalier-gallery-title">
        <div class="section-heading">${eyebrow('Documentation')}<h2 id="cavalier-gallery-title">Build gallery</h2>
          <p>Speaker images were AI-edited to soften the backgrounds. Fine hardware details may differ slightly. The measurement sketch is shown as recorded.</p></div>
        <div class="gallery">${cavalierAudio.gallery.map((g,i)=>`<a class="gallery-item" href="assets/images/${e(g.image)}.webp" data-photo="${i}" aria-label="View ${e(g.title)}"><span class="gallery-image">${picture(g.image,g.detail)}<span class="expand">${icon('expand',18)}</span></span><span class="gallery-caption"><small>${String(i+1).padStart(2,'0')}</small><strong>${e(g.title)}</strong></span></a>`).join('')}</div>
      </section>
      <section class="case-overview"><div>${eyebrow('Next steps')}<h2>Electrical and audio installation</h2></div>
        <div><p>The next planned phase is the Big 3 electrical upgrade, followed by speaker and amplifier installation.</p></div>
      </section>
      <a class="inline-link" href="models.html?model=mid-speaker-top">Inspect the speaker mount models ${icon('arrow',18)}</a>
      <a class="inline-link" href="index.html#projects">${icon('left',18)} Back to selected work</a>
    </div>
    <dialog class="lightbox" data-gallery="cavalier" aria-label="Cavalier car audio photo viewer"><div class="lightbox-top"><span class="photo-count"></span><button type="button" class="lightbox-close" aria-label="Close photo viewer">${icon('close',24)}</button></div>
      <div class="lightbox-stage"><button type="button" class="photo-prev" aria-label="Previous photo">${icon('left',25)}</button><img class="lightbox-photo" alt=""><button type="button" class="photo-next" aria-label="Next photo">${icon('right',25)}</button></div>
      <div class="lightbox-caption" aria-live="polite"><strong></strong><p></p></div></dialog>`);
}
