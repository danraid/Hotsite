import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');

const origin = process.env.SMOKE_TEST_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch({ headless: true });
const routes = ['/', '/pt-pt/', '/en/', '/es/'];
const widths = [320, 390, 768, 960, 1024, 1280, 1440, 1920];

try {
  for (const route of routes) {
    for (const width of widths) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: 'reduce',
        locale: 'pt-BR',
      });
      const name = `${route} @ ${width}px`;
      try {
        const response = await page.goto(origin + route);
        assert.equal(response?.status(), 200, name);
        await page.locator('#hero-title').waitFor();
        assert.equal(await page.locator('[data-icon-motion]').count(), 21, `icons: ${name}`);
        const layout = await page.evaluate(() => {
          const rect = (selector) => {
            const element = document.querySelector(selector);
            const bounds = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            return {
              left: bounds.left,
              right: bounds.right,
              top: bounds.top,
              bottom: bounds.bottom,
              width: bounds.width,
              height: bounds.height,
              display: style.display,
              background: style.backgroundColor,
              color: style.color,
            };
          };
          const heading = document.querySelector('#hero-title');
          const range = document.createRange();
          range.selectNodeContents(heading);
          const lines = [...range.getClientRects()].map((line) => ({
            left: line.left,
            right: line.right,
            top: line.top,
            bottom: line.bottom,
          }));
          return {
            header: rect('.site-header'),
            logo: rect('.site-header__brand'),
            nav: rect('.site-header__nav'),
            actions: rect('.site-header__actions'),
            footer: rect('.site-footer'),
            tagline: rect('.site-footer__tagline'),
            copy: rect('.hero__copy'),
            photo: rect('.hero__media img'),
            portraitFrame: rect('.about__portrait'),
            portraitImage: rect('.about__portrait img'),
            individualImage: rect('#atendimento-individual img'),
            individualPosition: getComputedStyle(
              document.querySelector('#atendimento-individual img'),
            ).objectPosition,
            individualFit: getComputedStyle(document.querySelector('#atendimento-individual img'))
              .objectFit,
            lines,
            scrollWidth: document.documentElement.scrollWidth,
            iconAnimation: getComputedStyle(document.querySelector('.feature-icon svg'))
              .animationName,
          };
        });

        assert.equal(layout.iconAnimation, 'none', `reduced motion: ${name}`);
        assert.equal(layout.header.background, 'rgb(40, 74, 64)', `header palette: ${name}`);
        assert.equal(layout.footer.background, 'rgb(32, 61, 52)', `footer palette: ${name}`);
        assert.equal(layout.tagline.color, 'rgb(233, 239, 235)', `footer contrast: ${name}`);
        assert.ok(layout.header.height <= 90, `header height: ${name}`);
        assert.ok(layout.logo.right <= layout.actions.left + 1, `header overlap: ${name}`);
        assert.ok(layout.actions.right <= width + 1, `actions overflow: ${name}`);

        if (width >= 1280) {
          assert.notEqual(layout.nav.display, 'none', `desktop nav: ${name}`);
          assert.ok(layout.logo.right <= layout.nav.left + 1, `logo/nav overlap: ${name}`);
          assert.ok(layout.nav.right <= layout.actions.left + 1, `nav/actions overlap: ${name}`);
        } else {
          assert.equal(layout.nav.display, 'none', `compact nav: ${name}`);
        }

        for (const line of layout.lines) {
          assert.ok(line.left >= layout.copy.left - 1, `heading left: ${name}`);
          assert.ok(line.right <= layout.copy.right + 1, `heading right: ${name}`);
        }

        if (width >= 960) {
          assert.ok(layout.copy.right <= layout.photo.left + 1, `hero overlap: ${name}`);
        } else {
          assert.ok(layout.copy.bottom <= layout.photo.top + 1, `hero stack: ${name}`);
        }

        // Framing is responsive and uses the original, unmodified photographs.
        const frame = layout.portraitFrame;
        const portrait = layout.portraitImage;
        const visibleTop = (frame.top - portrait.top) / portrait.height;
        assert.ok(frame.height <= 521, `about portrait height: ${name}`);
        assert.ok(Math.abs(frame.width / frame.height - 0.8) < 0.02, `about ratio: ${name}`);
        assert.ok(visibleTop >= 0.33 && visibleTop <= 0.45, `about sky crop: ${name}`);
        assert.ok(Math.abs(frame.bottom - portrait.bottom) < 1, `about bottom crop: ${name}`);
        const service = layout.individualImage;
        assert.ok(Math.abs(service.width / service.height - 1.5) < 0.02, `service ratio: ${name}`);
        assert.equal(layout.individualPosition, '50% 50%', `service focus: ${name}`);
        assert.equal(layout.individualFit, 'cover', `service fit: ${name}`);

        assert.ok(layout.scrollWidth <= width + 1, `horizontal overflow: ${name}`);
        console.log(`PASS: ${name}`);
      } finally {
        await page.close();
      }
    }
  }
  const legalPage = await browser.newPage({ locale: 'pt-BR' });
  try {
    await legalPage.goto(origin + '/cookies/');
    await legalPage.evaluate(() => {
      localStorage.setItem('hotsite-language', 'pt-BR');
      localStorage.setItem('cookie-consent', 'rejected');
    });
    await legalPage.locator('#clear-site-preferences').click();
    assert.deepEqual(
      await legalPage.evaluate(() => [
        localStorage.getItem('hotsite-language'),
        localStorage.getItem('cookie-consent'),
      ]),
      [null, null],
    );
    console.log('PASS: local privacy preferences cleared');
  } finally {
    await legalPage.close();
  }

  const motionPage = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    reducedMotion: 'no-preference',
    locale: 'pt-BR',
  });
  try {
    await motionPage.goto(origin + '/');
    for (const selector of [
      '.hero__headline',
      '.about__portrait',
      '.about__grid h2',
      '.service-card',
      '.contact__inner .btn',
    ]) {
      const element = motionPage.locator(selector).first();
      await element.scrollIntoViewIfNeeded();
      await motionPage.waitForFunction(
        (query) => {
          const target = document.querySelector(query);
          return target?.hasAttribute('data-scroll-entered');
        },
        selector,
        { timeout: 5000 },
      );
      const animation = await element.evaluate((target) => getComputedStyle(target).animationName);
      assert.match(animation, /^scroll-(rise|left|right|card)$/);
      console.log(`PASS: scroll-triggered content motion: ${selector}`);
    }

    await motionPage.reload();
    const icons = motionPage.locator('[data-icon-motion]');
    for (const index of [0, 1, 10, 13, 17, 20]) {
      const icon = icons.nth(index);
      await icon.scrollIntoViewIfNeeded();
      await motionPage.waitForFunction(
        (i) => {
          const element = document.querySelectorAll('[data-icon-motion]')[i];
          const svg = element.querySelector('svg');
          return (
            element.hasAttribute('data-icon-active') &&
            svg.getAnimations().some((animation) => animation.playState === 'running')
          );
        },
        index,
        { timeout: 5000 },
      );
      const timing = await icon.locator('svg').evaluate((svg) => {
        const style = getComputedStyle(svg);
        return {
          name: style.animationName,
          iterations: style.animationIterationCount,
          duration: parseFloat(style.animationDuration),
        };
      });
      assert.match(timing.name, /^icon-(breathe|sway|turn)$/);
      assert.equal(timing.iterations, '1');
      assert.ok(timing.duration > 0 && timing.duration <= 5);
      console.log(`PASS: automatic motion for icon ${index}, no hover`);
    }
  } finally {
    await motionPage.close();
  }
} finally {
  await browser.close();
}
