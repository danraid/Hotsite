/**
 * Progressive enhancement: content stays visible without JavaScript.
 * Reveal each section once, and mark the current navigation location.
 */
export function initSiteExperience(): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('#main > section[id]'));
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(
      '.site-header__nav a[href^="#"], .mobile-nav-drawer__nav a[href^="#"]',
    ),
  );
  const navIds = new Set(links.map((link) => link.hash.slice(1)));
  const setCurrent = (id: string) => {
    links.forEach((link) => {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-entered', '');
          reveal.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  sections.forEach((section) => reveal.observe(section));

  // Reveal individual content when it actually enters the viewport.
  // Never hide content before observation: no-JS and reduced-motion remain usable.
  const contentMotion = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute('data-scroll-entered', '');
        contentMotion.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
  );
  const motionGroups = [
    ['rise', '.hero__copy > *, .section-intro > *, .section-note'],
    ['left', '.about__portrait, .approach__grid > div > :is(h2, p)'],
    ['right', '.hero__media, .approach__grid > img, .about__grid > div > :is(h2, p, a)'],
    ['card', '.themes__chips li, .service-card, .approach__pillar, .process-steps li'],
    ['rise', '.service-card__body > :is(h3, p, a), .process-steps li > :is(h3, p)'],
    ['rise', '.contact__inner > :is(h2, p, a), .site-footer__column, .site-footer__meta'],
  ] as const;
  motionGroups.forEach(([kind, selector]) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
      element.dataset.scrollMotion = kind;
      element.dataset.scrollDelay = String(index % 3);
      contentMotion.observe(element);
    });
  });

  // Animate each icon when it becomes visible, without mouse interaction.
  // Finite animations preserve reading comfort and respect reduced-motion in CSS.
  const iconMotion = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.toggleAttribute('data-icon-active', entry.isIntersecting);
      });
    },
    { threshold: 0.5 },
  );
  document.querySelectorAll('[data-icon-motion]').forEach((icon) => iconMotion.observe(icon));

  const updateNav = new IntersectionObserver(
    (entries) => {
      const current = entries.find((entry) => entry.isIntersecting);
      if (current) setCurrent(current.target.id);
    },
    { rootMargin: '-20% 0px -55% 0px' },
  );
  sections
    .filter((section) => navIds.has(section.id))
    .forEach((section) => updateNav.observe(section));

  const initial = window.location.hash.slice(1);
  setCurrent(navIds.has(initial) ? initial : 'hero');
}
