import { renderToString } from '@qwik.dev/core/server';
import { expect, test } from 'vite-plus/test';
import { BaseIcon, type IconProps } from './base-icon';

async function renderIcon(props: IconProps = {}) {
  const { html } = await renderToString(
    <BaseIcon
      name="SiActivision"
      legacyName="SiActiviSion"
      brandTitle="Activision"
      {...props}
    >
      <path d="M0 0" />
    </BaseIcon>,
    { containerTagName: 'div' }
  );
  return html.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] ?? '';
}

test('default fill follows inherited or explicit color on the SVG', async () => {
  const svg = await renderIcon();
  expect(svg).toMatch(/<svg [^>]*fill="currentColor"/);
  expect(svg).toContain('width="24"');
  expect(svg).toContain('height="24"');
  expect(svg).not.toContain('stroke');

  const colored = await renderIcon({ color: 'red', fill: undefined });
  expect(colored).toContain('color="red"');
  expect(colored).toContain('fill="currentColor"');
  expect(colored).not.toContain('style=');
});

test('explicit fill, styles and accessible names coexist with brand metadata', async () => {
  const svg = await renderIcon({
    color: 'red',
    fill: 'blue',
    size: 32,
    class: 'custom',
    style: { fill: 'green' },
    role: 'img',
    'aria-label': 'Play',
  });
  expect(svg).toContain('fill="blue"');
  expect(svg).not.toContain('fill="currentColor"');
  expect(svg).toMatch(/style="fill:\s*green/);
  expect(svg).toContain(
    'class="simple simple-SiActivision simple-SiActiviSion custom"'
  );
  expect(svg).toContain('width="32"');
  expect(svg).toContain('height="32"');
  expect(svg).toContain('role="img"');
  expect(svg).toContain('aria-label="Play"');
  expect(svg).toMatch(/<title\b[^>]*>Activision<\/title>/);
  expect(svg).toMatch(/<path [^>]*d="M0 0"/);
});

test('stroke options use native SVG attributes', async () => {
  const svg = await renderIcon({
    fill: 'none',
    stroke: 'red',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'bevel',
  });
  expect(svg).toContain('fill="none"');
  expect(svg).toContain('stroke="red"');
  expect(svg).toContain('stroke-width="2"');
  expect(svg).toContain('stroke-linecap="round"');
  expect(svg).toContain('stroke-linejoin="bevel"');
  expect(svg).not.toMatch(/stroke(width|linecap|linejoin)=/i);
});

test('native SVG stroke attributes take precedence, including zero', async () => {
  const svg = await renderIcon({
    strokeWidth: 3,
    strokeLinecap: 'square',
    strokeLinejoin: 'round',
    'stroke-width': 0,
    'stroke-linecap': 'butt',
    'stroke-linejoin': 'miter',
  });
  expect(svg).toContain('stroke-width="0"');
  expect(svg).toContain('stroke-linecap="butt"');
  expect(svg).toContain('stroke-linejoin="miter"');
  expect(svg).not.toMatch(/stroke(width|linecap|linejoin)=/i);
});
